"use strict";

document.documentElement.classList.add("js");

const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"/></svg>`;
const escapeHTML = (value) => String(value).replace(/[&<>'"]/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
})[character]);

function shuffleOptions(exercise) {
  const options = exercise.options.map((label, index) => ({ label, correct: index === exercise.answer }));
  for (let index = options.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [options[index], options[randomIndex]] = [options[randomIndex], options[index]];
  }
  return options;
}

function focusElement(element) {
  window.requestAnimationFrame(() => element?.focus({ preventScroll: true }));
}

const fallbackLessons = [
  {
    id: "contacts",
    number: 1,
    level: "A1",
    title: "Premiers contacts",
    description: "Salue, remercie et dis au revoir avec les expressions essentielles.",
    icon: "message",
    color: "yellow",
    minutes: 5,
    vocabulary: [
      ["Hallo", "Bonjour"],
      ["Hoi", "Salut"],
      ["Goedemorgen", "Bonjour (le matin)"],
      ["Dank je wel", "Merci beaucoup"],
      ["Alsjeblieft", "S’il te plaît"],
      ["Tot ziens", "Au revoir"]
    ],
    exercises: [
      {
        prompt: "Comment dit-on « Bonjour » en néerlandais ?",
        options: ["Hallo", "Avond", "Straat", "Water"],
        answer: 0,
        note: "« Hallo » fonctionne à tout moment de la journée. « Hoi » est plus informel, comme « salut »."
      },
      {
        prompt: "Que veut dire « Dank je wel » ?",
        options: ["Merci beaucoup", "S’il te plaît", "À bientôt", "Bonne nuit"],
        answer: 0,
        note: "« Dank je » ou « Dank je wel » permet de remercier. « Wel » ajoute une nuance d’insistance."
      },
      {
        type: "audio",
        audio: "Tot ziens",
        prompt: "Quelle expression entends-tu ?",
        options: ["Tot ziens", "Goedenavond", "Alsjeblieft", "Dank je"],
        answer: 0,
        note: "« Tot ziens » signifie « au revoir » ou « à bientôt ». On l’utilise en prenant congé."
      },
      {
        prompt: "Quelle expression utilise-t-on pour dire « À plus tard ! » ?",
        options: ["Tot later", "Tot morgen", "Goedemorgen", "Hoe later"],
        answer: 0,
        note: "« Tot later » veut dire « à plus tard ». Pour « à demain », on dit « tot morgen »."
      }
    ]
  },
  {
    id: "cafe",
    number: 2,
    level: "A1",
    title: "Au café",
    description: "Commande une boisson et demande l’addition en toute confiance.",
    icon: "coffee",
    color: "peach",
    minutes: 6,
    vocabulary: [
      ["de koffie", "le café"],
      ["de thee", "le thé"],
      ["het water", "l’eau"],
      ["de rekening", "l’addition"],
      ["ik wil graag", "je voudrais"],
      ["alstublieft", "s’il vous plaît"]
    ],
    exercises: [
      {
        prompt: "Que commandes-tu si tu dis « Ik wil graag een koffie » ?",
        options: ["Un café", "Un thé", "Un verre d’eau", "Un gâteau"],
        answer: 0,
        note: "« Ik wil graag… » est une manière courante de formuler une commande : « je voudrais… »."
      },
      {
        prompt: "Comment demander « L’addition, s’il vous plaît » ?",
        options: ["De rekening, alstublieft", "Het water, alstublieft", "De koffie, dank je", "Een tafel, alsjeblieft"],
        answer: 0,
        note: "« De rekening » est l’addition. « Alstublieft » est la formule de politesse plus formelle."
      },
      {
        type: "audio",
        audio: "Een thee, alstublieft",
        prompt: "Quelle commande entends-tu ?",
        options: ["Un thé, s’il vous plaît", "Un café, s’il vous plaît", "L’addition, s’il vous plaît", "De l’eau, s’il vous plaît"],
        answer: 0,
        note: "« Een » correspond à « un / une ». Ici, « een thee » signifie donc « un thé »."
      },
      {
        prompt: "Que veut dire « het water » ?",
        options: ["L’eau", "Le lait", "Le thé", "Le jus"],
        answer: 0,
        note: "« Het » est un article, comme « de ». « Water » se reconnaît facilement : c’est l’eau."
      }
    ]
  },
  {
    id: "presentation",
    number: 3,
    level: "A1",
    title: "Faire connaissance",
    description: "Présente-toi, donne ton prénom et demande où quelqu’un habite.",
    icon: "smile",
    color: "mint",
    minutes: 7,
    vocabulary: [
      ["Ik heet…", "Je m’appelle…"],
      ["Hoe heet jij ?", "Comment t’appelles-tu ?"],
      ["Waar woon je ?", "Où habites-tu ?"],
      ["Ik woon in…", "J’habite à / en…"],
      ["Leuk je te ontmoeten", "Ravi de te rencontrer"],
      ["En jij ?", "Et toi ?"]
    ],
    exercises: [
      {
        prompt: "Comment dire « Je m’appelle Emma » ?",
        options: ["Ik heet Emma", "Ik woon Emma", "Jij heet Emma", "Hoe Emma"],
        answer: 0,
        note: "« Ik heet… » signifie littéralement « je me nomme… » : c’est la formule habituelle pour se présenter."
      },
      {
        prompt: "Que signifie « Waar woon je ? »",
        options: ["Où habites-tu ?", "Comment vas-tu ?", "Quel âge as-tu ?", "Que fais-tu ?"],
        answer: 0,
        note: "« Waar » demande un lieu et « wonen » est le verbe « habiter, résider »."
      },
      {
        type: "audio",
        audio: "Leuk je te ontmoeten",
        prompt: "Quelle phrase entends-tu ?",
        options: ["Ravi de te rencontrer", "Comment t’appelles-tu ?", "Où habites-tu ?", "À plus tard"],
        answer: 0,
        note: "« Leuk je te ontmoeten » est une phrase utile juste après une présentation : « ravi de te rencontrer »."
      },
      {
        prompt: "Quelle petite question signifie « Et toi ? »",
        options: ["En jij ?", "Hoe jij ?", "Waar jij ?", "Ik ook"],
        answer: 0,
        note: "« En jij ? » permet de retourner facilement la question à ton interlocuteur."
      }
    ]
  },
  {
    id: "ville",
    number: 4,
    level: "A1",
    title: "Se repérer en ville",
    description: "Demande ton chemin et comprends les indications les plus simples.",
    icon: "map-pin",
    color: "blue",
    minutes: 7,
    vocabulary: [
      ["het station", "la gare"],
      ["de straat", "la rue"],
      ["links", "à gauche"],
      ["rechts", "à droite"],
      ["rechtdoor", "tout droit"],
      ["Waar is… ?", "Où est… ?"]
    ],
    exercises: [
      {
        prompt: "Tu cherches la gare. Que demandes-tu ?",
        options: ["Waar is het station?", "Waar is de straat?", "Hoe is het station?", "Ik station"],
        answer: 0,
        note: "« Waar is het station? » signifie « Où est la gare ? ». « Waar is…? » fonctionne avec tous les lieux."
      },
      {
        prompt: "On te dit « Ga rechtdoor ». Que dois-tu faire ?",
        options: ["Aller tout droit", "Tourner à gauche", "Tourner à droite", "Faire demi-tour"],
        answer: 0,
        note: "« Rechtdoor » signifie « tout droit ». Ne le confonds pas avec « rechts », qui veut dire « à droite »."
      },
      {
        type: "audio",
        audio: "De straat is links",
        prompt: "Où se trouve la rue ?",
        options: ["À gauche", "À droite", "Tout droit", "Derrière"],
        answer: 0,
        note: "« Links » veut dire « à gauche ». La phrase entendue signifie « La rue est à gauche »."
      },
      {
        prompt: "Quel est le contraire de « links » ?",
        options: ["rechts", "rechtdoor", "de straat", "het station"],
        answer: 0,
        note: "« Links » est à gauche et « rechts » à droite."
      }
    ]
  },
  {
    id: "marche",
    number: 5,
    level: "A2",
    title: "Au marché",
    description: "Achète des produits frais et demande les prix comme un local.",
    icon: "basket",
    color: "lilac",
    minutes: 8,
    vocabulary: [
      ["de markt", "le marché"],
      ["de groenten", "les légumes"],
      ["het fruit", "les fruits"],
      ["Hoeveel kost… ?", "Combien coûte… ?"],
      ["een kilo", "un kilo"],
      ["Mag ik… ?", "Puis-je… ?"]
    ],
    exercises: [
      {
        prompt: "Comment demander « Combien ça coûte ? »",
        options: ["Hoeveel kost het?", "Hoe laat is het?", "Waar is de markt?", "Mag ik gaan?"],
        answer: 0,
        note: "« Hoeveel » sert à demander une quantité ou un prix. « Hoeveel kost het? » : combien cela coûte-t-il ?"
      },
      {
        prompt: "Tu veux acheter un kilo de pommes. Quel mot correspond à « un kilo » ?",
        options: ["een kilo", "het fruit", "de markt", "hoeveel"],
        answer: 0,
        note: "« Kilo » s’utilise tel quel. Tu peux dire « een kilo appels, alstublieft » pour un kilo de pommes."
      },
      {
        type: "audio",
        audio: "Mag ik een kilo appels",
        prompt: "Que demande la personne ?",
        options: ["Un kilo de pommes", "Le prix des pommes", "Un sac de légumes", "Où est le marché"],
        answer: 0,
        note: "« Mag ik…? » introduit une demande polie, comme « puis-je…? » ou « je peux avoir…? »."
      },
      {
        prompt: "Que désigne « de groenten » ?",
        options: ["Les légumes", "Les fruits", "Les prix", "Les commerçants"],
        answer: 0,
        note: "« De groenten » est le pluriel de « de groente » : le légume / les légumes."
      }
    ]
  },
  {
    id: "conversation",
    number: 6,
    level: "A2",
    title: "Petites conversations",
    description: "Parle de ta journée, du temps qu’il fait et de tes projets.",
    icon: "sun",
    color: "rose",
    minutes: 9,
    vocabulary: [
      ["Hoe gaat het ?", "Comment ça va ?"],
      ["Goed, dank je", "Bien, merci"],
      ["het weer", "le temps (météo)"],
      ["vandaag", "aujourd’hui"],
      ["morgen", "demain"],
      ["Wat doe je vandaag ?", "Que fais-tu aujourd’hui ?"]
    ],
    exercises: [
      {
        prompt: "Comment répondre « Bien, merci » à « Hoe gaat het? »",
        options: ["Goed, dank je", "Hallo, tot ziens", "Het is morgen", "Ik weet waar"],
        answer: 0,
        note: "« Hoe gaat het? » est la question habituelle pour demander comment va quelqu’un."
      },
      {
        prompt: "Quel mot signifie « demain » ?",
        options: ["morgen", "vandaag", "het weer", "goed"],
        answer: 0,
        note: "Attention : « morgen » peut aussi signifier « matin » selon le contexte. Seul, il veut souvent dire « demain »."
      },
      {
        type: "audio",
        audio: "Wat doe je vandaag",
        prompt: "Quelle question entends-tu ?",
        options: ["Que fais-tu aujourd’hui ?", "Que feras-tu demain ?", "Comment vas-tu ?", "Quel temps fait-il ?"],
        answer: 0,
        note: "« Vandaag » signifie « aujourd’hui ». « Wat doe je? » demande « que fais-tu ? »."
      },
      {
        prompt: "Pour parler de la météo, quel mot utilises-tu ?",
        options: ["het weer", "de straat", "de groenten", "de rekening"],
        answer: 0,
        note: "« Het weer » désigne le temps qu’il fait. Par exemple : « Het weer is goed » — le temps est beau."
      }
    ]
  }
];

