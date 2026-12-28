# Hallo. — Néerlandais · 4e secondaire

Site d'apprentissage du néerlandais pour la 4e secondaire en Belgique, en ligne sur **https://hallo.waino.be**.

Application web sans étape de build : HTML, CSS et JavaScript côté navigateur, avec un petit backend PHP pour les comptes élèves.

## Fonctionnalités

- **Cours complet de néerlandais 4e secondaire** : grammaire, présent et inversion, négation, participes passés, temps primitifs, vocabulaire et fiches express.
- **Leçons interactives** avec exercices corrigés, QCM, exercices audio et explications.
- **Cartes de vocabulaire** (mots néerlandais, traduction, exemple, écoute) avec progression.
- **Défi quotidien** et quiz de révision.
- **XP, rangs, badges, séries de révision** pour suivre la progression.
- **Compte élève** : inscription, connexion, synchronisation de la progression entre appareils via `api.php` (sessions sécurisées, jeton CSRF, limitation des tentatives, stockage JSON avec verrouillage).
- **PWA installable** : manifest, service worker et consultation hors-ligne des ressources déjà chargées.
- Interface responsive, thème clair, accessibilité clavier et lecteur d'écran.

## Structure

```
index.html                  page unique de l'application
styles.css                  styles complets (responsive, composants, impression)
app.js                      logique de l'interface, leçons, quiz, XP, compte
course4e.js                 programme de révision (leçons et exercices)
course-chapters.js          chapitres de cours
grammar-plus.js             fiches de grammaire supplémentaires
grammar-extra.js            fiches et exercices de grammaire bonus
api.php                     API PHP des comptes élèves (enter, logout, sync)
manifest.webmanifest        manifest PWA
sw.js                       service worker (cache des ressources locales)
favicon.svg
icons/                      icônes PWA et Apple Touch
```

## Développement local

Servir le dossier avec PHP (nécessaire pour `api.php`) :

```bash
php -S 127.0.0.1:8000
# http://127.0.0.1:8000/
```

## Déploiement

- Copier les fichiers du site à la racine d'un hébergement statique compatible **PHP 8** (PHP 8.4 recommandé), avec le routage classique vers `index.html` et `api.php`.
- `api.php` stocke les comptes et progressions dans un répertoire de données défini par la variable d'environnement `HALLO_DATA_DIR`, qui doit être accessible en écriture par PHP et **surtout pas** exposé publiquement.
- Servir le site en **HTTPS** pour les cookies de session sécurisés et le service worker.
- Aucune base de données externe n'est nécessaire ; les données sont stockées dans des fichiers JSON verrouillés.
- Le README et l'historique Git ne sont pas nécessaires en production.

---

*Ce projet a été réalisé avec l'aide de l'intelligence artificielle (IA).*
