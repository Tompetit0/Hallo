"use strict";

// Programme de révision conçu pour des élèves de 4e secondaire en Belgique.
window.HALLO_COURSE = {
  lessons: [
    {
      id: "present",
      number: 1,
      level: "4e",
      category: "grammaire",
      title: "Présent & inversion",
      description: "Conjugue au présent et construis des phrases et des questions correctes.",
      rule: "Dans une phrase affirmative, le verbe conjugué occupe la 2e place. Après « vandaag » ou dans une question, le sujet et le verbe s’inversent : « Vandaag werk ik. » / « Werk jij? »",
      icon: "book",
      color: "yellow",
      minutes: 10,
      vocabulary: [
        ["ik werk", "je travaille"],
        ["jij werkt", "tu travailles"],
        ["hij werkt", "il travaille"],
        ["wij werken", "nous travaillons"],
        ["Werk jij?", "Travailles-tu ?"],
        ["Vandaag werk ik.", "Aujourd’hui, je travaille."]
      ],
      exercises: [
        {
          prompt: "Complète : « Jij ___ elke dag hard. » (travailler : werken)",
          options: ["werkt", "werk", "werken", "werkte"],
          answer: 0,
          note: "Avec « jij » devant le verbe, on ajoute généralement -t au radical : jij werkt."
        },
        {
          prompt: "Quelle phrase est correcte pour « Il travaille chaque jour » ?",
          options: ["Hij werkt elke dag.", "Hij werk elke dag.", "Hij werken elke dag.", "Hij werkt jij elke dag."],
          answer: 0,
          note: "À la 3e personne du singulier, le verbe prend également -t : hij werkt."
        },
        {
          prompt: "Quelle phrase respecte l’inversion après « Vandaag » ?",
          options: ["Vandaag werk ik.", "Vandaag ik werk.", "Vandaag ik werkt.", "Vandaag werken ik."],
          answer: 0,
          note: "« Vandaag » occupe la première place. Le verbe reste en deuxième position, avant le sujet : Vandaag werk ik."
        },
        {
          type: "audio",
          audio: "Werk jij vandaag?",
          prompt: "Quelle question entends-tu ?",
          options: ["Travailles-tu aujourd’hui ?", "Où travailles-tu ?", "Travaille-t-il demain ?", "Pourquoi travailles-tu ?"],
          answer: 0,
          note: "Dans la question « Werk jij? », le -t disparaît après l’inversion avec « jij »."
        }
      ]
    },
    {
      id: "negation",
      number: 2,
      level: "4e",
      category: "grammaire",
      title: "La négation : niet & geen",
      description: "Choisis la bonne négation et place-la correctement dans la phrase.",
      rule: "« Geen » sert à nier un nom indéfini sans article ou avec « een » : « Ik heb geen tijd. » « Niet » sert à nier un verbe, un adjectif ou un nom défini : « Ik werk niet. » / « Ik heb het boek niet. »",
      icon: "close",
      color: "peach",
      minutes: 10,
      vocabulary: [
        ["Ik werk niet.", "Je ne travaille pas."],
        ["Ik heb geen tijd.", "Je n’ai pas de temps."],
        ["Ik heb geen fiets.", "Je n’ai pas de vélo."],
        ["Ik heb de fiets niet.", "Je n’ai pas le vélo."],
        ["Het is niet koud.", "Il ne fait pas froid."],
        ["Ik ga niet naar school.", "Je ne vais pas à l’école."]
      ],
      exercises: [
        {
          prompt: "Complète : « Ik heb ___ tijd. » (Je n’ai pas de temps.)",
          options: ["geen", "niet", "nee", "niets"],
          answer: 0,
          note: "« Tijd » est ici un nom indéfini, sans article : on utilise « geen »."
        },
        {
          prompt: "Quelle phrase signifie « Je n’ai pas le livre » ?",
          options: ["Ik heb het boek niet.", "Ik heb geen het boek.", "Ik niet heb het boek.", "Ik heb het boek geen."],
          answer: 0,
          note: "Avec le nom défini « het boek », on utilise « niet » : ik heb het boek niet."
        },
        {
          prompt: "Complète : « Wij ___ vandaag. » (Nous ne travaillons pas aujourd’hui.)",
          options: ["werken niet", "werken geen", "niet werken", "geen werken"],
          answer: 0,
          note: "Pour nier l’action « werken », on utilise « niet » après le verbe conjugué : wij werken niet."
        },
        {
          type: "audio",
          audio: "Ik ga vandaag niet naar school",
          prompt: "Que signifie cette phrase ?",
          options: ["Je ne vais pas à l’école aujourd’hui.", "Je n’ai pas d’école.", "Je vais à l’école demain.", "Je ne suis pas à l’école en ce moment."],
          answer: 0,
          note: "« Niet » sert à nier ici le déplacement à l’école. « Vandaag » signifie « aujourd’hui »."
        }
      ]
    },
    {
      id: "participes",
      number: 3,
      level: "4e",
      category: "grammaire",
      title: "Les participes passés",
      description: "Forme les participes réguliers et retiens les irréguliers les plus utiles.",
      rule: "Pour de nombreux verbes réguliers : ge- + radical + -t ou -d : « werken → gewerkt », « spelen → gespeeld ». Les irréguliers s’apprennent par cœur : « gaan → gegaan », « schrijven → geschreven ».",
      icon: "sparkle",
      color: "yellow",
      minutes: 12,
      vocabulary: [
        ["werken → gewerkt", "travailler → travaillé"],
        ["maken → gemaakt", "faire → fait"],
        ["spelen → gespeeld", "jouer → joué"],
        ["gaan → gegaan", "aller → allé"],
        ["kopen → gekocht", "acheter → acheté"],
        ["schrijven → geschreven", "écrire → écrit"]
      ],
      exercises: [
        {
          prompt: "Quel est le participe passé de « werken » ?",
          options: ["gewerkt", "gewerken", "werkte", "gewerktte"],
          answer: 0,
          note: "On obtient « gewerkt » avec ge- + le radical « werk » + -t."
        },
        {
          prompt: "Quel est le participe passé irrégulier de « gaan » ?",
          options: ["gegaan", "gegaand", "ging", "gegaanen"],
          answer: 0,
          note: "« Gaan → ging(en) → gegaan » fait partie des temps primitifs à mémoriser."
        },
        {
          prompt: "Complète : « Ik heb een fout ___. » (faire : maken)",
          options: ["gemaakt", "gemaken", "maakte", "gemaakte"],
          answer: 0,
          note: "« Maken » a pour participe passé « gemaakt » : ik heb gemaakt."
        },
        {
          type: "audio",
          audio: "Ik heb een brief geschreven",
          prompt: "Quelle action est terminée ?",
          options: ["J’ai écrit une lettre.", "J’ai lu une lettre.", "J’ai envoyé un message.", "J’ai reçu une lettre."],
          answer: 0,
          note: "« Geschreven » est le participe passé irrégulier de « schrijven » (écrire)."
        }
      ]
    },
    {
      id: "perfectum",
      number: 4,
      level: "4e",
      category: "grammaire",
      title: "Le passé : perfectum",
      description: "Raconte une action terminée avec hebben ou zijn et le participe passé.",
      rule: "Le perfectum associe un auxiliaire conjugué et un participe passé placé en fin de groupe : « Ik heb gewerkt. » Avec « gaan », on utilise « zijn » : « Hij is gegaan. »",
      icon: "refresh",
      color: "peach",
      minutes: 12,
      vocabulary: [
        ["ik heb gewerkt", "j’ai travaillé"],
        ["jij hebt gespeeld", "tu as joué"],
        ["hij is gegaan", "il est allé"],
        ["wij zijn gefietst", "nous sommes allés à vélo"],
        ["gisteren", "hier"],
        ["het voltooid deelwoord", "le participe passé"]
      ],
      exercises: [
        {
          prompt: "Complète au perfectum : « Ik ___ gisteren gewerkt. »",
          options: ["heb", "ben", "had", "was"],
          answer: 0,
          note: "Le verbe « werken » forme son perfectum avec « hebben » : ik heb gewerkt."
        },
        {
          prompt: "Complète : « Hij ___ naar huis gegaan. »",
          options: ["is", "heeft", "heb", "zijn"],
          answer: 0,
          note: "« Gaan » utilise l’auxiliaire « zijn » au perfectum. Avec « hij » : hij is gegaan."
        },
        {
          prompt: "Quelle phrase est au perfectum ?",
          options: ["Ik heb gespeeld.", "Ik speelde.", "Ik speel.", "Ik zal spelen."],
          answer: 0,
          note: "« Heb gespeeld » combine l’auxiliaire « hebben » et le participe passé « gespeeld »."
        },
        {
          type: "audio",
          audio: "Wij zijn naar school gefietst",
          prompt: "Que signifie cette phrase ?",
          options: ["Nous sommes allés à l’école à vélo.", "Nous allons à l’école à vélo.", "Nous avons appris à faire du vélo.", "Nous sommes arrivés en retard à l’école."],
          answer: 0,
          note: "Avec une destination (« naar school »), « fietsen » s’emploie ici avec « zijn » : wij zijn gefietst."
        }
      ]
    },
    {
      id: "imperfectum",
      number: 5,
      level: "4e",
      category: "grammaire",
      title: "Le passé : imperfectum",
      description: "Décris une habitude ou une situation passée et utilise les formes irrégulières.",
      rule: "L’imperfectum sert souvent à décrire une situation ou une habitude passée. Verbe régulier : « ik werkte » / « wij werkten ». Formes fréquentes à connaître : « was », « had », « ging ».",
      icon: "clock",
      color: "mint",
      minutes: 12,
      vocabulary: [
        ["ik werkte", "je travaillais"],
        ["wij werkten", "nous travaillions"],
        ["ik was", "j’étais"],
        ["ik had", "j’avais"],
        ["hij ging", "il allait"],
        ["vroeger", "autrefois"]
      ],
      exercises: [
        {
          prompt: "Complète à l’imperfectum : « Ik ___ gisteren ziek. » (être)",
          options: ["was", "ben", "had", "ging"],
          answer: 0,
          note: "L’imperfectum de « zijn » est « was » au singulier : ik was."
        },
        {
          prompt: "Quelle forme convient avec « wij » à l’imperfectum de « werken » ?",
          options: ["werkten", "werkte", "werken", "gewerkt"],
          answer: 0,
          note: "Au pluriel, la forme régulière prend -ten : wij werkten."
        },
        {
          prompt: "Quelle phrase décrit une habitude passée avec l’imperfectum ?",
          options: ["Vroeger speelde ik elke dag voetbal.", "Vroeger heb ik elke dag voetbal gespeeld gisteren.", "Ik zal vroeger voetballen.", "Ik spelen vroeger voetbal."],
          answer: 0,
          note: "« Vroeger speelde ik… » présente une habitude répétée dans le passé."
        },
        {
          type: "audio",
          audio: "Toen ik jong was, woonde ik in Gent",
          prompt: "Que raconte la personne ?",
          options: ["Quand elle était jeune, elle habitait à Gand.", "Quand elle était jeune, elle visitait Gand.", "Elle habite actuellement à Gand.", "Elle déménage bientôt à Gand."],
          answer: 0,
          note: "« Was » et « woonde » décrivent ici deux situations dans le passé."
        }
      ]
    },
    {
      id: "temps-primitifs",
      number: 6,
      level: "4e",
      category: "grammaire",
      title: "TP · Les temps primitifs",
      description: "Retrouve les trois formes de base indispensables pour conjuguer chaque verbe.",
      rule: "Les TP sont les trois formes à connaître : présent/infinitif → imperfectum → participe passé. Exemple : « werken – werkte(n) – gewerkt » et « gaan – ging(en) – gegaan ».",
      icon: "book",
      color: "mint",
      minutes: 14,
      vocabulary: [
        ["werken – werkte(n) – gewerkt", "travailler"],
        ["spelen – speelde(n) – gespeeld", "jouer"],
        ["gaan – ging(en) – gegaan", "aller"],
        ["zijn – was/waren – geweest", "être"],
        ["hebben – had(den) – gehad", "avoir"],
        ["kopen – kocht(en) – gekocht", "acheter"]
      ],
      exercises: [
        {
          prompt: "Quelle série de TP correspond à « gaan » ?",
          options: ["gaan – ging(en) – gegaan", "gaan – gaande – gegaan", "gaan – ging(en) – gegangen", "gaan – was – geweest"],
          answer: 0,
          note: "Les trois temps primitifs de « gaan » sont : gaan – ging(en) – gegaan."
        },
        {
          prompt: "Dans « werken – werkte(n) – gewerkt », quelle forme est l’imperfectum ?",
          options: ["werkte(n)", "werken", "gewerkt", "werkend"],
          answer: 0,
          note: "La deuxième forme des TP correspond à l’imperfectum, ici « werkte(n) »."
        },
        {
          prompt: "Complète les TP de « kopen » : kopen – kocht(en) – ___",
          options: ["gekocht", "gekopen", "kocht", "gekochtet"],
          answer: 0,
          note: "Le participe passé irrégulier de « kopen » est « gekocht »."
        },
        {
          type: "audio",
          audio: "beginnen, begon, begonnen",
          prompt: "Quel est le participe passé donné dans cette série ?",
          options: ["begonnen", "beginnen", "begon", "gebeginnen"],
          answer: 0,
          note: "Dans une série de TP, le participe passé est la troisième forme : beginnen – begon – begonnen."
        }
      ]
    },
    {
      id: "bijzinnen",
      number: 7,
      level: "4e",
      category: "grammaire",
      title: "Phrases & subordonnées",
      description: "Place correctement les verbes avec omdat, dat et als.",
      rule: "Dans une subordonnée introduite par « omdat », « dat » ou « als », le verbe conjugué se place en fin de proposition : « …omdat ik ziek ben. »",
      icon: "message",
      color: "blue",
      minutes: 14,
      vocabulary: [
        ["omdat", "parce que"],
        ["dat", "que"],
        ["als", "si / quand"],
        ["de hoofdzin", "la proposition principale"],
        ["de bijzin", "la proposition subordonnée"],
        ["Ik blijf thuis, omdat ik ziek ben.", "Je reste à la maison parce que je suis malade."]
      ],
      exercises: [
        {
          prompt: "Choisis la bonne subordonnée : « Ik blijf thuis, omdat… »",
          options: ["ik ziek ben.", "ik ben ziek.", "ben ik ziek.", "ik ziek zijn."],
          answer: 0,
          note: "Après « omdat », le verbe conjugué va à la fin : omdat ik ziek ben."
        },
        {
          prompt: "Complète : « Ik denk ___ hij vandaag komt. »",
          options: ["dat", "omdat", "als", "wat"],
          answer: 0,
          note: "« Ik denk dat… » signifie « Je pense que… ». Dans la subordonnée : hij vandaag komt."
        },
        {
          prompt: "Quelle phrase est correcte lorsque la subordonnée commence la phrase ?",
          options: ["Als het regent, blijf ik thuis.", "Als het regent, ik blijf thuis.", "Als het regent, ik thuis blijf.", "Als het regent, blijven ik thuis."],
          answer: 0,
          note: "La subordonnée occupe la première place. Dans la principale, le verbe reste avant le sujet : blijf ik."
        },
        {
          type: "audio",
          audio: "Ik blijf thuis omdat het regent",
          prompt: "Pourquoi la personne reste-t-elle à la maison ?",
          options: ["Parce qu’il pleut.", "Parce qu’elle est malade.", "Parce qu’elle travaille.", "Parce qu’il est tard."],
          answer: 0,
          note: "« Omdat » introduit la cause et « het regent » signifie « il pleut »."
        }
      ]
    },
    {
      id: "scheidbare-werkwoorden",
      number: 8,
      level: "4e",
      category: "competences",
      title: "Verbes séparables & expression",
      description: "Utilise opbellen, meenemen et uitgaan dans des phrases naturelles.",
      rule: "Dans une principale, la particule est séparée du verbe : « opbellen » devient « Ik bel je op. » Dans une subordonnée, verbe et particule se rejoignent : « …omdat ik je opbel. »",
      icon: "coffee",
      color: "lilac",
      minutes: 12,
      vocabulary: [
        ["opbellen", "téléphoner"],
        ["meenemen", "emporter"],
        ["uitgaan", "sortir"],
        ["aantrekken", "mettre (un vêtement)"],
        ["Ik bel je op.", "Je te téléphone."],
        ["Wij gaan vanavond uit.", "Nous sortons ce soir."]
      ],
      exercises: [
        {
          prompt: "Transforme « opbellen » dans la phrase : « Ik ___ mijn vriend ___. »",
          options: ["bel … op", "opbel … —", "belde … op", "heb … opbellen"],
          answer: 0,
          note: "Au présent, dans une principale, la particule « op » est séparée : ik bel mijn vriend op."
        },
        {
          prompt: "Quelle phrase signifie « Tu emportes tes livres » ?",
          options: ["Jij neemt je boeken mee.", "Jij meeneemt je boeken.", "Jij neem je boeken.", "Jij boeken meenemen."],
          answer: 0,
          note: "« Meenemen » se sépare en « neemt … mee ». Avec « jij » : jij neemt."
        },
        {
          prompt: "Choisis la bonne forme dans la subordonnée : « …omdat ik mijn vriend ___. »",
          options: ["opbel", "bel op", "opbellen", "belde op"],
          answer: 0,
          note: "Dans la subordonnée, le verbe conjugué et sa particule se rejoignent en fin de proposition : opbel."
        },
        {
          type: "audio",
          audio: "Wij gaan vanavond samen uit",
          prompt: "Quel est le projet annoncé ?",
          options: ["Nous sortons ensemble ce soir.", "Nous travaillons ensemble ce soir.", "Nous partons demain matin.", "Nous restons à la maison ce soir."],
          answer: 0,
          note: "« Uitgaan » signifie « sortir ». Ici : wij gaan … uit."
        }
      ]
    },
    {
      id: "modaux",
      number: 9,
      level: "4e",
      category: "grammaire",
      title: "Verbes modaux & infinitif",
      description: "Exprime la capacité, l’obligation, la permission et le projet.",
      rule: "Le modal est conjugué à sa place et l’autre verbe reste à l’infinitif en fin de groupe : « Ik kan goed zwemmen. » / « Wij moeten nu vertrekken. »",
      icon: "target",
      color: "blue",
      minutes: 12,
      vocabulary: [
        ["kunnen", "pouvoir / savoir"],
        ["moeten", "devoir"],
        ["mogen", "avoir la permission"],
        ["willen", "vouloir"],
        ["zullen", "futur (je vais / je ferai)"],
        ["Ik kan goed zwemmen.", "Je sais bien nager."]
      ],
      exercises: [
        {
          prompt: "Complète : « Ik ___ goed zwemmen. » (savoir : kunnen)",
          options: ["kan", "kun", "kunnen", "kanen"],
          answer: 0,
          note: "Avec « ik », la forme est « kan ». L’infinitif « zwemmen » reste en fin de phrase."
        },
        {
          prompt: "Quelle phrase exprime une obligation ?",
          options: ["Wij moeten nu vertrekken.", "Wij mogen nu vertrekken.", "Wij kunnen nu vertrekken.", "Wij zullen vertrokken."],
          answer: 0,
          note: "« Moeten » exprime l’obligation : nous devons partir maintenant."
        },
        {
          prompt: "Quelle question demande la permission de venir ?",
          options: ["Mag ik komen?", "Moet ik komen?", "Wil ik komen?", "Kom ik mogen?"],
          answer: 0,
          note: "« Mogen » exprime la permission. Dans la question : « Mag ik komen? »"
        },
        {
          type: "audio",
          audio: "Ik wil morgen naar Brussel reizen",
          prompt: "Quel est le projet de la personne ?",
          options: ["Elle veut aller à Bruxelles demain.", "Elle doit travailler à Bruxelles.", "Elle peut venir aujourd’hui.", "Elle est allée à Bruxelles hier."],
          answer: 0,
          note: "« Wil » exprime la volonté et « reizen » reste à l’infinitif en fin de phrase."
        }
      ]
    },
    {
      id: "examen",
      number: 10,
      level: "4e+",
      category: "competences",
      title: "Compréhension & examen",
      description: "Entraîne-toi sur une annonce, l’heure et une réponse à donner en situation.",
      rule: "Pour une compréhension écrite, repère d’abord qui agit, où et quand. Lis ensuite la question : elle indique précisément quelle information chercher dans le texte.",
      icon: "target",
      color: "rose",
      minutes: 15,
      vocabulary: [
        ["de mededeling", "l’annonce"],
        ["de afspraak", "le rendez-vous"],
        ["de vereniging", "l’association"],
        ["de vrijwilliger", "le bénévole"],
        ["zich inschrijven", "s’inscrire"],
        ["vóór vrijdag", "avant vendredi"]
      ],
      exercises: [
        {
          prompt: "Texte : « De school zoekt vrijwilligers voor de sportdag. » Qui cherche des bénévoles ?",
          options: ["L’école", "L’association sportive", "Les élèves", "Les parents"],
          answer: 0,
          note: "Le sujet de « zoekt » est « de school » : c’est l’école qui recherche des bénévoles."
        },
        {
          prompt: "Texte : « Leerlingen kunnen zich vóór vrijdag inschrijven. » Quelle est la date limite ?",
          options: ["Avant vendredi", "Vendredi soir", "Après vendredi", "Tous les vendredis"],
          answer: 0,
          note: "« Vóór vrijdag » signifie « avant vendredi ». « Zich inschrijven » signifie « s’inscrire »."
        },
        {
          type: "audio",
          audio: "De les begint om half negen",
          prompt: "À quelle heure commence le cours ?",
          options: ["À 8 h 30", "À 9 h 30", "À 8 h", "À 9 h"],
          answer: 0,
          note: "Attention au faux ami logique : « half negen » signifie 8 h 30, soit la moitié de l’heure qui mène à neuf heures."
        },
        {
          prompt: "Quelle réponse est la plus naturelle à « Wil je me helpen? »",
          options: ["Ja, natuurlijk.", "Gisteren, naar school.", "Omdat ik regen.", "Ik heb geholpen gisteren niet."],
          answer: 0,
          note: "« Ja, natuurlijk » — « Oui, bien sûr » — répond directement et naturellement à cette demande."
        }
      ]
    }
  ],

  flashcards: [
    { id: "perfectum", nl: "perfectum", fr: "le passé composé", category: "GRAMMAIRE · TEMPS", example: "Ik heb gisteren gefietst.", exampleFr: "J’ai fait du vélo hier." },
    { id: "imperfectum", nl: "imperfectum", fr: "l’imparfait", category: "GRAMMAIRE · TEMPS", example: "Ik fietste naar school.", exampleFr: "J’allais à l’école à vélo." },
    { id: "omdat", nl: "omdat", fr: "parce que", category: "CONNECTEUR · CAUSE", example: "Ik blijf thuis, omdat ik ziek ben.", exampleFr: "Je reste à la maison parce que je suis malade." },
    { id: "opbellen", nl: "opbellen", fr: "téléphoner", category: "VERBE · SÉPARABLE", example: "Ik bel mijn vriend op.", exampleFr: "Je téléphone à mon ami." },
    { id: "gisteren", nl: "gisteren", fr: "hier", category: "VOCABULAIRE · TEMPS", example: "Gisteren heb ik hard gewerkt.", exampleFr: "Hier, j’ai beaucoup travaillé." },
    { id: "bijzin", nl: "de bijzin", fr: "la subordonnée", category: "GRAMMAIRE · PHRASE", example: "…omdat ik ziek ben.", exampleFr: "…parce que je suis malade." }
  ],

  dailyQuestions: [
    { prompt: "Complète : « Vandaag ___ ik naar school. » (aller : gaan)", options: ["ga", "gaat", "gaan", "ga jij"], answer: 0, note: "Après « vandaag », le verbe précède le sujet. Avec « ik » : vandaag ga ik." },
    { prompt: "Complète au perfectum : « Hij ___ naar huis gegaan. »", options: ["heeft", "is", "was", "werd"], answer: 1, note: "« Gaan » forme le perfectum avec « zijn » : hij is gegaan." },
    { prompt: "Complète : « Ik blijf thuis, omdat ik moe ___. »", options: ["was", "bent", "ben", "wees"], answer: 2, note: "Dans la subordonnée, le verbe conjugué va à la fin : omdat ik moe ben." },
    { prompt: "Que signifie « Het is half negen » ?", options: ["Il est 9 h 30", "Il est 8 h", "Il est 9 h", "Il est 8 h 30"], answer: 3, note: "« Half negen » = 8 h 30. Ce décalage avec le français est classique à l’examen." },
    { prompt: "Complète avec « opbellen » : « Ik ___ mijn vriend ___. »", options: ["opbel … —", "belde … op", "heb … opbellen", "bel … op"], answer: 3, note: "Dans une principale au présent, « opbellen » se sépare : ik bel mijn vriend op." }
  ]
};