const fallbackFlashcards = [
  { id: "fiets", nl: "de fiets", fr: "le vélo", category: "NOM · DE", example: "Ik ga met de fiets.", exampleFr: "Je vais à vélo." },
  { id: "huis", nl: "het huis", fr: "la maison", category: "NOM · HET", example: "Het huis is groot.", exampleFr: "La maison est grande." },
  { id: "vriend", nl: "de vriend", fr: "l’ami", category: "NOM · DE", example: "Hij is mijn vriend.", exampleFr: "C’est mon ami." },
  { id: "trein", nl: "de trein", fr: "le train", category: "NOM · DE", example: "De trein is hier.", exampleFr: "Le train est là." },
  { id: "water", nl: "het water", fr: "l’eau", category: "NOM · HET", example: "Ik drink water.", exampleFr: "Je bois de l’eau." },
  { id: "gezellig", nl: "gezellig", fr: "chaleureux, convivial", category: "ADJECTIF · INCONTURNABLE", example: "Het is hier gezellig.", exampleFr: "C’est convivial ici." }
];

const fallbackDailyQuestions = [
  { prompt: "Que veut dire « de trein » ?", options: ["Le train", "La voiture", "Le vélo", "Le bateau"], answer: 0, note: "« De trein » est le train. La gare se dit « het station »." },
  { prompt: "Comment dit-on « Bonjour » le matin ?", options: ["Goedenavond", "Goedemorgen", "Tot morgen", "Dank je"], answer: 1, note: "« Goedemorgen » est le bonjour du matin ; « goedenavond » s’utilise le soir." },
  { prompt: "Que signifie « Waar is het station? »", options: ["Quand part le train ?", "Où est la gare ?", "Où habites-tu ?", "Combien coûte le billet ?"], answer: 1, note: "« Waar is…? » permet de demander où se trouve quelque chose." },
  { prompt: "Quelle phrase veut dire « Je voudrais un café » ?", options: ["Ik drink een thee", "Ik heet Koffie", "Ik wil graag een koffie", "De koffie is goed"], answer: 2, note: "« Ik wil graag… » permet de formuler poliment ce que tu souhaites." },
  { prompt: "Quel mot signifie « aujourd’hui » ?", options: ["morgen", "links", "gezellig", "vandaag"], answer: 3, note: "« Vandaag » = aujourd’hui ; « morgen » = demain." }
];

