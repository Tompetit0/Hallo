"use strict";

// Niveaux, règles de grammaire et exercice de vocabulaire par chapitre.
window.HALLO_GRAMMAR = {
  niveaux: [
    { number: 1, title: "Les bases" },
    { number: 2, title: "Le passé" },
    { number: 3, title: "Phrases complexes" },
    { number: 4, title: "Vie quotidienne" },
    { number: 5, title: "Décrire et écrire" },
    { number: 6, title: "Examen" }
  ],

  present: {
    niveau: 1,
    rules: [
      {
        title: "Le verbe est en 2e place",
        text: "Dans une phrase affirmative, le verbe conjugué est toujours le deuxième élément.",
        examples: [["Ik werk vandaag.", "Je travaille aujourd’hui."]]
      },
      {
        title: "Inversion : construire la phrase",
        text: "Si la phrase commence par autre chose que le sujet (temps, lieu, complément), le verbe reste en 2e place et le sujet passe après lui.",
        schema: [
          { label: "1re place", text: "Vandaag" },
          { label: "2e place · verbe", text: "ga", verb: true },
          { label: "Sujet", text: "ik" },
          { label: "Reste", text: "naar school" }
        ],
        examples: [
          ["Vandaag ga ik naar school.", "Aujourd’hui, je vais à l’école."],
          ["Elke dag werkt hij.", "Chaque jour, il travaille."]
        ]
      },
      {
        title: "Terminaisons du présent",
        text: "On garde le radical (infinitif sans -en). Avec « ik » : pas de terminaison. Avec jij, hij, zij, het : -t. Avec wij, jullie, zij (pluriel) : -en.",
        examples: [
          ["werken : ik werk · jij werkt · hij werkt", "travailler : je travaille · tu travailles · il travaille"],
          ["wij werken · jullie werken · zij werken", "nous travaillons · vous travaillez · ils travaillent"]
        ]
      },
      {
        title: "Question : le verbe vient en premier",
        text: "Question fermée : verbe + sujet. Question avec un mot interrogatif (waar, wat, wanneer) : mot + verbe + sujet. Avec « jij », le -t disparaît.",
        examples: [
          ["Werk jij vandaag?", "Tu travailles aujourd’hui ?"],
          ["Waar woon je?", "Où habites-tu ?"]
        ]
      }
    ],
    extraExercise: {
      type: "vocabulary",
      prompt: "Que signifie le verbe « werken » ?",
      options: ["travailler", "habiter", "étudier", "parler"],
      answer: 0,
      note: "« Werken » signifie travailler. On le retrouve dans « Ik werk », « wij werken » et « gewerkt »."
    }
  },

  negation: {
    niveau: 1,
    rules: [
      {
        title: "Geen : pas de + nom",
        text: "« Geen » s’emploie devant un nom qui n’est pas précédé de « de » ou « het ». Il correspond à « pas de ».",
        examples: [
          ["Ik heb geen tijd.", "Je n’ai pas de temps."],
          ["Zij heeft geen fiets.", "Elle n’a pas de vélo."]
        ]
      },
      {
        title: "Niet : verbe, adjectif ou nom précis",
        text: "« Niet » sert à nier une action, un adjectif, ou un nom précédé de « de » ou « het ».",
        examples: [
          ["Ik werk niet.", "Je ne travaille pas."],
          ["Het is niet koud.", "Il ne fait pas froid."],
          ["Ik heb de fiets niet.", "Je n’ai pas le vélo."]
        ]
      },
      {
        title: "La place de niet",
        text: "« Niet » se place après le verbe conjugué, et avant le complément de lieu ou de direction.",
        examples: [
          ["Ik ga niet naar school.", "Je ne vais pas à l’école."],
          ["Hij woont niet in Gent.", "Il n’habite pas à Gand."]
        ]
      }
    ],
    extraExercise: {
      type: "vocabulary",
      prompt: "Que signifie « geen tijd » ?",
      options: ["pas de temps", "beaucoup de temps", "du temps libre", "à temps"],
      answer: 0,
      note: "« Geen » sert à nier le nom indéfini « tijd » : geen tijd = pas de temps."
    }
  },

  participes: {
    niveau: 2,
    rules: [
      {
        title: "ge- + radical + -t ou -d",
        text: "Si le radical finit par k, f, p, s, t ou ch, on ajoute -t. Dans les autres cas, on ajoute -d.",
        examples: [
          ["werken → gewerkt", "travailler → travaillé"],
          ["spelen → gespeeld", "jouer → joué"],
          ["maken → gemaakt", "faire → fait"]
        ]
      },
      {
        title: "Pas de ge- avec certains préfixes",
        text: "Les verbes commençant par be-, er-, her-, ver-, ont- ou mis- ne prennent pas ge- au participe.",
        examples: [
          ["bezoeken → bezocht", "visiter → visité"],
          ["vergeten → vergeten", "oublier → oublié"]
        ]
      },
      {
        title: "Participes irréguliers",
        text: "Ils se mémorisent avec les temps primitifs.",
        examples: [
          ["gaan → gegaan", "aller → allé"],
          ["schrijven → geschreven", "écrire → écrit"],
          ["kopen → gekocht", "acheter → acheté"]
        ]
      }
    ],
    extraExercise: {
      type: "vocabulary",
      prompt: "Que signifie « de brief » ?",
      options: ["la lettre", "le livre", "le journal", "le message"],
      answer: 0,
      note: "« De brief » signifie la lettre. Le participe « geschreven » vient de « schrijven » (écrire)."
    }
  },

  perfectum: {
    niveau: 2,
    rules: [
      {
        title: "Auxiliaire + participe",
        text: "Le perfectum se forme avec un auxiliaire conjugué (hebben ou zijn). Le participe passé se place en fin de phrase.",
        schema: [
          { label: "Sujet", text: "Ik" },
          { label: "Auxiliaire · 2e place", text: "heb", verb: true },
          { label: "Complément", text: "gisteren" },
          { label: "Participe · fin", text: "gewerkt", verb: true }
        ],
        examples: [
          ["Ik heb gewerkt.", "J’ai travaillé."],
          ["Wij zijn gegaan.", "Nous sommes allés."]
        ]
      },
      {
        title: "Hebben ou zijn ?",
        text: "La plupart des verbes prennent « hebben ». Les verbes de déplacement ou de changement d’état (gaan, komen, blijven, worden, zijn) prennent « zijn ».",
        examples: [
          ["Hij is naar huis gegaan.", "Il est rentré à la maison."],
          ["Zij is thuis gebleven.", "Elle est restée à la maison."]
        ]
      },
      {
        title: "L’auxiliaire suit l’inversion",
        text: "Si la phrase commence par un complément, l’auxiliaire passe en 2e place, avant le sujet.",
        examples: [
          ["Gisteren heb ik gewerkt.", "Hier, j’ai travaillé."],
          ["Gisteren ben ik naar Gent gegaan.", "Hier, je suis allé à Gand."]
        ]
      }
    ],
    extraExercise: {
      type: "vocabulary",
      prompt: "Que signifie « gisteren » ?",
      options: ["hier", "demain", "aujourd’hui", "maintenant"],
      answer: 0,
      note: "« Gisteren » signifie hier. « Vandaag » veut dire aujourd’hui et « morgen » demain."
    }
  },

  imperfectum: {
    niveau: 2,
    rules: [
      {
        title: "Imperfectum régulier",
        text: "Au singulier : radical + -te si le radical finit par k, f, p, s, t ou ch, sinon + -de. Au pluriel : -ten ou -den.",
        examples: [
          ["werken → werkte / werkten", "travaillait / travaillaient"],
          ["spelen → speelde / speelden", "jouait / jouaient"]
        ]
      },
      {
        title: "Imperfectums irréguliers fréquents",
        text: "Ces formes se mémorisent par cœur.",
        examples: [
          ["zijn → was / waren", "était / étaient"],
          ["hebben → had / hadden", "avait / avaient"],
          ["gaan → ging / gingen", "allait / allaient"]
        ]
      },
      {
        title: "Imperfectum ou perfectum ?",
        text: "L’imperfectum décrit une habitude, un décor ou une situation passée. Le perfectum présente une action précise et terminée.",
        examples: [
          ["Vroeger woonde ik in Gent.", "Autrefois, j’habitais à Gand."],
          ["Gisteren ben ik naar Gent gegaan.", "Hier, je suis allé à Gand."]
        ]
      }
    ],
    extraExercise: {
      type: "vocabulary",
      prompt: "Que signifie « vroeger » ?",
      options: ["autrefois", "bientôt", "souvent", "maintenant"],
      answer: 0,
      note: "« Vroeger » signifie autrefois. Il sert souvent à parler d’une habitude passée."
    }
  },

  "temps-primitifs": {
    niveau: 2,
    rules: [
      {
        title: "Les trois formes",
        text: "Infinitif, imparfait (singulier / pluriel) et participe passé. Ces trois formes permettent de conjuguer les temps du passé.",
        schema: [
          { label: "1 · infinitif", text: "werken" },
          { label: "2 · imparfait", text: "werkte(n)" },
          { label: "3 · participe", text: "gewerkt" }
        ],
        examples: [["gaan – ging(en) – gegaan", "aller"]]
      },
      {
        title: "Verbes réguliers",
        text: "Le participe suit la règle ge- + radical + -t ou -d. L’imparfait suit la règle -te ou -de.",
        examples: [["spelen – speelde(n) – gespeeld", "jouer"]]
      },
      {
        title: "Verbes irréguliers",
        text: "Leur forme change souvent : il faut les apprendre par cœur.",
        examples: [
          ["kopen – kocht(en) – gekocht", "acheter"],
          ["zien – zag / zagen – gezien", "voir"]
        ]
      }
    ],
    extraExercise: {
      type: "vocabulary",
      prompt: "Que signifie « kopen » ?",
      options: ["acheter", "vendre", "donner", "porter"],
      answer: 0,
      note: "« Kopen » signifie acheter. Ses temps primitifs sont kopen – kocht(en) – gekocht."
    }
  },

  bijzinnen: {
    niveau: 3,
    rules: [
      {
        title: "Le verbe va à la fin",
        text: "Après omdat, dat ou als, le verbe conjugué de la subordonnée se place en dernière position.",
        examples: [
          ["Ik blijf thuis, omdat ik ziek ben.", "Je reste à la maison parce que je suis malade."],
          ["Ik denk dat hij morgen komt.", "Je pense qu’il vient demain."]
        ]
      },
      {
        title: "Quand la subordonnée commence la phrase",
        text: "La principale commence alors par le verbe conjugué, puis le sujet.",
        schema: [
          { label: "Subordonnée", text: "Als het regent," },
          { label: "Verbe · 2e place", text: "blijf", verb: true },
          { label: "Sujet", text: "ik" },
          { label: "Reste", text: "thuis" }
        ],
        examples: [
          ["Als het regent, blijf ik thuis.", "S’il pleut, je reste à la maison."],
          ["Omdat ik ziek ben, blijf ik thuis.", "Parce que je suis malade, je reste à la maison."]
        ]
      },
      {
        title: "Omdat, dat ou als ?",
        text: "« Omdat » = parce que (cause). « Dat » = que (constat, opinion). « Als » = si ou quand (condition, moment).",
        examples: [
          ["Ik kom niet, omdat ik ziek ben.", "Je ne viens pas parce que je suis malade."],
          ["Ik denk dat het goed is.", "Je pense que c’est bien."],
          ["Als ik tijd heb, kom ik.", "Si j’ai le temps, je viens."]
        ]
      }
    ],
    extraExercise: {
      type: "vocabulary",
      prompt: "Que signifie « de bijzin » ?",
      options: ["la subordonnée", "la question", "la négation", "la phrase principale"],
      answer: 0,
      note: "« De bijzin » est la subordonnée. « De hoofdzin » est la principale."
    }
  },

  "scheidbare-werkwoorden": {
    niveau: 3,
    rules: [
      {
        title: "Préfixe en fin de phrase",
        text: "Au présent et à l’imparfait, dans une principale, le préfixe se sépare du verbe et part en fin de phrase.",
        schema: [
          { label: "Sujet", text: "Ik" },
          { label: "Verbe · 2e place", text: "bel", verb: true },
          { label: "Complément", text: "je" },
          { label: "Préfixe · fin", text: "op", verb: true }
        ],
        examples: [
          ["Ik bel je op.", "Je te téléphone."],
          ["Ik neem mijn boek mee.", "J’emporte mon livre."]
        ]
      },
      {
        title: "Dans la subordonnée, le verbe rejoint le préfixe",
        text: "Le verbe conjugué va à la fin, collé à son préfixe.",
        examples: [
          ["…omdat ik je opbel.", "…parce que je te téléphone."],
          ["…omdat hij zijn boek meeneemt.", "…parce qu’il emporte son livre."]
        ]
      },
      {
        title: "Avec un modal",
        text: "Le verbe reste à l’infinitif, collé, en fin de phrase.",
        examples: [
          ["Ik moet mijn vriend opbellen.", "Je dois téléphoner à mon ami."],
          ["Wij willen vanavond uitgaan.", "Nous voulons sortir ce soir."]
        ]
      }
    ],
    extraExercise: {
      type: "vocabulary",
      prompt: "Que signifie « uitgaan » ?",
      options: ["sortir", "entrer", "partir en vacances", "rentrer à la maison"],
      answer: 0,
      note: "« Uitgaan » signifie sortir, par exemple le soir. Dans une principale : « Wij gaan uit »."
    }
  },

  modaux: {
    niveau: 3,
    rules: [
      {
        title: "Modal + infinitif",
        text: "Le modal est conjugué en 2e place. L’infinitif va à la fin de la phrase.",
        schema: [
          { label: "Sujet", text: "Ik" },
          { label: "Modal · 2e place", text: "kan", verb: true },
          { label: "Complément", text: "goed" },
          { label: "Infinitif · fin", text: "zwemmen", verb: true }
        ],
        examples: [
          ["Ik kan goed zwemmen.", "Je sais bien nager."],
          ["Wij moeten nu vertrekken.", "Nous devons partir maintenant."]
        ]
      },
      {
        title: "Le sens des modaux",
        text: "kunnen : pouvoir. moeten : devoir. mogen : avoir le droit. willen : vouloir. zullen : futur ou intention.",
        examples: [
          ["Ik kan komen.", "Je peux venir."],
          ["Je moet luisteren.", "Tu dois écouter."],
          ["Mag ik binnenkomen?", "Puis-je entrer ?"]
        ]
      },
      {
        title: "Question avec modal",
        text: "Le modal passe devant le sujet. L’infinitif reste à la fin.",
        examples: [
          ["Kan jij morgen komen?", "Peux-tu venir demain ?"],
          ["Wil je iets drinken?", "Veux-tu boire quelque chose ?"]
        ]
      }
    ],
    extraExercise: {
      type: "vocabulary",
      prompt: "Que signifie « moeten » ?",
      options: ["devoir", "pouvoir", "vouloir", "oser"],
      answer: 0,
      note: "« Moeten » signifie devoir. « Ik moet leren » = je dois étudier."
    }
  },

  examen: {
    niveau: 6,
    rules: [
      {
        title: "Dire l’heure",
        text: "« Half » + heure suivante = moins 30 minutes : half negen = 8 h 30. « Kwart over » = et quart. « Kwart voor » = moins le quart.",
        examples: [
          ["Het is half negen.", "Il est 8 h 30."],
          ["Het is kwart voor drie.", "Il est 2 h 45."]
        ]
      },
      {
        title: "Trouver l’information",
        text: "Lis d’abord la question, puis repère dans le texte : qui agit, quoi, où et quand.",
        examples: [
          ["De school zoekt vrijwilligers.", "L’école cherche des bénévoles."],
          ["Inschrijven vóór vrijdag.", "S’inscrire avant vendredi."]
        ]
      },
      {
        title: "Répondre à une demande",
        text: "Réponds directement, avec « ja » ou « nee » et une formule courte. Pour demander de répéter : « Kun je dat herhalen? ».",
        examples: [
          ["Wil je me helpen? — Ja, natuurlijk.", "Veux-tu m’aider ? — Oui, bien sûr."],
          ["Kun je dat herhalen?", "Peux-tu répéter ?"]
        ]
      }
    ],
    extraExercise: {
      type: "vocabulary",
      prompt: "Que signifie « zich inschrijven » ?",
      options: ["s’inscrire", "se désinscrire", "s’asseoir", "se présenter"],
      answer: 0,
      note: "« Zich inschrijven » signifie s’inscrire. On peut lire : « Je kunt je inschrijven »."
    }
  }
};
