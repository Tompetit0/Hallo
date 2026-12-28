"use strict";

// Compléments de cours : règles, vocabulaire et exercices supplémentaires par chapitre.
window.HALLO_GRAMMAR_EXTRA = {
  present: {
    rules: [
      {
        title: "Verbes irréguliers au présent",
        text: "Zijn, hebben et gaan changent de forme. À connaître par cœur.",
        examples: [
          ["zijn : ik ben · jij bent · hij is · wij zijn", "être : je suis · tu es · il est · nous sommes"],
          ["hebben : ik heb · jij hebt · hij heeft · wij hebben", "avoir : j’ai · tu as · il a · nous avons"],
          ["gaan : ik ga · jij gaat · hij gaat · wij gaan", "aller : je vais · tu vas · il va · nous allons"]
        ]
      },
      {
        title: "Radical en -d ou -t",
        text: "Si le radical finit par -d ou -t, on ne répète pas le -t des formes jij, hij, zij, het.",
        examples: [
          ["antwoorden : ik antwoord · jij antwoordt", "répondre : je réponds · tu réponds"],
          ["wachten : ik wacht · hij wacht", "attendre : j’attends · il attend"]
        ]
      }
    ],
    vocabulary: [
      ["wonen", "habiter"],
      ["studeren", "étudier"],
      ["elke dag", "chaque jour"]
    ],
    exercises: [
      {
        prompt: "Complète : « Wij ___ elke week in Gent. » (wonen)",
        options: ["wonen", "woont", "woon", "wonend"],
        answer: 0,
        note: "Avec « wij », le verbe prend -en : wij wonen."
      },
      {
        prompt: "Quelle phrase signifie « Tu es en retard » ?",
        options: ["Jij bent te laat.", "Jij is te laat.", "Jij zijn te laat.", "Jij ben te laat."],
        answer: 0,
        note: "Avec « jij », zijn devient bent."
      },
      {
        prompt: "Complète : « Ik ___ geen tijd. » (hebben)",
        options: ["heb", "hebt", "heeft", "hebben"],
        answer: 0,
        note: "Avec « ik », hebben devient heb."
      },
      {
        prompt: "Quelle phrase est correcte pour « Chaque jour, je vais à l’école. » ?",
        options: ["Elke dag ga ik naar school.", "Elke dag ik ga naar school.", "Elke dag gaat ik naar school.", "Elke dag ga naar school ik."],
        answer: 0,
        note: "Le verbe reste en 2e place (ga) et le sujet ik passe après lui."
      },
      {
        type: "audio",
        audio: "Waar werk jij?",
        prompt: "Quelle question entends-tu ?",
        options: ["Où travailles-tu ?", "Où habites-tu ?", "Quand pars-tu ?", "Que fais-tu ?"],
        answer: 0,
        note: "« Waar » demande un lieu, puis viennent le verbe et le sujet : waar werk jij ?"
      }
    ]
  },

  negation: {
    rules: [
      {
        title: "Nee, niet et geen",
        text: "« Nee » est la réponse « non ». « Niet » et « geen » sont des négations à l’intérieur d’une phrase.",
        examples: [
          ["Ben je moe? — Nee.", "Tu es fatigué ? — Non."],
          ["Ik ben niet moe.", "Je ne suis pas fatigué."]
        ]
      },
      {
        title: "Autres négations : nooit, niets, niemand",
        text: "« Nooit » = jamais, « niets » = rien, « niemand » = personne. Ces mots remplacent la négation « niet » ou « geen ».",
        examples: [
          ["Ik werk nooit op zondag.", "Je ne travaille jamais le dimanche."],
          ["Ik heb niets gezien.", "Je n’ai rien vu."],
          ["Ik zie niemand.", "Je ne vois personne."]
        ]
      }
    ],
    vocabulary: [
      ["nooit", "jamais"],
      ["niemand", "personne"],
      ["niets", "rien"]
    ],
    exercises: [
      {
        prompt: "Complète : « Hij heeft ___ auto. » (Il n’a pas de voiture.)",
        options: ["geen", "niet", "nee", "niets"],
        answer: 0,
        note: "« Auto » est un nom indéfini : on utilise « geen »."
      },
      {
        prompt: "Complète : « Ik ___ morgen naar school. » (Je ne vais pas à l’école demain.)",
        options: ["ga niet", "ga geen", "ga nee", "ga niets"],
        answer: 0,
        note: "« Niet » se place après le verbe conjugué : ik ga niet."
      },
      {
        prompt: "Quelle réponse signifie « non » à « Ben je moe? » ?",
        options: ["Nee", "Niet", "Geen", "Niemand"],
        answer: 0,
        note: "« Nee » est la réponse « non ». « Niet » sert à nier dans une phrase."
      },
      {
        prompt: "Que signifie « Ik zie niemand » ?",
        options: ["Je ne vois personne.", "Je vois tout le monde.", "Je ne vois rien.", "Je vois quelqu’un."],
        answer: 0,
        note: "« Niemand » = personne."
      },
      {
        type: "audio",
        audio: "Het is niet warm.",
        prompt: "Quelle phrase entends-tu ?",
        options: ["Il ne fait pas chaud.", "Il fait très chaud.", "Il ne fait pas froid.", "Il fait froid."],
        answer: 0,
        note: "« Niet » sert à nier l’adjectif « warm » : het is niet warm."
      }
    ]
  },

  participes: {
    rules: [
      {
        title: "Verbes en -eren",
        text: "Les verbes en -eren prennent ge- et se terminent par -d.",
        examples: [
          ["studeren → gestudeerd", "étudier → étudié"],
          ["telefoneren → getelefoneerd", "téléphoner → téléphoné"]
        ]
      },
      {
        title: "Participes en -en",
        text: "Beaucoup de verbes irréguliers ont un participe en -en. Ce sont souvent des verbes très fréquents.",
        examples: [
          ["eten → gegeten", "manger → mangé"],
          ["lopen → gelopen", "marcher → marché"],
          ["zien → gezien", "voir → vu"]
        ]
      }
    ],
    vocabulary: [
      ["lezen", "lire"],
      ["eten", "manger"],
      ["zien", "voir"]
    ],
    exercises: [
      {
        prompt: "Quel est le participe de « spelen » ?",
        options: ["gespeeld", "gespeelt", "gespeelde", "speeld"],
        answer: 0,
        note: "Le radical speel finit par une voyelle + l : on ajoute -d."
      },
      {
        prompt: "Quel est le participe de « werken » ?",
        options: ["gewerkt", "gewerkd", "gewerkte", "werkt"],
        answer: 0,
        note: "Le radical werk finit par k : on ajoute -t."
      },
      {
        prompt: "Quel est le participe de « bezoeken » ?",
        options: ["bezocht", "gebezocht", "bezoekt", "bezoeken"],
        answer: 0,
        note: "Avec le préfixe be-, il n’y a pas de ge-."
      },
      {
        prompt: "Quel est le participe de « schrijven » ?",
        options: ["geschreven", "geschrijft", "geschrijven", "schreven"],
        answer: 0,
        note: "« Schrijven » est irrégulier : geschreven."
      },
      {
        prompt: "Quel est le participe de « studeren » ?",
        options: ["gestudeerd", "gestudeert", "studeerd", "gestudeerde"],
        answer: 0,
        note: "Les verbes en -eren prennent ge- et -d."
      }
    ]
  },

  perfectum: {
    rules: [
      {
        title: "Modal au perfectum",
        text: "Avec un modal, le perfectum n’utilise pas de participe : le modal reste à l’infinitif, précédé de heb ou heeft.",
        examples: [
          ["Ik heb moeten werken.", "J’ai dû travailler."],
          ["Hij heeft niet kunnen komen.", "Il n’a pas pu venir."]
        ]
      },
      {
        title: "Verbes séparables au perfectum",
        text: "Le préfixe reste collé devant le participe passé.",
        examples: [
          ["Ik heb je opgebeld.", "Je t’ai téléphoné."],
          ["Hij heeft zijn boek meegenomen.", "Il a emporté son livre."]
        ]
      }
    ],
    vocabulary: [
      ["komen", "venir"],
      ["blijven", "rester"],
      ["worden", "devenir"]
    ],
    exercises: [
      {
        prompt: "Complète : « Gisteren ___ ik naar de bakker gegaan. »",
        options: ["heb", "ben", "is", "zijn"],
        answer: 1,
        note: "Avec « ik », gaan prend l’auxiliaire zijn : ik ben gegaan."
      },
      {
        prompt: "Complète : « Wij ___ een film gezien. »",
        options: ["hebben", "zijn", "zien", "hebt"],
        answer: 0,
        note: "« Zien » prend hebben : wij hebben gezien."
      },
      {
        prompt: "Quel perfectum signifie « Je suis resté à la maison » ?",
        options: ["Ik ben thuis gebleven.", "Ik heb thuis gebleven.", "Ik ben thuis blijven.", "Ik heb thuis blijf."],
        answer: 0,
        note: "« Blijven » prend zijn : ik ben gebleven."
      },
      {
        prompt: "Quelle phrase signifie « J’ai dû travailler » ?",
        options: ["Ik heb moeten werken.", "Ik ben moeten werken.", "Ik heb gemoeten werken.", "Ik heb moest werken."],
        answer: 0,
        note: "Avec un modal, on utilise l’infinitif du modal : heb moeten."
      },
      {
        type: "audio",
        audio: "Ik heb je opgebeld.",
        prompt: "Que signifie la phrase entendue ?",
        options: ["Je t’ai téléphoné.", "Je t’ai appelé demain.", "Je vais te téléphoner.", "Je t’ai vu."],
        answer: 0,
        note: "« Opbellen » est séparable : au perfectum, on obtient opgebeld."
      }
    ]
  },

  imperfectum: {
    rules: [
      {
        title: "Imparfait des modaux",
        text: "Les modaux ont un imparfait irrégulier : kon / konden, moest / moesten, mocht / mochten, wilde / wilden.",
        examples: [
          ["Ik kon niet komen.", "Je ne pouvais pas venir."],
          ["Wij moesten werken.", "Nous devions travailler."]
        ]
      },
      {
        title: "Verbes séparables à l’imparfait",
        text: "Comme au présent, le préfixe part en fin de phrase dans une principale.",
        examples: [["Ik belde je gisteren op.", "Hier, je t’ai téléphoné."]]
      }
    ],
    vocabulary: [
      ["toen", "alors / à ce moment-là"],
      ["altijd", "toujours"],
      ["vaak", "souvent"]
    ],
    exercises: [
      {
        prompt: "Complète à l’imparfait : « Vroeger ___ wij in Brussel. » (wonen)",
        options: ["woonden", "woonde", "wonen", "woont"],
        answer: 0,
        note: "Au pluriel, l’imparfait prend -den : wij woonden."
      },
      {
        prompt: "Quel est l’imparfait de « zijn » avec « ik » ?",
        options: ["was", "ben", "waren", "zijn"],
        answer: 0,
        note: "Zijn a un imparfait irrégulier : ik was, wij waren."
      },
      {
        prompt: "Complète : « Gisteren ___ ik niet komen. » (kunnen)",
        options: ["kon", "kan", "konden", "kunnen"],
        answer: 0,
        note: "Avec « ik » à l’imparfait, kunnen devient kon."
      },
      {
        prompt: "Que signifie « Ik speelde voetbal » ?",
        options: ["Je jouais au football.", "Je joue au football.", "J’ai joué au football.", "Je jouerai au football."],
        answer: 0,
        note: "L’imparfait décrit une activité habituelle ou passée : speelde = je jouais."
      },
      {
        type: "audio",
        audio: "Wij moesten werken.",
        prompt: "Quelle phrase entends-tu ?",
        options: ["Nous devions travailler.", "Nous devons travailler.", "Nous avons travaillé.", "Nous travaillerons."],
        answer: 0,
        note: "« Moesten » est l’imparfait de moeten : nous devions."
      }
    ]
  },

  "temps-primitifs": {
    rules: [
      {
        title: "Temps primitifs des modaux",
        text: "Les modaux ont des TP irréguliers. À mémoriser ensemble.",
        examples: [
          ["kunnen – kon(den) – gekund", "pouvoir"],
          ["willen – wilde(n) – gewild", "vouloir"]
        ]
      },
      {
        title: "Temps primitifs des verbes séparables",
        text: "À l’imparfait, le préfixe se sépare. Au participe, il reste collé.",
        examples: [["opbellen – belde … op – opgebeld", "téléphoner"]]
      }
    ],
    vocabulary: [
      ["lezen", "lire"],
      ["eten", "manger"],
      ["drinken", "boire"]
    ],
    exercises: [
      {
        prompt: "Quel est le participe de « kopen » ?",
        options: ["gekocht", "gekopen", "gekoopt", "kocht"],
        answer: 0,
        note: "Kopen est irrégulier : kocht(en) – gekocht."
      },
      {
        prompt: "Quel est l’imparfait de « zien » au pluriel ?",
        options: ["zagen", "zien", "zagden", "zagt"],
        answer: 0,
        note: "Zien : zag / zagen – gezien."
      },
      {
        prompt: "Complète les TP de « lopen » : lopen – liep(en) – ___",
        options: ["gelopen", "gelopt", "geloopt", "gelopte"],
        answer: 0,
        note: "Le participe de lopen est gelopen."
      },
      {
        prompt: "Quel est l’infinitif de « gegeten » ?",
        options: ["eten", "geten", "eetden", "etten"],
        answer: 0,
        note: "Gegeten vient de eten (manger)."
      },
      {
        prompt: "Quel verbe a les TP : lezen – las / lazen – gelezen ?",
        options: ["lezen", "lopen", "eten", "zien"],
        answer: 0,
        note: "Lezen signifie lire. Son imparfait est las / lazen."
      }
    ]
  },

  bijzinnen: {
    rules: [
      {
        title: "Want : pas de verbe à la fin",
        text: "« Want » = car. C’est une coordination : la phrase reste principale et le verbe garde sa place en 2e position.",
        examples: [["Ik blijf thuis, want ik ben ziek.", "Je reste à la maison, car je suis malade."]]
      },
      {
        title: "Modal dans une subordonnée",
        text: "Dans une subordonnée, le modal va à la fin, après l’infinitif.",
        examples: [["…omdat ik morgen moet werken.", "…parce que je dois travailler demain."]]
      }
    ],
    vocabulary: [
      ["omdat", "parce que"],
      ["als", "si / quand"],
      ["want", "car"]
    ],
    exercises: [
      {
        prompt: "Complète : « Ik blijf thuis, omdat ik ziek ___. » (zijn)",
        options: ["ben", "is", "bent", "zijn"],
        answer: 0,
        note: "Dans la subordonnée, le verbe conjugué va à la fin : ik ben."
      },
      {
        prompt: "Quelle phrase signifie « Je reste parce qu’il pleut » ?",
        options: ["Ik blijf, omdat het regent.", "Ik blijf, omdat regent het.", "Ik blijf, omdat het regent is.", "Ik blijf, omdat het is regen."],
        answer: 0,
        note: "Le verbe regent est à la fin de la subordonnée."
      },
      {
        prompt: "Que signifie « want » dans « Ik blijf thuis, want ik ben ziek. » ?",
        options: ["car", "si", "quand", "que"],
        answer: 0,
        note: "« Want » signifie car."
      },
      {
        prompt: "Choisis la bonne conjonction : « ___ het regent, blijf ik thuis. »",
        options: ["Als", "Dat", "Omdat", "Want"],
        answer: 0,
        note: "« Als » exprime la condition : si il pleut."
      },
      {
        type: "audio",
        audio: "Ik denk dat het goed is.",
        prompt: "Que signifie la phrase entendue ?",
        options: ["Je pense que c’est bien.", "Je pense parce que c’est bien.", "Je dis si c’est bien.", "Je sais que c’est mal."],
        answer: 0,
        note: "« Dat » introduit une opinion : je pense que."
      }
    ]
  },

  "scheidbare-werkwoorden": {
    rules: [
      {
        title: "Préfixes séparables fréquents",
        text: "Les préfixes op, aan, uit, mee, terug, af et in se séparent au présent et à l’imparfait.",
        examples: [
          ["aankomen", "arriver"],
          ["terugkomen", "revenir"],
          ["Ik was de afwas af.", "Je fais la vaisselle."]
        ]
      },
      {
        title: "Verbes non séparables",
        text: "Les verbes avec be-, ver-, ge- ou ont- ne se séparent jamais.",
        examples: [
          ["Ik bezoek mijn oma.", "Je rends visite à ma grand-mère."],
          ["Ik vergeet mijn boek.", "J’oublie mon livre."]
        ]
      }
    ],
    vocabulary: [
      ["aankomen", "arriver"],
      ["afwassen", "faire la vaisselle"],
      ["meenemen", "emporter"]
    ],
    exercises: [
      {
        prompt: "Complète : « Ik ___ mijn oma ___. » (opbellen, présent)",
        options: ["bel … op", "belde … op", "bel … —", "opbel … —"],
        answer: 0,
        note: "Au présent, le préfixe part en fin de phrase : ik bel mijn oma op."
      },
      {
        prompt: "Quelle phrase est correcte dans une subordonnée : « …parce que je téléphone à mon ami » ?",
        options: ["…omdat ik mijn vriend opbel.", "…omdat ik mijn vriend bel op.", "…omdat ik op mijn vriend bel.", "…omdat ik mijn vriend op bel."],
        answer: 0,
        note: "Dans la subordonnée, le verbe conjugué rejoint son préfixe à la fin."
      },
      {
        prompt: "Que signifie « aankomen » ?",
        options: ["arriver", "partir", "appeler", "entrer"],
        answer: 0,
        note: "« Aankomen » signifie arriver. Le contraire est « vertrekken » : partir."
      },
      {
        prompt: "Que signifie « Ik was de afwas af » ?",
        options: ["Je fais la vaisselle.", "Je fais les courses.", "Je range la chambre.", "Je prends un bain."],
        answer: 0,
        note: "« De afwas » est la vaisselle. Le préfixe af part en fin de phrase."
      },
      {
        type: "audio",
        audio: "Wij gaan vanavond uit.",
        prompt: "Quelle phrase entends-tu ?",
        options: ["Nous sortons ce soir.", "Nous partons demain.", "Nous rentrons ce soir.", "Nous mangeons ce soir."],
        answer: 0,
        note: "« Uitgaan » = sortir. Le préfixe uit part en fin de phrase."
      }
    ]
  },

  modaux: {
    rules: [
      {
        title: "Mogen et hoeven",
        text: "« Niet mogen » = ne pas avoir le droit. « Niet hoeven » = ne pas avoir besoin (pas besoin de).",
        examples: [
          ["Je mag niet roken.", "Tu n’as pas le droit de fumer."],
          ["Je hoeft niet te komen.", "Tu n’as pas besoin de venir."]
        ]
      },
      {
        title: "Zullen : le futur",
        text: "« Zullen » exprime le futur ou une promesse. Le verbe suivant reste à l’infinitif.",
        examples: [
          ["Morgen zal ik je helpen.", "Demain, je t’aiderai."],
          ["Hij zal laat komen.", "Il viendra tard."]
        ]
      }
    ],
    vocabulary: [
      ["kunnen", "pouvoir"],
      ["mogen", "avoir le droit"],
      ["hoeven", "avoir besoin de"]
    ],
    exercises: [
      {
        prompt: "Complète : « Ik ___ morgen niet komen. » (moeten)",
        options: ["moet", "moeten", "moest", "mag"],
        answer: 0,
        note: "Avec « ik », moeten devient moet. Ici, le sens est « je dois ne pas venir »."
      },
      {
        prompt: "Quel modal exprime la permission ?",
        options: ["mogen", "kunnen", "willen", "zullen"],
        answer: 0,
        note: "« Mogen » = avoir le droit. « Mag ik…? » = puis-je…?"
      },
      {
        prompt: "Que veut dire « Je hoeft niet te komen » ?",
        options: ["Tu n’as pas besoin de venir.", "Tu n’as pas le droit de venir.", "Tu ne peux pas venir.", "Tu ne veux pas venir."],
        answer: 0,
        note: "« Hoeven niet » = ne pas avoir besoin de."
      },
      {
        prompt: "Complète au futur : « Morgen ___ ik je helpen. »",
        options: ["zal", "moet", "mag", "kan"],
        answer: 0,
        note: "« Zal » est la forme de zullen avec « ik ». Il sert à exprimer le futur."
      },
      {
        type: "audio",
        audio: "Mag ik binnenkomen?",
        prompt: "Que demande la personne ?",
        options: ["Puis-je entrer ?", "Dois-je entrer ?", "Veux-tu entrer ?", "Peux-tu entrer ?"],
        answer: 0,
        note: "« Mag ik…? » demande la permission."
      }
    ]
  },

  examen: {
    rules: [
      {
        title: "Jours et mois",
        text: "En néerlandais, les jours de la semaine et les mois prennent une minuscule.",
        examples: [["Ik kom op maandag.", "Je viens lundi."]]
      },
      {
        title: "Mots utiles dans une annonce",
        text: "« Gratis » = gratuit. « Verplicht » = obligatoire. « Open » = ouvert. « Gesloten » = fermé.",
        examples: [["Toegang gratis.", "Entrée gratuite."]]
      },
      {
        title: "Prix et quantités",
        text: "Pour un prix, on utilise « kosten » : Het kost tien euro.",
        examples: [["Het kost tien euro.", "Cela coûte dix euros."]]
      }
    ],
    vocabulary: [
      ["gratis", "gratuit"],
      ["verplicht", "obligatoire"],
      ["gesloten", "fermé"]
    ],
    exercises: [
      {
        prompt: "Quelle heure est-il : 8 h 15 ?",
        options: ["Het is kwart over acht.", "Het is kwart voor acht.", "Het is half acht.", "Het is acht kwart."],
        answer: 0,
        note: "« Kwart over » = et quart : 8 h 15."
      },
      {
        prompt: "Quel jour correspond à « donderdag » ?",
        options: ["jeudi", "mardi", "vendredi", "dimanche"],
        answer: 0,
        note: "Donderdag = jeudi. Maandag = lundi, dinsdag = mardi."
      },
      {
        prompt: "Dans une annonce, « gratis » veut dire :",
        options: ["gratuit", "obligatoire", "fermé", "ouvert"],
        answer: 0,
        note: "« Gratis » est un mot très fréquent dans les annonces."
      },
      {
        prompt: "Dans une annonce, « verplicht » signifie :",
        options: ["obligatoire", "facultatif", "gratuit", "ouvert"],
        answer: 0,
        note: "« Verplicht » = obligatoire. Le contraire est « vrijblijvend »."
      },
      {
        type: "audio",
        audio: "Het kost tien euro.",
        prompt: "Qu’entends-tu ?",
        options: ["Cela coûte dix euros.", "Cela coûte dix heures.", "Cela coûte un euro.", "Cela coûte douze euros."],
        answer: 0,
        note: "« Kosten » signifie coûter. « Tien » = dix."
      }
    ]
  }
};