const activeCourse = window.HALLO_COURSE || {
  lessons: fallbackLessons,
  flashcards: fallbackFlashcards,
  dailyQuestions: fallbackDailyQuestions
};

// Les fiches de grammaire détaillées et l'exercice de vocabulaire viennent de grammar-plus.js.
const grammarExtras = window.HALLO_GRAMMAR || {};
const grammarMore = window.HALLO_GRAMMAR_EXTRA || {};
const lessons = [...activeCourse.lessons, ...(window.HALLO_NEW_CHAPTERS || [])].map((lesson) => {
  const extra = grammarExtras[lesson.id] || {};
  const more = grammarMore[lesson.id] || {};
  const baseRules = Array.isArray(extra.rules) ? extra.rules : (lesson.rules || []);
  const rules = [...baseRules, ...(more.rules || [])];
  if (!rules.length) rules.push({ title: "À retenir", text: lesson.rule || lesson.description, examples: [] });
  const vocabulary = [...lesson.vocabulary, ...(more.vocabulary || [])];
  const exercises = [...lesson.exercises];
  if (extra.extraExercise) exercises.push(extra.extraExercise);
  exercises.push(...(more.exercises || []));
  return { ...lesson, niveau: extra.niveau || lesson.niveau || 1, rules, vocabulary, exercises };
});
const niveaux = grammarExtras.niveaux || [];
const flashcards = activeCourse.flashcards;
const dailyQuestions = activeCourse.dailyQuestions;

const STORAGE_KEY = "hallo-progress-4e-v2";
const defaultProgress = {
  xp: 0,
  learnedWords: [],
  completedLessons: [],
  bestScores: {},
  dailyBest: {},
  streak: 0,
  lastStudy: null
};

function loadProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!stored || typeof stored !== "object") return { ...defaultProgress };
    return {
      ...defaultProgress,
      ...stored,
      learnedWords: Array.isArray(stored.learnedWords) ? stored.learnedWords : [],
      completedLessons: Array.isArray(stored.completedLessons) ? stored.completedLessons : [],
      bestScores: stored.bestScores && typeof stored.bestScores === "object" ? stored.bestScores : {},
      dailyBest: stored.dailyBest && typeof stored.dailyBest === "object" ? stored.dailyBest : {}
    };
  } catch {
    return { ...defaultProgress };
  }
}

let progress = loadProgress();
let toastTimer;

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    scheduleAccountSync();
    announceNewBadges();
    return true;
  } catch {
    const note = document.querySelector(".local-note");
    if (note) note.textContent = "La sauvegarde locale est bloquée : tes progrès ne seront pas conservés.";
    return false;
  }
}

function mergeProgress(localProgress, remoteProgress) {
  const remote = remoteProgress && typeof remoteProgress === "object" ? remoteProgress : {};
  const merged = { ...defaultProgress, ...localProgress, ...remote };
  merged.learnedWords = [...new Set([...(Array.isArray(localProgress?.learnedWords) ? localProgress.learnedWords : []), ...(Array.isArray(remote.learnedWords) ? remote.learnedWords : [])])];
  merged.completedLessons = [...new Set([...(Array.isArray(localProgress?.completedLessons) ? localProgress.completedLessons : []), ...(Array.isArray(remote.completedLessons) ? remote.completedLessons : [])])];
  const bestScores = { ...(localProgress?.bestScores || {}), ...(remote.bestScores || {}) };
  Object.keys(bestScores).forEach((key) => {
    bestScores[key] = Math.max(Number((localProgress?.bestScores || {})[key] || 0), Number((remote.bestScores || {})[key] || 0));
  });
  merged.bestScores = bestScores;
  const dailyBest = { ...(localProgress?.dailyBest || {}), ...(remote.dailyBest || {}) };
  Object.keys(dailyBest).forEach((key) => {
    dailyBest[key] = Math.max(Number((localProgress?.dailyBest || {})[key] || 0), Number((remote.dailyBest || {})[key] || 0));
  });
  merged.dailyBest = dailyBest;
  const localDate = localProgress?.lastStudy ? String(localProgress.lastStudy) : null;
  const remoteDate = remote.lastStudy ? String(remote.lastStudy) : null;
  merged.lastStudy = localDate && (!remoteDate || localDate >= remoteDate) ? localDate : remoteDate;
  merged.streak = merged.lastStudy === localDate ? Number(localProgress?.streak || 0) : Number(remote.streak || 0);
  merged.xp = Math.max(Number(localProgress?.xp || 0), Number(remote.xp || 0));
  return merged;
}

const ACCOUNT_API = "api.php";
let currentUser = null;
let csrfToken = null;
let accountSyncPromise = Promise.resolve();
let accountSyncTimer = 0;

async function apiRequest(method, payload = null, signal = null) {
  const headers = { "Accept": "application/json" };
  if (method === "POST") {
    headers["Content-Type"] = "application/json";
    headers["X-CSRF-Token"] = csrfToken || "";
  }
  const response = await fetch(ACCOUNT_API, {
    method,
    headers,
    body: payload ? JSON.stringify(payload) : undefined,
    credentials: "same-origin",
    signal
  });
  const data = await response.json().catch(() => ({ ok: false, error: { code: "invalid_response", message: "Réponse invalide du serveur." } }));
  if (!response.ok || !data.ok) {
    const error = new Error(data?.error?.message || "Une erreur est survenue.");
    error.code = data?.error?.code || "request_failed";
    throw error;
  }
  if (data.csrf) csrfToken = data.csrf;
  return data;
}

function scheduleAccountSync() {
  if (!currentUser) return;
  window.clearTimeout(accountSyncTimer);
  accountSyncTimer = window.setTimeout(() => {
    accountSyncPromise = accountSyncPromise.then(async () => {
      try {
        await apiRequest("POST", { action: "sync", progress });
        const note = document.getElementById("sync-note");
        if (note) note.innerHTML = '<svg class="icon"><use href="#icon-cloud"/></svg> Tes progrès sont synchronisés.';
        const syncStatus = document.getElementById("account-sync-status");
        if (syncStatus) {
          syncStatus.classList.remove("error");
          syncStatus.innerHTML = '<svg class="icon"><use href="#icon-cloud"/></svg> Tes progrès sont synchronisés.';
        }
      } catch (error) {
        const note = document.getElementById("sync-note");
        if (note) note.innerHTML = '<svg class="icon"><use href="#icon-check"/></svg> Les progrès restent locaux pour le moment.';
        const syncStatus = document.getElementById("account-sync-status");
        if (syncStatus) {
          syncStatus.classList.add("error");
          syncStatus.innerHTML = '<svg class="icon"><use href="#icon-check"/></svg> Synchronisation impossible.';
        }
      }
    }).catch(() => {});
  }, 500);
}

function dateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function yesterdayKey() {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return dateKey(yesterday);
}

