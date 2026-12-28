<?php

declare(strict_types=1);

ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');
ini_set('log_errors', '1');

header_remove('X-Powered-By');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('Pragma: no-cache');
header('Expires: 0');
header('X-Content-Type-Options: nosniff');

const MAX_BODY_BYTES = 1048576;
const LOGIN_RATE_LIMIT = 10;
const LOGIN_RATE_WINDOW = 900;
const REGISTER_RATE_LIMIT = 10;
const REGISTER_RATE_WINDOW = 3600;

final class ApiError extends RuntimeException
{
    public function __construct(
        public readonly int $status,
        public readonly string $errorCode,
        string $message,
    ) {
        parent::__construct($message);
    }
}

function respond(array $payload, int $status = 200): never
{
    http_response_code($status);
    $json = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

    if ($json === false) {
        http_response_code(500);
        $json = '{"ok":false,"error":{"code":"internal_error","message":"Erreur interne."}}';
    }

    echo $json;
    exit;
}

function fail(int $status, string $code, string $message): never
{
    throw new ApiError($status, $code, $message);
}

function startSecureSession(): void
{
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    ini_set('session.use_trans_sid', '0');
    session_name('hallo_session');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => true,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_cache_limiter('');

    if (!session_start()) {
        throw new RuntimeException('Session unavailable.');
    }

    header('Cache-Control: no-store, private');
}