function registerActivity() {
  const today = dateKey();
  if (progress.lastStudy === today) return;
  progress.streak = progress.lastStudy === yesterdayKey() ? Number(progress.streak || 0) + 1 : 1;
  progress.lastStudy = today;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-message").textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { toast.hidden = true; }, 3200);
}

function updateStats() {
  const visibleStreak = [dateKey(), yesterdayKey()].includes(progress.lastStudy) ? Number(progress.streak || 0) : 0;
  const completedCount = lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
  const percentage = Math.round((completedCount / lessons.length) * 100);

  document.getElementById("stat-streak").textContent = visibleStreak;
  document.getElementById("streak-label").textContent = visibleStreak === 1 ? "jour de suite" : "jours de suite";
  document.getElementById("streak-message").textContent = visibleStreak >= 3 ? "Belle série !" : visibleStreak >= 1 ? "Continue !" : "On commence ?";
  document.getElementById("stat-xp").textContent = Number(progress.xp || 0);
  document.getElementById("stat-words").textContent = new Set(progress.learnedWords).size;
  document.getElementById("stat-lessons").textContent = completedCount;
  const headerXp = document.getElementById("header-xp");
  if (headerXp) headerXp.textContent = Number(progress.xp || 0);
  const headerCounter = document.getElementById("header-xp-counter");
  if (headerCounter) headerCounter.setAttribute("aria-label", `${Number(progress.xp || 0)} points d’expérience`);
  const accountXp = document.getElementById("account-xp");
  if (accountXp) accountXp.textContent = Number(progress.xp || 0);
  const accountLessons = document.getElementById("account-lessons");
  if (accountLessons) accountLessons.textContent = `${completedCount}/${lessons.length}`;
  document.getElementById("progress-percent").textContent = `${percentage}%`;
  document.getElementById("progress-label").textContent = `${completedCount} leçon${completedCount > 1 ? "s" : ""} terminée${completedCount > 1 ? "s" : ""} sur ${lessons.length}`;
  document.getElementById("progress-ring").style.setProperty("--progress", `${percentage * 3.6}deg`);

  const goalReached = progress.lastStudy === dateKey();
  document.getElementById("goal-label").textContent = goalReached ? "1 / 1 activité" : "0 / 1 activité";
  document.getElementById("goal-bar").style.width = goalReached ? "100%" : "0%";
  document.getElementById("goal-message").textContent = goalReached ? "Objectif atteint. À demain pour la suite !" : "Une petite leçon suffit pour te lancer.";
}

function speakDutch(text, trigger) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    showToast("La prononciation audio n’est pas disponible dans ce navigateur.");
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "nl-NL";
  utterance.rate = 0.82;
  const voices = window.speechSynthesis.getVoices();
  const dutchVoice = voices.find((voice) => voice.lang.toLowerCase().startsWith("nl"));
  if (dutchVoice) utterance.voice = dutchVoice;

  if (trigger) {
    trigger.classList.add("is-speaking");
    const stop = () => trigger.classList.remove("is-speaking");
    utterance.onend = stop;
    utterance.onerror = stop;
  }
  window.speechSynthesis.speak(utterance);
}

/* ---------- Vocabulaire du héros ---------- */
let flashIndex = 0;
let flashRevealed = false;

function renderFlashcard() {
  const card = flashcards[flashIndex];
  flashRevealed = false;
  document.getElementById("flash-category").textContent = card.category;
  document.getElementById("flash-word").textContent = card.nl;
  document.getElementById("flash-translation").textContent = card.fr;
  document.getElementById("flash-example").textContent = card.example;
  document.getElementById("flash-example-fr").textContent = card.exampleFr;
  document.getElementById("flash-position").textContent = String(flashIndex + 1).padStart(2, "0");
  document.getElementById("translation-placeholder").hidden = false;
  document.getElementById("translation-answer").hidden = true;

  const revealButton = document.getElementById("reveal-word");
  revealButton.disabled = false;
  revealButton.classList.remove("is-learned");
  revealButton.innerHTML = `Voir la traduction ${icon("sparkle")}`;
  document.getElementById("flash-dots").innerHTML = flashcards.map((_, index) => `<span class="${index === flashIndex ? "active" : ""}"></span>`).join("");
}

function revealFlashcard() {
  if (flashRevealed) return;
  flashRevealed = true;
  const card = flashcards[flashIndex];
  const wordKey = `carte:${card.id}`;
  const isNew = !progress.learnedWords.includes(wordKey);

  document.getElementById("translation-placeholder").hidden = true;
  document.getElementById("translation-answer").hidden = false;
  const revealButton = document.getElementById("reveal-word");
  revealButton.disabled = true;
  revealButton.classList.add("is-learned");
  revealButton.innerHTML = `${isNew ? "Mot découvert · +2 XP" : "Mot déjà découvert"} ${icon("check")}`;

  if (isNew) {
    progress.learnedWords.push(wordKey);
    progress.xp = Number(progress.xp || 0) + 2;
    registerActivity();
    saveProgress();
    updateStats();
    showToast("Un nouveau mot dans ta collection · +2 XP");
  }
}

document.getElementById("reveal-word").addEventListener("click", revealFlashcard);
document.getElementById("next-word").addEventListener("click", () => {
  flashIndex = (flashIndex + 1) % flashcards.length;
  renderFlashcard();
});
document.getElementById("flash-audio").addEventListener("click", (event) => speakDutch(flashcards[flashIndex].nl, event.currentTarget));
document.getElementById("flash-listen").addEventListener("click", (event) => speakDutch(flashcards[flashIndex].nl, event.currentTarget));

/* ---------- Parcours par niveaux ---------- */
function lessonCardMarkup(lesson) {
  const completed = progress.completedLessons.includes(lesson.id);
  return `
    <article class="lesson-card">
      <div class="lesson-card-top">
        <span class="lesson-number">${String(lesson.number).padStart(2, "0")}</span>
        ${completed ? `<span class="lesson-complete-badge">${icon("check")} Terminée</span>` : ""}
      </div>
      <h3>${escapeHTML(lesson.title)}</h3>
      <p>${escapeHTML(lesson.description)}</p>
      <div class="lesson-card-footer">
        <span class="lesson-details">${lesson.exercises.length} exercices · ${lesson.minutes} min</span>
        <div class="lesson-card-actions">
          <button class="lesson-start lesson-rules-link" type="button" data-lesson-rules="${lesson.id}" aria-label="Voir les règles de ${escapeHTML(lesson.title)}">Règles</button>
          <button class="lesson-start" type="button" data-lesson="${lesson.id}" aria-label="${completed ? "Revoir les exercices de" : "S’entraîner sur"} ${escapeHTML(lesson.title)}">${completed ? "Revoir" : "S’entraîner"} ${icon("arrow")}</button>
        </div>
      </div>
    </article>`;
}

function renderLessons() {
  const grid = document.getElementById("lesson-grid");
  grid.innerHTML = niveaux.map((niveau) => {
    const items = lessons.filter((lesson) => lesson.niveau === niveau.number);
    const done = items.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
    return `
      <section class="niveau-group" aria-labelledby="niveau-title-${niveau.number}">
        <header class="niveau-heading">
          <span class="niveau-number">Niveau ${niveau.number}</span>
          <h3 id="niveau-title-${niveau.number}">${escapeHTML(niveau.title)}</h3>
          <span class="niveau-progress">${done}/${items.length}</span>
        </header>
        <div class="niveau-cards">${items.map(lessonCardMarkup).join("")}</div>
      </section>`;
  }).join("");
}

/* ---------- Leçon en fenêtre modale ---------- */
const lessonDialog = document.getElementById("lesson-dialog");
const dialogContent = document.getElementById("dialog-content");
const dialogNext = document.getElementById("dialog-next");
let lessonSession = null;
let lastLessonId = null;
let lastLessonView = "exercise";
let lastLessonTrigger = null;

function focusDialogTitle() {
  focusElement(document.getElementById("dialog-title"));
}

function vocabListMarkup(lesson) {
  return `<div class="vocab-list">
    ${lesson.vocabulary.map(([dutch, french]) => `
      <div class="vocab-item">
        <div><strong lang="nl">${escapeHTML(dutch)}</strong><span>${escapeHTML(french)}</span></div>
        <button class="vocab-audio" type="button" data-speak="${escapeHTML(dutch)}" aria-label="Écouter ${escapeHTML(dutch)}">${icon("volume")}</button>
      </div>`).join("")}
  </div>`;
}

function openLesson(lessonId, view = "exercise", trigger = null) {
  const lesson = lessons.find((item) => item.id === lessonId);
  if (!lesson) return;
  lastLessonId = lessonId;
  lastLessonView = view === "rules" ? "rules" : "exercise";
  lastLessonTrigger = trigger || document.querySelector(
    lastLessonView === "rules" ? `[data-lesson-rules="${lessonId}"]` : `[data-lesson="${lessonId}"]`
  );
  lessonSession = {
    lesson,
    phase: view === "rules" ? "rules" : "question",
    index: 0,
    score: 0,
    recorded: false,
    xpEarned: 0
  };
  if (!lessonDialog.open) lessonDialog.showModal();
  document.body.classList.add("dialog-open");
  if (view === "rules") renderLessonRules();
  else renderLessonQuestion();
  focusDialogTitle();
}

function closeLesson() {
  if (lessonDialog.open) lessonDialog.close();
}

function renderLessonRules() {
  const { lesson } = lessonSession;
  lessonSession.phase = "rules";
  document.getElementById("dialog-level").textContent = `Niveau ${lesson.niveau}`;
  document.getElementById("dialog-meta").textContent = `Chapitre ${lesson.number} · les règles`;
  document.getElementById("dialog-progress-bar").style.width = "0%";
  document.getElementById("dialog-question-count").textContent = `${lesson.rules.length} règle${lesson.rules.length > 1 ? "s" : ""} à retenir`;
  dialogContent.innerHTML = `
    <p class="quiz-instruction">Comprendre la règle</p>
    <h2 id="dialog-title" tabindex="-1">${escapeHTML(lesson.title)}</h2>
    <p class="lesson-intro-copy">${escapeHTML(lesson.description)}</p>
    <div class="rule-list">
      ${lesson.rules.map((rule, ruleIndex) => `
        <article class="rule-card">
          <div class="rule-card-head">
            <span class="rule-number">${String(ruleIndex + 1).padStart(2, "0")}</span>
            <h3>${escapeHTML(rule.title)}</h3>
          </div>
          <p>${escapeHTML(rule.text)}</p>
          ${Array.isArray(rule.schema) && rule.schema.length ? `
            <div class="rule-schema">
              ${rule.schema.map((step) => `
                <div class="schema-step${step.verb ? " verb" : ""}">
                  <small>${escapeHTML(step.label)}</small>
                  <strong lang="nl">${escapeHTML(step.text)}</strong>
                </div>`).join("")}
            </div>` : ""}
          ${Array.isArray(rule.examples) && rule.examples.length ? `
            <div class="rule-examples">
              ${rule.examples.map(([dutch, french]) => `
                <div class="rule-example">
                  <div><strong lang="nl">${escapeHTML(dutch)}</strong><span>${escapeHTML(french)}</span></div>
                  <button class="vocab-audio" type="button" data-speak="${escapeHTML(dutch)}" aria-label="Écouter ${escapeHTML(dutch)}">${icon("volume")}</button>
                </div>`).join("")}
            </div>` : ""}
          ${rule.tip ? `<p class="rule-tip">${icon("sparkle")} <span>${escapeHTML(rule.tip)}</span></p>` : ""}
        </article>`).join("")}
    </div>
    <details class="vocab-helper rules-vocab">
      <summary>${icon("book")} Vocabulaire utile <span class="vocab-count">${lesson.vocabulary.length} mots</span></summary>
      ${vocabListMarkup(lesson)}
    </details>`;
  dialogNext.hidden = false;
  dialogNext.innerHTML = `Faire les exercices ${icon("arrow")}`;
}

function renderLessonQuestion() {
  const { lesson, index } = lessonSession;
  const exercise = lesson.exercises[index];
  const options = shuffleOptions(exercise);
  lessonSession.currentOptions = options;
  lessonSession.phase = "question";
  document.getElementById("dialog-level").textContent = `Niveau ${lesson.niveau}`;
  document.getElementById("dialog-meta").textContent = `Chapitre ${lesson.number} · ${lesson.minutes} min`;
  document.getElementById("dialog-progress-bar").style.width = `${((index + 1) / lesson.exercises.length) * 100}%`;
  document.getElementById("dialog-question-count").textContent = `Question ${index + 1} sur ${lesson.exercises.length}`;
  const instruction = exercise.type === "audio"
    ? "Exercice de compréhension orale"
    : exercise.type === "vocabulary"
      ? "Question de vocabulaire"
      : "Choisis la bonne réponse";
  dialogContent.innerHTML = `
    <p class="quiz-instruction">${instruction}</p>
    <h2 id="dialog-title" tabindex="-1">${escapeHTML(lesson.title)}</h2>
    <div class="question-helpers">
      <details class="helper-card rule-reminder">
        <summary>${icon("book")} Rappel de la règle <span>${lesson.rules.length} règle${lesson.rules.length > 1 ? "s" : ""}</span></summary>
        <div class="rule-reminder-body">
          ${lesson.rules.map((rule) => `
            <p><strong>${escapeHTML(rule.title)}</strong><span>${escapeHTML(rule.text)}</span></p>`).join("")}
        </div>
      </details>
      <details class="helper-card vocab-helper">
        <summary>${icon("sparkle")} Vocabulaire utile <span class="vocab-count">${lesson.vocabulary.length} mots</span></summary>
        ${vocabListMarkup(lesson)}
      </details>
    </div>
    <p class="dialog-prompt" ${exercise.type === "audio" ? "" : "lang=\"fr\""}>${escapeHTML(exercise.prompt)}</p>
    ${exercise.type === "audio" ? `<button class="dialog-listen" type="button" data-speak="${escapeHTML(exercise.audio)}">${icon("volume")} Écouter la phrase</button>` : ""}
    <div class="dialog-options">
      ${options.map((option, optionIndex) => `
        <button class="dialog-option" type="button" data-dialog-option="${optionIndex}">
          <span class="option-letter">${String.fromCharCode(65 + optionIndex)}</span>
          <span>${escapeHTML(option.label)}</span>
        </button>`).join("")}
    </div>
    <div class="dialog-feedback" id="dialog-feedback" aria-live="polite" hidden></div>`;
  dialogNext.hidden = true;
  focusDialogTitle();
}