function csrfToken(): string
{
    if (!isset($_SESSION['csrf']) || !is_string($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }

    return $_SESSION['csrf'];
}

function requireCsrf(): void
{
    $provided = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? null;

    if (!is_string($provided) || !hash_equals(csrfToken(), $provided)) {
        fail(403, 'csrf_failed', 'Requête non autorisée.');
    }
}

function establishAuthenticatedSession(int $userId): void
{
    if (!session_regenerate_id(true)) {
        throw new RuntimeException('Session unavailable.');
    }

    $_SESSION = [
        'user_id' => $userId,
        'csrf' => bin2hex(random_bytes(32)),
    ];
}

function clearAuthenticatedSession(): void
{
    if (!session_regenerate_id(true)) {
        throw new RuntimeException('Session unavailable.');
    }

    $_SESSION = ['csrf' => bin2hex(random_bytes(32))];
}

function storageDirectory(): string
{
    $directory = getenv('HALLO_DATA_DIR');
    if ($directory === false || $directory === '') {
        $directory = '/var/lib/hallo';
    }

    return rtrim($directory, '/\\') ?: DIRECTORY_SEPARATOR;
}

function storageFile(string $filename): string
{
    return storageDirectory() . DIRECTORY_SEPARATOR . $filename;
}

function acquireStorageLock(int $operation)
{
    $directory = storageDirectory();
    if (!is_dir($directory) && !mkdir($directory, 0700, true) && !is_dir($directory)) {
        throw new RuntimeException('Storage unavailable.');
    }

    $lock = fopen(storageFile('hallo.lock'), 'c+b');
    if ($lock === false) {
        throw new RuntimeException('Storage unavailable.');
    }

    try {
        if (!flock($lock, $operation)) {
            throw new RuntimeException('Storage unavailable.');
        }
    } catch (Throwable $error) {
        fclose($lock);
        throw $error;
    }

    return $lock;
}

function releaseStorageLock($lock): void
{
    try {
        flock($lock, LOCK_UN);
    } finally {
        fclose($lock);
    }
}

function emptyStorage(): array
{
    return [
        'version' => 1,
        'next_user_id' => 1,
        'users' => [],
        'rate_limits' => [],
    ];
}

function loadStorage(): array
{
    $path = storageFile('hallo.json');
    if (!is_file($path)) {
        return emptyStorage();
    }

    $json = file_get_contents($path);
    if ($json === false) {
        throw new RuntimeException('Storage unavailable.');
    }

    try {
        $data = json_decode($json, true, 32, JSON_THROW_ON_ERROR);
    } catch (JsonException $error) {
        throw new RuntimeException('Storage unavailable.', 0, $error);
    }

    if (
        !is_array($data)
        || ($data['version'] ?? null) !== 1
        || !is_int($data['next_user_id'] ?? null)
        || $data['next_user_id'] < 1
        || !isset($data['users'])
        || !is_array($data['users'])
        || !array_is_list($data['users'])
        || !isset($data['rate_limits'])
        || !is_array($data['rate_limits'])
    ) {
        throw new RuntimeException('Storage unavailable.');
    }

    return $data;
}

function writeStorage(array $data): void
{
    $data['rate_limits'] = (object) $data['rate_limits'];
    $json = json_encode(
        $data,
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR
    );

    $temporary = storageFile('.hallo-' . bin2hex(random_bytes(16)) . '.tmp');
    $handle = fopen($temporary, 'xb');
    if ($handle === false) {
        throw new RuntimeException('Storage unavailable.');
    }

    try {
        if (!chmod($temporary, 0600)) {
            throw new RuntimeException('Storage unavailable.');
        }

        $written = fwrite($handle, $json);
        if ($written === false || $written !== strlen($json) || !fflush($handle)) {
            throw new RuntimeException('Storage unavailable.');
        }
        if (function_exists('fsync') && !fsync($handle)) {
            throw new RuntimeException('Storage unavailable.');
        }
        if (!fclose($handle)) {
            $handle = null;
            throw new RuntimeException('Storage unavailable.');
        }
        $handle = null;

        if (!rename($temporary, storageFile('hallo.json'))) {
            throw new RuntimeException('Storage unavailable.');
        }
        $temporary = null;
    } finally {
        if (is_resource($handle)) {
            fclose($handle);
        }
        if ($temporary !== null && is_file($temporary)) {
            unlink($temporary);
        }
    }
}

function readStorage(callable $operation): mixed
{
    $lock = acquireStorageLock(LOCK_SH);
    try {
        $data = loadStorage();
        return $operation($data);
    } finally {
        releaseStorageLock($lock);
    }
}

function updateStorage(callable $operation): mixed
{
    $lock = acquireStorageLock(LOCK_EX);
    try {
        $data = loadStorage();
        $result = $operation($data);
        writeStorage($data);
        return $result;
    } finally {
        releaseStorageLock($lock);
    }
}

function caseFold(string $value): string
{
    if (function_exists('mb_strtolower')) {
        return mb_strtolower($value, 'UTF-8');
    }

    return strtolower($value);
}

function clientIpHash(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    if (!is_string($ip) || $ip === '' || strlen($ip) > 255) {
        $ip = 'unknown';
    }

    return hash('sha256', $ip);
}

function consumeRateLimit(string $action, int $limit, int $window): void
{
    $now = time();
    $cutoff = $now - $window;
    $ipHash = clientIpHash();
    $key = $action . ':' . $ipHash;

    $attempts = updateStorage(function (array &$data) use ($key, $action, $ipHash, $now, $cutoff): int {
        $entry = $data['rate_limits'][$key] ?? null;
        if (!is_array($entry) || !is_int($entry['window_started'] ?? null) || $entry['window_started'] <= $cutoff) {
            $entry = [
                'ip_hash' => $ipHash,
                'action' => $action,
                'window_started' => $now,
                'attempts' => 0,
            ];
        }

        $entry['attempts'] = (int) ($entry['attempts'] ?? 0) + 1;
        $data['rate_limits'][$key] = $entry;

        foreach ($data['rate_limits'] as $otherKey => $otherEntry) {
            if (
                !is_array($otherEntry)
                || !is_int($otherEntry['window_started'] ?? null)
                || $otherEntry['window_started'] < $now - 86400
            ) {
                unset($data['rate_limits'][$otherKey]);
            }
        }

        return $entry['attempts'];
    });

    if ($attempts > $limit) {
        fail(429, 'rate_limited', 'Trop de tentatives. Réessaie plus tard.');
    }
}

function clearLoginRateLimit(): void
{
    $key = 'login:' . clientIpHash();
    updateStorage(function (array &$data) use ($key): null {
        unset($data['rate_limits'][$key]);
        return null;
    });
}

function publicUser(array $user): array
{
    return [
        'id' => (int) $user['id'],
        'username' => $user['username'],
        'email' => $user['email'],
        'xp' => (int) $user['xp'],
    ];
}

function successPayload(?array $user, ?array $progress = null): array
{
    $payload = [
        'ok' => true,
        'authenticated' => $user !== null,
        'user' => $user === null ? null : publicUser($user),
        'csrf' => csrfToken(),
    ];

    if ($user !== null) {
        $payload['progress'] = $progress;
    }

    return $payload;
}

function currentUser(): ?array
{
    $userId = $_SESSION['user_id'] ?? null;
    if (!is_int($userId) || $userId < 1) {
        unset($_SESSION['user_id']);
        return null;
    }

    $user = readStorage(function (array $data) use ($userId): ?array {
        foreach ($data['users'] as $user) {
            if (!is_array($user)) {
                throw new RuntimeException('Storage unavailable.');
            }
            if (($user['id'] ?? null) === $userId) {
                return $user;
            }
        }

        return null;
    });

    if ($user === null) {
        unset($_SESSION['user_id']);
    }

    return $user;
}

function defaultProgress(): array
{
    return [
        'xp' => 0,
        'learnedWords' => [],
        'completedLessons' => [],
        'bestScores' => [],
        'dailyBest' => [],
        'streak' => 0,
        'lastStudy' => null,
    ];
}

function invalidProgress(): never
{
    fail(422, 'invalid_progress', 'Progression invalide.');
}

function validDate(string $date): bool
{
    if (preg_match('/\A(\d{4})-(\d{2})-(\d{2})\z/', $date, $parts) !== 1) {
        return false;
    }

    return checkdate((int) $parts[2], (int) $parts[3], (int) $parts[1]);
}

function validateStringList(mixed $value, string $pattern, int $maximum): array
{
    if (!is_array($value) || !array_is_list($value) || count($value) > $maximum) {
        invalidProgress();
    }

    $clean = [];
    $seen = [];
    foreach ($value as $item) {
        if (!is_string($item) || preg_match($pattern, $item) !== 1 || isset($seen['item:' . $item])) {
            invalidProgress();
        }

        $seen['item:' . $item] = true;
        $clean[] = $item;
    }

    return $clean;
}

function validateBestScores(mixed $value): stdClass
{
    if (!is_array($value) || count($value) > 100) {
        invalidProgress();
    }

    $clean = [];
    foreach ($value as $lessonId => $score) {
        if (
            !is_string($lessonId)
            || preg_match('/\A[a-z-]{1,64}\z/', $lessonId) !== 1
            || !is_int($score)
            || $score < 0
            || $score > 10
        ) {
            invalidProgress();
        }
        $clean[$lessonId] = $score;
    }

    return (object) $clean;
}

function validateDailyBest(mixed $value): stdClass
{
    if (!is_array($value) || count($value) > 400) {
        invalidProgress();
    }

    $clean = [];
    foreach ($value as $date => $score) {
        if (!is_string($date) || !validDate($date) || !is_int($score) || $score < 0 || $score > 5) {
            invalidProgress();
        }
        $clean[$date] = $score;
    }

    return (object) $clean;
}

function validateProgress(mixed $progress): array
{
    if (!is_array($progress)) {
        invalidProgress();
    }

    $requiredKeys = ['xp', 'learnedWords', 'completedLessons', 'bestScores', 'dailyBest', 'streak', 'lastStudy'];
    foreach ($requiredKeys as $key) {
        if (!array_key_exists($key, $progress)) {
            invalidProgress();
        }
    }

    if (!is_int($progress['xp']) || $progress['xp'] < 0 || $progress['xp'] > 1000000) {
        invalidProgress();
    }
    if (!is_int($progress['streak']) || $progress['streak'] < 0 || $progress['streak'] > 10000) {
        invalidProgress();
    }
    if (
        $progress['lastStudy'] !== null
        && (!is_string($progress['lastStudy']) || !validDate($progress['lastStudy']))
    ) {
        invalidProgress();
    }

    return [
        'xp' => $progress['xp'],
        'learnedWords' => validateStringList($progress['learnedWords'], '/\A[a-z0-9:-]{1,160}\z/', 1000),
        'completedLessons' => validateStringList($progress['completedLessons'], '/\A[a-z-]{1,64}\z/', 100),
        'bestScores' => validateBestScores($progress['bestScores']),
        'dailyBest' => validateDailyBest($progress['dailyBest']),
        'streak' => $progress['streak'],
        'lastStudy' => $progress['lastStudy'],
    ];
}

function storedProgress(array $user): array
{
    try {
        return validateProgress($user['progress'] ?? null);
    } catch (Throwable $error) {
        throw new RuntimeException('Stored progress unavailable.', 0, $error);
    }
}

function unicodeLength(string $value): int
{
    $length = preg_match_all('/./us', $value, $matches);
    return $length === false ? PHP_INT_MAX : $length;
}

function readJsonRequest(): array
{
    $contentType = $_SERVER['CONTENT_TYPE'] ?? '';
    if (!is_string($contentType) || preg_match('/\Aapplication\/json\s*(?:;|\z)/i', trim($contentType)) !== 1) {
        fail(415, 'unsupported_media_type', 'Type de contenu non pris en charge.');
    }

    $raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
    if ($raw === false || $raw === '') {
        fail(400, 'invalid_json', 'Requête JSON invalide.');
    }
    if (strlen($raw) > MAX_BODY_BYTES) {
        fail(413, 'payload_too_large', 'Requête trop volumineuse.');
    }

    try {
        $input = json_decode($raw, true, 16, JSON_THROW_ON_ERROR);
    } catch (JsonException) {
        fail(400, 'invalid_json', 'Requête JSON invalide.');
    }

    if (!is_array($input) || array_is_list($input)) {
        fail(400, 'invalid_request', 'Requête invalide.');
    }

    return $input;
}

function enterUser(array $input): void
{
    consumeRateLimit('enter', LOGIN_RATE_LIMIT, LOGIN_RATE_WINDOW);

    $username = $input['username'] ?? null;
    if (!is_string($username) || preg_match('/\A[\p{L}\p{N}_-]{3,20}\z/u', $username) !== 1) {
        fail(422, 'invalid_username', 'Pseudo invalide : 3 à 20 lettres ou chiffres, sans espace.');
    }

    $usernameKey = caseFold($username);
    $user = updateStorage(function (array &$data) use ($username, $usernameKey): array {
        foreach ($data['users'] as $existingUser) {
            if (!is_array($existingUser)) {
                throw new RuntimeException('Storage unavailable.');
            }
            if (caseFold((string) ($existingUser['username'] ?? '')) === $usernameKey) {
                return $existingUser;
            }
        }

        $now = gmdate('Y-m-d\TH:i:s\Z');
        $user = [
            'id' => $data['next_user_id'],
            'username' => $username,
            'email' => '',
            'password_hash' => null,
            'xp' => 0,
            'progress' => defaultProgress(),
            'created_at' => $now,
            'updated_at' => $now,
        ];
        $data['next_user_id']++;
        $data['users'][] = $user;

        return $user;
    });

    $progress = storedProgress($user);
    establishAuthenticatedSession((int) $user['id']);
    respond(successPayload($user, $progress));
}

function logoutUser(): void
{
    clearAuthenticatedSession();
    respond(successPayload(null));
}

function syncProgress(array $input): void
{
    $user = currentUser();
    if ($user === null) {
        fail(401, 'authentication_required', 'Authentification requise.');
    }

    $progress = validateProgress($input['progress'] ?? null);
    $userId = (int) $user['id'];
    $user = updateStorage(function (array &$data) use ($userId, $progress): array {
        foreach ($data['users'] as $index => $storedUser) {
            if (!is_array($storedUser)) {
                throw new RuntimeException('Storage unavailable.');
            }
            if (($storedUser['id'] ?? null) === $userId) {
                $data['users'][$index]['xp'] = $progress['xp'];
                $data['users'][$index]['progress'] = $progress;
                $data['users'][$index]['updated_at'] = gmdate('Y-m-d\TH:i:s\Z');
                return $data['users'][$index];
            }
        }

        fail(401, 'authentication_required', 'Authentification requise.');
    });

    respond(successPayload($user, $progress));
}

try {
    $method = $_SERVER['REQUEST_METHOD'] ?? '';
    if ($method !== 'GET' && $method !== 'POST') {
        header('Allow: GET, POST');
        fail(405, 'method_not_allowed', 'Méthode non autorisée.');
    }

    startSecureSession();

    if ($method === 'GET') {
        $user = currentUser();
        respond(successPayload($user, $user === null ? null : storedProgress($user)));
    }

    requireCsrf();
    $input = readJsonRequest();
    $action = $input['action'] ?? null;
    if (!is_string($action)) {
        fail(400, 'invalid_action', 'Action invalide.');
    }

    switch ($action) {
        case 'enter':
            enterUser($input);
            break;
        case 'logout':
            logoutUser();
            break;
        case 'sync':
            syncProgress($input);
            break;
        default:
            fail(400, 'invalid_action', 'Action invalide.');
    }
} catch (ApiError $error) {
    respond([
        'ok' => false,
        'error' => [
            'code' => $error->errorCode,
            'message' => $error->getMessage(),
        ],
    ], $error->status);
} catch (Throwable) {
    respond([
        'ok' => false,
        'error' => [
            'code' => 'internal_error',
            'message' => 'Erreur interne.',
        ],
    ], 500);
}