function answerLesson(optionIndex) {
  if (!lessonSession || lessonSession.phase !== "question") return;
  const { lesson, index } = lessonSession;
  const exercise = lesson.exercises[index];
  const correctOptionIndex = lessonSession.currentOptions.findIndex((option) => option.correct);
  const correct = lessonSession.currentOptions[optionIndex]?.correct === true;
  if (correct) lessonSession.score += 1;
  lessonSession.phase = "feedback";

  dialogContent.querySelectorAll("[data-dialog-option]").forEach((button) => {
    const buttonIndex = Number(button.dataset.dialogOption);
    button.disabled = true;
    if (buttonIndex === correctOptionIndex) button.classList.add("correct");
    else if (buttonIndex === optionIndex) button.classList.add("wrong");
    else button.classList.add("dimmed");
    if (buttonIndex === correctOptionIndex) button.querySelector(".option-letter").innerHTML = icon("check");
    if (buttonIndex === optionIndex && !correct) button.querySelector(".option-letter").innerHTML = "×";
  });

  const feedback = document.getElementById("dialog-feedback");
  feedback.hidden = false;
  feedback.classList.toggle("error", !correct);
  feedback.innerHTML = `<strong>${correct ? "Heel goed ! · Très bien !" : "Presque ! La bonne réponse est en vert."}</strong>${escapeHTML(exercise.note)}`;
  dialogNext.hidden = false;
  dialogNext.innerHTML = `${index === lesson.exercises.length - 1 ? "Voir mes résultats" : "Continuer"} ${icon("arrow")}`;
  focusElement(dialogNext);
}

function finishLesson() {
  const { lesson, score } = lessonSession;
  lessonSession.phase = "finish";

  if (!lessonSession.recorded) {
    const previousBest = Number(progress.bestScores[lesson.id] || 0);
    lessonSession.xpEarned = Math.max(0, score - previousBest) * 10;
    progress.bestScores[lesson.id] = Math.max(previousBest, score);
    progress.xp = Number(progress.xp || 0) + lessonSession.xpEarned;
    if (!progress.completedLessons.includes(lesson.id)) {
      progress.completedLessons.push(lesson.id);
      lessonSession.xpEarned += FIRST_COMPLETION_BONUS;
      progress.xp = Number(progress.xp || 0) + FIRST_COMPLETION_BONUS;
    }
    lesson.vocabulary.forEach((_, index) => {
      const key = `lecon:${lesson.id}:${index}`;
      if (!progress.learnedWords.includes(key)) progress.learnedWords.push(key);
    });
    registerActivity();
    saveProgress();
    lessonSession.recorded = true;
    updateStats();
    renderLessons();
  }

  document.getElementById("dialog-progress-bar").style.width = "100%";
  document.getElementById("dialog-question-count").textContent = "Leçon terminée";
  const resultMessage = score === lesson.exercises.length
    ? "Sans faute ! Tu maîtrises déjà ces nouveaux mots."
    : score >= Math.ceil(lesson.exercises.length / 2)
      ? "Beau travail ! Reviens sur la leçon plus tard pour ancrer ces nouveaux mots."
      : "Le plus important, c’est d’essayer. Une deuxième lecture et tout deviendra plus clair.";
  dialogContent.innerHTML = `
    <div class="lesson-finish">
      <span class="finish-icon">${icon("trophy")}</span>
      <h2 id="dialog-title" tabindex="-1">Goed bezig !</h2>
      <p>${resultMessage}</p>
      <div class="lesson-result">
        <div><strong>${score}/${lesson.exercises.length}</strong><span>bonnes réponses</span></div>
        <div><strong>+${lessonSession.xpEarned}</strong><span>points XP</span></div>
      </div>
      <div class="lesson-finish-actions">
        <button class="button button-primary" type="button" data-dialog-action="close">Retour au parcours ${icon("arrow")}</button>
        <button class="button button-secondary" type="button" data-dialog-action="restart">${icon("refresh")} Recommencer</button>
        <button class="button button-secondary" type="button" data-dialog-action="rules">${icon("book")} Revoir les règles</button>
      </div>
    </div>`;
  dialogNext.hidden = true;
  focusDialogTitle();
}

document.getElementById("lesson-grid").addEventListener("click", (event) => {
  const rulesButton = event.target.closest("[data-lesson-rules]");
  if (rulesButton) {
    openLesson(rulesButton.dataset.lessonRules, "rules", rulesButton);
    return;
  }
  const button = event.target.closest("[data-lesson]");
  if (button) openLesson(button.dataset.lesson, "exercise", button);
});

document.getElementById("dialog-close").addEventListener("click", closeLesson);
lessonDialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  window.speechSynthesis?.cancel();
  const fallbackSelector = lastLessonView === "rules"
    ? `[data-lesson-rules="${lastLessonId}"]`
    : `[data-lesson="${lastLessonId}"]`;
  const opener = lastLessonTrigger && document.contains(lastLessonTrigger)
    ? lastLessonTrigger
    : lastLessonId ? document.querySelector(fallbackSelector) : null;
  focusElement(opener);
});

dialogNext.addEventListener("click", () => {
  if (!lessonSession) return;
  if (lessonSession.phase === "rules") {
    lessonSession.index = 0;
    lessonSession.score = 0;
    lessonSession.recorded = false;
    lessonSession.xpEarned = 0;
    renderLessonQuestion();
  } else if (lessonSession.phase === "feedback") {
    if (lessonSession.index < lessonSession.lesson.exercises.length - 1) {
      lessonSession.index += 1;
      renderLessonQuestion();
    } else finishLesson();
  }
});

dialogContent.addEventListener("click", (event) => {
  const audioButton = event.target.closest("[data-speak]");
  if (audioButton) {
    speakDutch(audioButton.dataset.speak, audioButton);
    return;
  }
  const option = event.target.closest("[data-dialog-option]");
  if (option) {
    answerLesson(Number(option.dataset.dialogOption));
    return;
  }
  const action = event.target.closest("[data-dialog-action]")?.dataset.dialogAction;
  if (action === "close") closeLesson();
  if (action === "rules") {
    renderLessonRules();
    focusDialogTitle();
  }
  if (action === "restart") {
    lessonSession.index = 0;
    lessonSession.score = 0;
    lessonSession.recorded = false;
    lessonSession.xpEarned = 0;
    renderLessonQuestion();
    focusDialogTitle();
  }
});

/* ---------- Défi express ---------- */
const dailyQuiz = document.getElementById("daily-quiz");
const quizContent = document.getElementById("quiz-content");
let quizSession = { index: 0, score: 0, answered: false, finished: false };

function renderDailyQuestion(moveFocus = false) {
  const question = dailyQuestions[quizSession.index];
  quizSession.answered = false;
  document.getElementById("quiz-step").textContent = `QUESTION ${quizSession.index + 1} SUR ${dailyQuestions.length}`;
  document.getElementById("quiz-score").textContent = quizSession.score;
  document.getElementById("quiz-progress-bar").style.width = `${((quizSession.index + 1) / dailyQuestions.length) * 100}%`;
  quizContent.innerHTML = `
    <p class="quiz-instruction">Choisis la bonne traduction</p>
    <h3 id="quiz-question" tabindex="-1">${escapeHTML(question.prompt)}</h3>
    <div class="quiz-options">
      ${question.options.map((option, index) => `
        <button class="quiz-option" type="button" data-quiz-option="${index}">
          <span class="option-letter">${String.fromCharCode(65 + index)}</span>
          <span>${escapeHTML(option)}</span>
        </button>`).join("")}
    </div>
    <div class="quiz-feedback" id="quiz-feedback" aria-live="polite" hidden></div>
    <button class="button quiz-next" id="quiz-next" type="button" hidden>Question suivante ${icon("arrow")}</button>`;
  if (moveFocus) focusElement(document.getElementById("quiz-question"));
}

function answerDailyQuestion(optionIndex) {
  if (quizSession.answered || quizSession.finished) return;
  quizSession.answered = true;
  const question = dailyQuestions[quizSession.index];
  const correct = optionIndex === question.answer;
  if (correct) quizSession.score += 1;
  document.getElementById("quiz-score").textContent = quizSession.score;

  quizContent.querySelectorAll("[data-quiz-option]").forEach((button) => {
    const buttonIndex = Number(button.dataset.quizOption);
    button.disabled = true;
    if (buttonIndex === question.answer) button.classList.add("correct");
    else if (buttonIndex === optionIndex) button.classList.add("wrong");
    else button.classList.add("dimmed");
    if (buttonIndex === question.answer) button.querySelector(".option-letter").innerHTML = icon("check");
    if (buttonIndex === optionIndex && !correct) button.querySelector(".option-letter").innerHTML = "×";
  });

  const feedback = document.getElementById("quiz-feedback");
  feedback.hidden = false;
  feedback.classList.toggle("error", !correct);
  feedback.innerHTML = `<strong>${correct ? "Exact !" : "Pas tout à fait."}</strong> ${escapeHTML(question.note)}`;
  const nextButton = document.getElementById("quiz-next");
  nextButton.hidden = false;
  nextButton.innerHTML = `${quizSession.index === dailyQuestions.length - 1 ? "Voir le résultat" : "Question suivante"} ${icon("arrow")}`;
  focusElement(nextButton);
}

function finishDailyQuiz() {
  quizSession.finished = true;
  const today = dateKey();
  const previousBest = Number(progress.dailyBest[today] || 0);
  const earnedXP = Math.max(0, quizSession.score - previousBest) * 5;
  progress.dailyBest[today] = Math.max(previousBest, quizSession.score);
  progress.xp = Number(progress.xp || 0) + earnedXP;
  registerActivity();
  saveProgress();
  updateStats();

  document.getElementById("quiz-step").textContent = "DÉFI TERMINÉ";
  document.getElementById("quiz-progress-bar").style.width = "100%";
  const message = quizSession.score === 5 ? "Fantastisch ! Un sans-faute." : quizSession.score >= 3 ? "Goed bezig ! Tu es sur la bonne voie." : "Chaque essai fait progresser. On retente ?";
  quizContent.innerHTML = `
    <div class="quiz-finished">
      <span class="finish-icon">${icon("trophy")}</span>
      <h3 tabindex="-1">${message}</h3>
      <p>Tu as obtenu <strong>${quizSession.score} bonne${quizSession.score > 1 ? "s" : ""} réponse${quizSession.score > 1 ? "s" : ""} sur 5</strong> et gagné <strong>${earnedXP} XP</strong>.</p>
      <button class="button button-primary" type="button" data-quiz-restart>${icon("refresh")} Rejouer le défi</button>
    </div>`;
  focusElement(quizContent.querySelector("h3"));
}

dailyQuiz.addEventListener("click", (event) => {
  const option = event.target.closest("[data-quiz-option]");
  if (option) {
    answerDailyQuestion(Number(option.dataset.quizOption));
    return;
  }
  if (event.target.closest("#quiz-next")) {
    if (quizSession.index < dailyQuestions.length - 1) {
      quizSession.index += 1;
      renderDailyQuestion(true);
    } else finishDailyQuiz();
    return;
  }
  if (event.target.closest("[data-quiz-restart]")) {
    quizSession = { index: 0, score: 0, answered: false, finished: false };
    renderDailyQuestion(true);
  }
});

/* ---------- Compte et synchronisation ---------- */
const accountDialog = document.getElementById("account-dialog");
const accountButton = document.getElementById("account-button");
const accountClose = document.getElementById("account-close");
const enterForm = document.getElementById("enter-form");
const enterFeedback = document.getElementById("enter-feedback");
const logoutButton = document.getElementById("logout-button");

function setAccountFeedback(element, message = "") {
  if (!element) return;
  element.hidden = !message;
  element.textContent = message;
}

function adoptAccount(user, remoteProgress) {
  currentUser = user;
  progress = mergeProgress(progress, remoteProgress || {});
  saveProgress();
  updateStats();
  renderLessons();
  updateAccountUI();
  showToast(`Bienvenue, ${user.username}. Tes XP sont synchronisés.`);
}

function updateAccountUI() {
  const avatar = document.getElementById("account-avatar");
  const label = document.getElementById("account-label");
  const loggedOut = document.getElementById("account-logged-out");
  const loggedIn = document.getElementById("account-logged-in");
  if (!currentUser) {
    accountButton.classList.remove("connected");
    label.textContent = "Compte";
    accountButton.setAttribute("aria-label", "Ouvrir mon compte");
    if (avatar) avatar.innerHTML = icon("user");
    loggedOut.hidden = false;
    loggedIn.hidden = true;
    return;
  }
  accountButton.classList.add("connected");
  label.textContent = currentUser.username;
  accountButton.setAttribute("aria-label", `Compte de ${currentUser.username}`);
  if (avatar) avatar.textContent = currentUser.username.slice(0, 1).toUpperCase();
  loggedOut.hidden = true;
  loggedIn.hidden = false;
  const username = document.getElementById("profile-username");
  if (username) username.textContent = currentUser.username;
  const accountXp = document.getElementById("account-xp");
  const accountLessons = document.getElementById("account-lessons");
  if (accountXp) accountXp.textContent = Number(progress.xp || 0);
  if (accountLessons) accountLessons.textContent = `${lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length}/${lessons.length}`;
  const syncStatus = document.getElementById("account-sync-status");
  if (syncStatus) syncStatus.classList.remove("error");
}

async function initAccount() {
  try {
    const data = await apiRequest("GET");
    csrfToken = data.csrf || csrfToken;
    if (data.authenticated && data.user) {
      adoptAccount(data.user, data.progress);
    } else {
      updateAccountUI();
    }
  } catch (error) {
    updateAccountUI();
  }
}

function openAccountDialog() {
  accountDialog.showModal();
  document.body.classList.add("dialog-open");
  focusElement(document.getElementById("enter-username"));
}

function closeAccountDialog() {
  if (accountDialog.open) accountDialog.close();
}

accountButton.addEventListener("click", openAccountDialog);
accountClose.addEventListener("click", closeAccountDialog);
accountDialog.addEventListener("click", (event) => {
  if (event.target === accountDialog) closeAccountDialog();
});
accountDialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  setAccountFeedback(enterFeedback, "");
});

enterForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = enterForm.querySelector(".auth-submit");
  if (button) button.disabled = true;
  setAccountFeedback(enterFeedback, "");
  try {
    const data = await apiRequest("POST", {
      action: "enter",
      username: document.getElementById("enter-username").value.trim()
    });
    adoptAccount(data.user, data.progress);
    accountDialog.close();
  } catch (error) {
    setAccountFeedback(enterFeedback, error.message || "Une erreur est survenue.");
  } finally {
    if (button) button.disabled = false;
  }
});

logoutButton.addEventListener("click", async () => {
  try {
    const data = await apiRequest("POST", { action: "logout" });
    if (data?.csrf) csrfToken = data.csrf;
  } catch (error) {
    // Même si le serveur est indisponible, on nettoie l’interface locale.
  }
  currentUser = null;
  updateAccountUI();
  showToast("Tu es déconnecté.");
});

/* ---------- Navigation et animations ---------- */
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.getElementById("main-nav");

function closeMenu(returnFocus = false) {
  const wasOpen = mainNav.classList.contains("open");
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  if (returnFocus && wasOpen) focusElement(menuToggle);
}

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  if (open) focusElement(mainNav.querySelector("a"));
});
mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => closeMenu()));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu(true);
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".header-inner")) closeMenu();
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px" });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

/* ---------- Rangs et badges ---------- */
const FIRST_COMPLETION_BONUS = 30;
const BADGES_KEY = "hallo-badges-seen";
const RANKS = [
  { xp: 0, name: "Débutant" },
  { xp: 100, name: "Apprenti" },
  { xp: 300, name: "Explorateur" },
  { xp: 600, name: "Bavard" },
  { xp: 1000, name: "Expert" },
  { xp: 1600, name: "Maître du néerlandais" }
];
const BADGES = [
  { id: "premier-pas", icon: "sparkle", title: "Premier pas", text: "Terminer un chapitre", check: (p) => p.completedLessons.length >= 1 },
  { id: "sans-faute", icon: "trophy", title: "Sans faute", text: "10/10 sur un chapitre", check: (p) => Object.values(p.bestScores).some((score) => Number(score) >= 10) },
  { id: "serie-3", icon: "flame", title: "En feu", text: "3 jours de suite", check: (p) => Number(p.streak || 0) >= 3 },
  { id: "serie-7", icon: "flame", title: "Semaine parfaite", text: "7 jours de suite", check: (p) => Number(p.streak || 0) >= 7 },
  { id: "defi-parfait", icon: "check", title: "Défi parfait", text: "5/5 au défi express", check: (p) => Object.values(p.dailyBest).some((score) => Number(score) >= 5) },
  { id: "collection", icon: "book", title: "Collectionneur", text: "20 notions découvertes", check: (p) => new Set(p.learnedWords).size >= 20 },
  { id: "niveau", icon: "target", title: "Niveau complet", text: "Finir un niveau entier", check: (p) => niveaux.some((niveau) => lessons.filter((lesson) => lesson.niveau === niveau.number).every((lesson) => p.completedLessons.includes(lesson.id))) },
  { id: "champion", icon: "trophy", title: "Champion", text: "Terminer tous les chapitres", check: (p) => lessons.every((lesson) => p.completedLessons.includes(lesson.id)) }
];

function currentRankIndex(xp) {
  let index = 0;
  RANKS.forEach((rank, rankIndex) => { if (xp >= rank.xp) index = rankIndex; });
  return index;
}

function renderRewards() {
  const xp = Number(progress.xp || 0);
  const index = currentRankIndex(xp);
  const rank = RANKS[index];
  const next = RANKS[index + 1];
  const percent = next ? Math.round(((xp - rank.xp) / (next.xp - rank.xp)) * 100) : 100;
  document.getElementById("rank-number").textContent = index + 1;
  document.getElementById("rank-name").textContent = rank.name;
  document.getElementById("rank-next").textContent = next ? `Encore ${next.xp - xp} XP pour « ${next.name} »` : "Tu as atteint le rang maximum.";
  document.getElementById("rank-bar").style.width = `${percent}%`;
  const unlockedCount = BADGES.filter((badge) => badge.check(progress)).length;
  document.getElementById("badge-count").textContent = `${unlockedCount}/${BADGES.length}`;
  document.getElementById("badge-grid").innerHTML = BADGES.map((badge) => {
    const unlocked = badge.check(progress);
    return `
      <div class="badge-item ${unlocked ? "unlocked" : "locked"}">
        <span class="badge-icon">${icon(badge.icon)}</span>
        <strong>${badge.title}</strong>
        <span>${badge.text}</span>
      </div>`;
  }).join("");
}

function announceNewBadges() {
  const hadRecord = localStorage.getItem(BADGES_KEY) !== null;
  let seen = [];
  try { seen = JSON.parse(localStorage.getItem(BADGES_KEY)) || []; } catch { seen = []; }
  const unlocked = BADGES.filter((badge) => badge.check(progress)).map((badge) => badge.id);
  const fresh = BADGES.filter((badge) => unlocked.includes(badge.id) && !seen.includes(badge.id));
  try { localStorage.setItem(BADGES_KEY, JSON.stringify(unlocked)); } catch { /* stockage indisponible */ }
  if (hadRecord && fresh.length) {
    showToast(fresh.length === 1 ? `Nouveau badge : ${fresh[0].title}` : `${fresh.length} nouveaux badges débloqués !`);
  }
  renderRewards();
}

renderFlashcard();
renderLessons();
renderDailyQuestion();
updateStats();
announceNewBadges();
initAccount();

/* ---------- Installation PWA ---------- */
const installButton = document.getElementById("install-app-button");
let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (installButton) installButton.hidden = false;
});
if (installButton) {
  installButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installButton.hidden = true;
    if (choice.outcome === "accepted") showToast("Hallo. est installée sur ton appareil.");
  });
}
window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  if (installButton) installButton.hidden = true;
  showToast("Hallo. est installée. Bonne révision !");
});
if ("serviceWorker" in navigator) {
  const registerServiceWorker = () => navigator.serviceWorker.register("/sw.js?v=2.2.3").catch(() => {});
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", registerServiceWorker, { once: true });
  } else {
    registerServiceWorker();
  }
}
