"use strict";

// Chapitres 11 à 18 : vie quotidienne, description et écriture.
window.HALLO_NEW_CHAPTERS = [
  {
    id: "familie-huis",
    number: 11,
    niveau: 4,
    title: "Familie en huis",
    description: "Parle de ta famille, de ta maison et de ce qu’il y a dedans.",
    icon: "smile",
    color: "yellow",
    minutes: 10,
    vocabulary: [
      ["de familie", "la famille"],
      ["de moeder", "la mère"],
      ["de vader", "le père"],
      ["mijn broer", "mon frère"],
      ["mijn zus", "ma sœur"],
      ["het huis", "la maison"],
      ["de kamer", "la pièce"],
      ["de keuken", "la cuisine"]
    ],
    rules: [
      {
        title: "Les possessifs",
        text: "Mijn, jouw, zijn, haar, jullie et hun ne changent pas. « Ons » s’emploie avec un nom het ; « onze » avec un nom de ou un pluriel.",
        examples: [
          ["Mijn moeder werkt in Gent.", "Ma mère travaille à Gand."],
          ["ons huis", "notre maison (het-woord)"],
          ["onze kamer", "notre chambre (de-woord)"]
        ]
      },
      {
        title: "Er is / er zijn",
        text: "« Er is » s’emploie avec un singulier, « er zijn » avec un pluriel. Ces formes signifient « il y a ».",
        examples: [
          ["Er is een keuken.", "Il y a une cuisine."],
          ["Er zijn drie kamers.", "Il y a trois pièces."]
        ]
      },
      {
        title: "Le pluriel des noms",
        text: "Le pluriel se forme en -en ou -s. Certains noms changent de forme : le s devient z.",
        examples: [
          ["het huis → de huizen", "la maison → les maisons"],
          ["de kamer → de kamers", "la pièce → les pièces"]
        ]
      }
    ],
    exercises: [
      {
        prompt: "Complète : « ___ moeder is lerares. » (ma mère)",
        options: ["Mijn", "Jouw", "Ons", "Hun"],
        answer: 0,
        note: "« Mijn » signifie mon / ma : mijn moeder."
      },
      {
        prompt: "Complète : « Dat is ___ huis. » (notre maison)",
        options: ["ons", "onze", "mijn", "hun"],
        answer: 0,
        note: "« Huis » est un nom het : on dit « ons huis »."
      },
      {
        prompt: "Complète : « Dat is ___ kamer. » (notre chambre)",
        options: ["ons", "onze", "mijn", "zijn"],
        answer: 1,
        note: "« Kamer » est un nom de : on dit « onze kamer »."
      },
      {
        prompt: "Quelle phrase signifie « Il y a deux chambres » ?",
        options: ["Er zijn twee kamers.", "Er is twee kamers.", "Het zijn twee kamers.", "Er heeft twee kamers."],
        answer: 0,
        note: "Avec un pluriel, on dit « er zijn »."
      },
      {
        prompt: "Quelle phrase signifie « Il y a une cuisine » ?",
        options: ["Er is een keuken.", "Er zijn een keuken.", "Er is de keuken.", "Er heeft een keuken."],
        answer: 0,
        note: "Avec un singulier, on dit « er is »."
      },
      {
        prompt: "Quel est le pluriel de « het huis » ?",
        options: ["de huizen", "de huisen", "het huizen", "de huis"],
        answer: 0,
        note: "Huis devient huizen : le s devient z."
      },
      {
        prompt: "Quel article correspond à « moeder » ?",
        options: ["de", "het", "een", "die"],
        answer: 0,
        note: "On dit « de moeder »."
      },
      {
        prompt: "Que veut dire « mijn zus » ?",
        options: ["ma sœur", "mon frère", "ma tante", "ma cousine"],
        answer: 0,
        note: "« Zus » signifie sœur."
      },
      {
        type: "audio",
        audio: "Mijn vader werkt in een fabriek.",
        prompt: "Quelle phrase entends-tu ?",
        options: ["Mon père travaille dans une usine.", "Mon frère travaille dans une école.", "Mon père habite à Liège.", "Ma mère travaille dans une usine."],
        answer: 0,
        note: "« Fabriek » signifie usine."
      },
      {
        prompt: "Texte : « Wij wonen in een groot huis met vier kamers. » Combien de pièces ?",
        options: ["Quatre", "Trois", "Deux", "Cinq"],
        answer: 0,
        note: "« Vier kamers » = quatre pièces."
      }
    ]
  },
  {
    id: "school",
    number: 12,
    niveau: 4,
    title: "Op school",
    description: "Parle de tes cours, de ton horaire et de ta journée à l’école.",
    icon: "book",
    color: "mint",
    minutes: 10,
    vocabulary: [
      ["de les", "le cours"],
      ["het vak", "la matière"],
      ["het rooster", "l’horaire"],
      ["de pauze", "la récréation"],
      ["de leerkracht", "le professeur"],
      ["het schoolboek", "le manuel"],
      ["saai", "ennuyeux"],
      ["moeilijk", "difficile"]
    ],
    rules: [
      {
        title: "Donner son avis",
        text: "Pour dire ce que tu penses : ik vind + nom ou adjectif + leuk, moeilijk ou saai.",
        examples: [
          ["Ik vind wiskunde leuk.", "J’aime bien les maths."],
          ["Ik vind Nederlands moeilijk.", "Je trouve le néerlandais difficile."]
        ]
      },
      {
        title: "Om … te : pour + infinitif",
        text: "Pour exprimer le but, on utilise om … te + infinitif. L’infinitif se place en fin de phrase.",
        examples: [
          ["Ik studeer om te slagen.", "J’étudie pour réussir."],
          ["Ik ga naar de bib om te lezen.", "Je vais à la bibliothèque pour lire."]
        ]
      },
      {
        title: "Jours et heures",
        text: "« Op » + jour, « om » + heure, « van … tot … » pour une durée.",
        examples: [
          ["Op dinsdag heb ik Frans.", "Le mardi, j’ai français."],
          ["Ik heb Engels van negen tot tien.", "J’ai anglais de 9 h à 10 h."]
        ]
      }
    ],
    exercises: [
      {
        prompt: "Quelle phrase signifie « J’aime bien les maths » ?",
        options: ["Ik vind wiskunde leuk.", "Ik heb wiskunde leuk.", "Ik vind wiskunde saai.", "Ik ben wiskunde leuk."],
        answer: 0,
        note: "« Ik vind … leuk » = j’aime bien."
      },
      {
        prompt: "Complète : « Ik studeer ___ te slagen. » (pour)",
        options: ["om", "voor", "naar", "dat"],
        answer: 0,
        note: "Le but s’exprime avec om … te."
      },
      {
        prompt: "Que signifie « saai » ?",
        options: ["ennuyeux", "difficile", "amusant", "facile"],
        answer: 0,
        note: "« Saai » = ennuyeux."
      },
      {
        prompt: "Complète : « ___ maandag heb ik geschiedenis. » (le lundi)",
        options: ["Op", "Om", "Van", "In"],
        answer: 0,
        note: "Avec un jour, on utilise « op »."
      },
      {
        prompt: "Complète : « Het is ___ tien uur. » (à 10 h)",
        options: ["om", "op", "van", "tot"],
        answer: 0,
        note: "Avec une heure précise, on utilise « om »."
      },
      {
        prompt: "Que veut dire « het rooster » ?",
        options: ["l’horaire", "le cartable", "la récréation", "le manuel"],
        answer: 0,
        note: "Le rooster est l’horaire des cours."
      },
      {
        prompt: "Que veut dire « de pauze » ?",
        options: ["la récréation", "la leçon", "le professeur", "l’examen"],
        answer: 0,
        note: "« De pauze » = la récréation."
      },
      {
        prompt: "Quelle phrase signifie « Je vais à la bibliothèque pour lire » ?",
        options: ["Ik ga naar de bibliotheek om te lezen.", "Ik ga naar de bibliotheek om lezen te.", "Ik ga naar de bibliotheek te lezen om.", "Ik ga naar de bibliotheek om lezen."],
        answer: 0,
        note: "On dit « om te lezen » avec l’infinitif en fin de groupe."
      },
      {
        type: "audio",
        audio: "Ik heb van negen tot tien Engels.",
        prompt: "Quelle phrase entends-tu ?",
        options: ["J’ai anglais de 9 h à 10 h.", "J’ai anglais à 10 h 9.", "J’ai anglais de 10 h à 9 h.", "J’ai anglais le matin."],
        answer: 0,
        note: "« Van … tot … » indique la durée."
      },
      {
        prompt: "Texte : « Mijn leerkracht is streng, maar de les is leuk. » Comment est le cours ?",
        options: ["Il est agréable.", "Il est difficile.", "Il est triste.", "Il est long."],
        answer: 0,
        note: "« Leuk » = agréable, amusant."
      }
    ]
  },
  {
    id: "vrije-tijd",
    number: 13,
    niveau: 4,
    title: "Vrije tijd",
    description: "Parle de tes loisirs et de ce que tu aimes faire.",
    icon: "sparkle",
    color: "peach",
    minutes: 10,
    vocabulary: [
      ["sporten", "faire du sport"],
      ["lezen", "lire"],
      ["tekenen", "dessiner"],
      ["muziek maken", "faire de la musique"],
      ["zwemmen", "nager"],
      ["vaak", "souvent"],
      ["soms", "parfois"],
      ["elke week", "chaque semaine"]
    ],
    rules: [
      {
        title: "Graag : aimer faire quelque chose",
        text: "« Graag » se place juste après le verbe conjugué pour dire qu’on aime faire quelque chose.",
        examples: [
          ["Ik lees graag boeken.", "J’aime lire des livres."],
          ["Zij zwemt graag.", "Elle aime nager."]
        ]
      },
      {
        title: "Hou van : aimer quelqu’un ou quelque chose",
        text: "« Hou van » + nom signifie aimer une chose ou une personne. Avec « hij, zij, het », on dit « houdt van ».",
        examples: [
          ["Ik hou van muziek.", "J’aime la musique."],
          ["Zij houdt van honden.", "Elle aime les chiens."]
        ]
      },
      {
        title: "Les adverbes de fréquence",
        text: "Altijd, vaak, soms, zelden et nooit se placent après le verbe conjugué.",
        examples: [
          ["Ik speel vaak voetbal.", "Je joue souvent au foot."],
          ["Ik kijk soms tv.", "Je regarde parfois la télé."]
        ]
      }
    ],
    exercises: [
      {
        prompt: "Quelle phrase signifie « J’aime lire » ?",
        options: ["Ik lees graag.", "Ik hou lezen.", "Ik lees van graag.", "Ik ben graag lezen."],
        answer: 0,
        note: "« Graag » suit le verbe : ik lees graag."
      },
      {
        prompt: "Complète : « Ik ___ van muziek. » (aimer)",
        options: ["hou", "houd", "houdt", "houden"],
        answer: 0,
        note: "Avec « ik », on dit « ik hou van ». "
      },
      {
        prompt: "Complète : « Ik speel ___ voetbal. » (souvent)",
        options: ["vaak", "soms", "nooit", "graag"],
        answer: 0,
        note: "« Vaak » = souvent."
      },
      {
        prompt: "Que signifie « nooit » ?",
        options: ["jamais", "parfois", "souvent", "toujours"],
        answer: 0,
        note: "« Nooit » = jamais."
      },
      {
        prompt: "Que signifie « Hij tekent graag » ?",
        options: ["Il aime dessiner.", "Il dessine souvent.", "Il n’aime pas dessiner.", "Il va dessiner."],
        answer: 0,
        note: "« Graag » = avec plaisir, aimer."
      },
      {
        prompt: "Où se place « graag » dans « Ik zwem graag » ?",
        options: ["après le verbe", "avant le sujet", "en début de phrase", "après le nom"],
        answer: 0,
        note: "« Graag » se place après le verbe."
      },
      {
        prompt: "Complète : « Mijn broer ___ elke week. » (faire du sport)",
        options: ["sport", "sporten", "sportt", "sportst"],
        answer: 0,
        note: "Le radical finit déjà par -t : hij sport."
      },
      {
        type: "audio",
        audio: "Zij speelt soms piano.",
        prompt: "Qu’entends-tu ?",
        options: ["Elle joue parfois du piano.", "Elle joue souvent du piano.", "Elle ne joue jamais du piano.", "Elle aime le piano."],
        answer: 0,
        note: "« Soms » = parfois."
      },
      {
        prompt: "Que veut dire « muziek maken » ?",
        options: ["faire de la musique", "écouter de la musique", "acheter un disque", "jouer au foot"],
        answer: 0,
        note: "« Muziek maken » = faire de la musique."
      },
      {
        prompt: "Texte : « Ik zwem elke week en ik lees graag. » Que fait la personne chaque semaine ?",
        options: ["Elle nage.", "Elle joue au foot.", "Elle dessine.", "Elle sort."],
        answer: 0,
        note: "« Elke week » = chaque semaine ; « zwemmen » = nager."
      }
    ]
  },
  {
    id: "eten-winkelen",
    number: 14,
    niveau: 4,
    title: "Winkelen en eten",
    description: "Fais tes achats, commande au restaurant et demande les prix.",
    icon: "basket",
    color: "lilac",
    minutes: 10,
    vocabulary: [
      ["de winkel", "le magasin"],
      ["de kleren", "les vêtements"],
      ["de schoenen", "les chaussures"],
      ["de maat", "la taille"],
      ["passen", "essayer"],
      ["het menu", "le menu"],
      ["Ik neem …", "Je prends …"],
      ["Kan ik het passen?", "Puis-je l’essayer ?"]
    ],
    rules: [
      {
        title: "Le diminutif en -je",
        text: "Le diminutif se forme avec -je. Le mot devient neutre (het) et exprime une petite chose ou une affection.",
        examples: [
          ["de kat → het katje", "le chat → le petit chat"],
          ["het boek → het boekje", "le livre → le petit livre"]
        ]
      },
      {
        title: "Commander et demander",
        text: "Ik neem … = je prends … ; Ik wil graag … = je voudrais … ; Kan ik … ? = puis-je … ?",
        examples: [
          ["Ik neem het menu.", "Je prends le menu."],
          ["Ik wil graag een andere maat.", "Je voudrais une autre taille."]
        ]
      },
      {
        title: "Het kost / ze kosten",
        text: "« Het kost » s’emploie pour un seul prix, « ze kosten » pour plusieurs objets.",
        examples: [
          ["Het kost twintig euro.", "Cela coûte vingt euros."],
          ["De schoenen kosten vijftig euro.", "Les chaussures coûtent cinquante euros."]
        ]
      }
    ],
    exercises: [
      {
        prompt: "Quel est le diminutif de « het boek » ?",
        options: ["het boekje", "de boekje", "het boekske", "het boeken"],
        answer: 0,
        note: "On ajoute -je : het boekje."
      },
      {
        prompt: "Que signifie « het katje » ?",
        options: ["le petit chat", "le chat", "la chatte", "le chien"],
        answer: 0,
        note: "« Katje » est le diminutif de « kat »."
      },
      {
        prompt: "Complète : « Ik ___ het menu. » (je prends)",
        options: ["neem", "nemen", "neemt", "nam"],
        answer: 0,
        note: "Avec « ik », on dit « ik neem »."
      },
      {
        prompt: "Quelle phrase demande à essayer un vêtement ?",
        options: ["Kan ik het passen?", "Hoeveel kost het?", "Waar is de winkel?", "Ik wil graag betalen."],
        answer: 0,
        note: "« Passen » = essayer."
      },
      {
        prompt: "Complète : « De schoenen ___ vijftig euro. » (coûter)",
        options: ["kosten", "kost", "kostte", "kosting"],
        answer: 0,
        note: "Avec un pluriel, on dit « kosten »."
      },
      {
        prompt: "Que signifie « de maat » ?",
        options: ["la taille", "la couleur", "le prix", "le magasin"],
        answer: 0,
        note: "« De maat » = la taille (vêtements)."
      },
      {
        prompt: "Que veut dire « Ik wil graag een andere maat » ?",
        options: ["Je voudrais une autre taille.", "Je voudrais une autre couleur.", "Je veux payer.", "Je prends la taille."],
        answer: 0,
        note: "« Andere » = autre."
      },
      {
        type: "audio",
        audio: "Ik neem een kopje koffie.",
        prompt: "Quelle phrase entends-tu ?",
        options: ["Je prends une tasse de café.", "Je prends un jus.", "Je voudrais payer.", "Je cherche un café."],
        answer: 0,
        note: "« Een kopje » = une tasse."
      },
      {
        prompt: "Que signifie « de winkel » ?",
        options: ["le magasin", "la gare", "le restaurant", "le marché"],
        answer: 0,
        note: "« De winkel » = le magasin."
      },
      {
        prompt: "Texte : « Het menu kost vijftien euro. » Combien coûte le menu ?",
        options: ["15 €", "50 €", "5 €", "25 €"],
        answer: 0,
        note: "« Vijftien » = quinze."
      }
    ]
  },
  {
    id: "gezondheid",
    number: 15,
    niveau: 4,
    title: "Gezondheid",
    description: "Dis ce qui ne va pas et parle de ta santé.",
    icon: "sun",
    color: "rose",
    minutes: 10,
    vocabulary: [
      ["het hoofd", "la tête"],
      ["de buik", "le ventre"],
      ["de keel", "la gorge"],
      ["ziek zijn", "être malade"],
      ["pijn doen", "faire mal"],
      ["de dokter", "le médecin"],
      ["de apotheek", "la pharmacie"],
      ["Ik voel me niet goed", "Je ne me sens pas bien"]
    ],
    rules: [
      {
        title: "Avoir mal : ik heb … pijn",
        text: "Pour dire où on a mal : ik heb + nom + pijn. On peut aussi dire : mijn + partie du corps + doet pijn.",
        examples: [
          ["Ik heb hoofdpijn.", "J’ai mal à la tête."],
          ["Mijn keel doet pijn.", "J’ai mal à la gorge."]
        ]
      },
      {
        title: "Les pronoms réfléchis",
        text: "Avec voelen (se sentir) : ik voel me, jij voelt je, hij voelt zich.",
        examples: [
          ["Ik voel me goed.", "Je me sens bien."],
          ["Hoe voel jij je?", "Comment te sens-tu ?"]
        ]
      },
      {
        title: "Poser des questions sur la santé",
        text: "Wat is er ? = qu’est-ce qui ne va pas ? Heb je koorts ? = as-tu de la fièvre ?",
        examples: [
          ["Wat is er?", "Qu’est-ce qu’il y a ?"],
          ["Heb je koorts?", "As-tu de la fièvre ?"]
        ]
      }
    ],
    exercises: [
      {
        prompt: "Quelle phrase signifie « J’ai mal à la tête » ?",
        options: ["Ik heb hoofdpijn.", "Ik heb koorts.", "Ik ben ziek.", "Mijn buik is goed."],
        answer: 0,
        note: "« Hoofdpijn » = mal à la tête."
      },
      {
        prompt: "Complète : « Ik voel ___ niet goed. »",
        options: ["me", "mij", "je", "zich"],
        answer: 0,
        note: "Avec « ik », on dit « ik voel me »."
      },
      {
        prompt: "Complète : « Hij voelt ___ beter. »",
        options: ["zich", "me", "je", "ons"],
        answer: 0,
        note: "Avec « hij », on dit « hij voelt zich »."
      },
      {
        prompt: "Que signifie « de apotheek » ?",
        options: ["la pharmacie", "le médecin", "l’hôpital", "la gare"],
        answer: 0,
        note: "On achète des médicaments à la apotheek."
      },
      {
        prompt: "Que signifie « de dokter » ?",
        options: ["le médecin", "le pharmacien", "le professeur", "le boulanger"],
        answer: 0,
        note: "« De dokter » = le médecin."
      },
      {
        prompt: "Que veut dire « Heb je koorts? » ?",
        options: ["As-tu de la fièvre ?", "As-tu faim ?", "As-tu mal au ventre ?", "As-tu froid ?"],
        answer: 0,
        note: "« Koorts » = fièvre."
      },
      {
        prompt: "Complète : « Mijn keel ___ pijn. » (faire mal)",
        options: ["doet", "doen", "gedaan", "doe"],
        answer: 0,
        note: "Avec « mijn keel » (3e personne), on dit « doet pijn »."
      },
      {
        type: "audio",
        audio: "Ik ben ziek en ik heb buikpijn.",
        prompt: "Quelle phrase entends-tu ?",
        options: ["Je suis malade et j’ai mal au ventre.", "Je suis fatigué et j’ai faim.", "Je suis content et j’ai froid.", "Je suis malade et je dors."],
        answer: 0,
        note: "« Buikpijn » = mal au ventre."
      },
      {
        prompt: "Texte : « Ga naar de apotheek voor medicijnen. » Où va la personne ?",
        options: ["à la pharmacie", "chez le médecin", "à l’école", "au magasin"],
        answer: 0,
        note: "« Medicijnen » = médicaments."
      },
      {
        prompt: "Quelle question signifie « Qu’est-ce qui ne va pas ? »",
        options: ["Wat is er?", "Waar is het?", "Hoe laat is het?", "Wie is dat?"],
        answer: 0,
        note: "« Wat is er? » demande ce qui se passe."
      }
    ]
  },
  {
    id: "op-reis",
    number: 16,
    niveau: 4,
    title: "Op reis",
    description: "Demande un billet, parle des trains et des projets de voyage.",
    icon: "map-pin",
    color: "blue",
    minutes: 10,
    vocabulary: [
      ["het kaartje", "le billet"],
      ["vertrekken", "partir"],
      ["aankomen", "arriver"],
      ["de vertraging", "le retard"],
      ["het perron", "le quai"],
      ["het hotel", "l’hôtel"],
      ["reserveren", "réserver"],
      ["volgend jaar", "l’année prochaine"]
    ],
    rules: [
      {
        title: "Le futur proche : gaan + infinitif",
        text: "Pour parler d’un projet proche : gaan + infinitif. Gaan est en 2e place, l’infinitif en fin de phrase.",
        schema: [
          { label: "Sujet", text: "Ik" },
          { label: "Verbe · 2e place", text: "ga", verb: true },
          { label: "Complément", text: "volgende week naar Antwerpen" },
          { label: "Infinitif · fin", text: "reizen", verb: true }
        ],
        examples: [
          ["Ik ga volgende week naar Antwerpen reizen.", "Je vais voyager à Anvers la semaine prochaine."],
          ["Wij gaan morgen naar zee.", "Nous allons à la mer demain."]
        ]
      },
      {
        title: "Questions sur un trajet",
        text: "Wanneer = quand. Hoe laat = à quelle heure. Van welk perron = de quel quai.",
        examples: [
          ["Wanneer vertrekt de trein?", "Quand part le train ?"],
          ["Van welk perron vertrekt hij?", "De quel quai part-il ?"]
        ]
      },
      {
        title: "Naar, in, op",
        text: "Naar = vers un lieu (direction). In = dans un lieu. Op = sur, au (un quai, une place).",
        examples: [
          ["Ik ga naar Brussel.", "Je vais à Bruxelles."],
          ["Ik wacht op het perron.", "J’attends sur le quai."]
        ]
      }
    ],
    exercises: [
      {
        prompt: "Complète : « Ik ___ morgen naar Gent reizen. » (futur proche)",
        options: ["ga", "gaan", "gaat", "ging"],
        answer: 0,
        note: "Avec « ik », on dit « ik ga ». L’infinitif reizen reste à la fin."
      },
      {
        prompt: "Quelle phrase signifie « Quand part le train ? » ?",
        options: ["Wanneer vertrekt de trein?", "Hoe laat is het?", "Waar is het station?", "Hoeveel kost de trein?"],
        answer: 0,
        note: "« Wanneer » = quand."
      },
      {
        prompt: "Que signifie « De trein heeft vertraging » ?",
        options: ["Le train a du retard.", "Le train est en avance.", "Le train est annulé.", "Le train est complet."],
        answer: 0,
        note: "« Vertraging » = retard."
      },
      {
        prompt: "Complète : « Ik wacht ___ het perron. » (sur)",
        options: ["op", "in", "naar", "van"],
        answer: 0,
        note: "« Op het perron » = sur le quai."
      },
      {
        prompt: "Complète : « Wij gaan ___ Brussel. » (direction)",
        options: ["naar", "in", "op", "van"],
        answer: 0,
        note: "Pour une direction, on dit « naar »."
      },
      {
        prompt: "Que veut dire « volgend jaar » ?",
        options: ["l’année prochaine", "l’année dernière", "cette année", "demain"],
        answer: 0,
        note: "« Volgend » = prochain."
      },
      {
        prompt: "Que signifie « reserveren » ?",
        options: ["réserver", "acheter", "annuler", "payer"],
        answer: 0,
        note: "« Reserveren » = réserver."
      },
      {
        type: "audio",
        audio: "Het hotel is in het centrum.",
        prompt: "Qu’entends-tu ?",
        options: ["L’hôtel est au centre-ville.", "L’hôtel est loin.", "L’hôtel est fermé.", "L’hôtel est à la gare."],
        answer: 0,
        note: "« In het centrum » = au centre-ville."
      },
      {
        prompt: "Quelle phrase signifie « Nous allons partir demain » ?",
        options: ["Wij gaan morgen vertrekken.", "Wij morgen gaan vertrekken.", "Wij gaan vertrekken morgen.", "Wij gaan morgen te vertrekken."],
        answer: 0,
        note: "Le futur proche : gaan, puis le complément, puis l’infinitif."
      },
      {
        prompt: "Texte : « De trein naar Antwerpen vertrekt om acht uur van perron 3. » Quel est le quai ?",
        options: ["Le quai 3", "Le quai 8", "Le quai 2", "Le quai 13"],
        answer: 0,
        note: "« Perron 3 » = quai 3."
      }
    ]
  },
  {
    id: "beschrijven",
    number: 17,
    niveau: 5,
    title: "Beschrijven en vergelijken",
    description: "Décris une personne ou un lieu, et compare-les.",
    icon: "target",
    color: "yellow",
    minutes: 12,
    vocabulary: [
      ["groot", "grand"],
      ["klein", "petit"],
      ["mooi", "beau / joli"],
      ["lelijk", "laid"],
      ["snel", "rapide"],
      ["langzaam", "lent"],
      ["lang", "long"],
      ["kort", "court"]
    ],
    rules: [
      {
        title: "L’adjectif et le -e",
        text: "L’adjectif prend -e devant un nom de (de-woord), devant un nom het précédé de het, et devant un pluriel. Avec een + nom het, il n’a pas de -e.",
        examples: [
          ["een groot huis", "une grande maison (het-woord, avec een)"],
          ["het grote huis", "la grande maison (het-woord, avec het)"],
          ["een grote fiets", "un grand vélo (de-woord, avec een)"]
        ]
      },
      {
        title: "Le comparatif : -er dan",
        text: "Pour comparer deux choses : adjectif + -er + dan (que).",
        examples: [
          ["Mijn huis is groter dan jouw huis.", "Ma maison est plus grande que la tienne."],
          ["Dit boek is interessanter dan dat.", "Ce livre est plus intéressant que celui-là."]
        ]
      },
      {
        title: "Le superlatif : het … -st(e)",
        text: "Pour dire le plus : de / het + adjectif + -st(e).",
        examples: [
          ["Dat is het grootste huis.", "C’est la plus grande maison."],
          ["Hij is de snelste.", "Il est le plus rapide."]
        ]
      }
    ],
    exercises: [
      {
        prompt: "Complète : « Ik woon in een ___ huis. » (grand)",
        options: ["groot", "grote", "grootst", "groter"],
        answer: 0,
        note: "Het huis : une forme sans -e avec een."
      },
      {
        prompt: "Complète : « Ik heb een ___ fiets. » (grand)",
        options: ["grote", "groot", "grootst", "groter"],
        answer: 0,
        note: "De fiets : l’adjectif prend -e."
      },
      {
        prompt: "Quel est le comparatif de « klein » ?",
        options: ["kleiner dan", "kleinst", "kleinen", "kleine"],
        answer: 0,
        note: "Comparatif : kleiner dan."
      },
      {
        prompt: "Quel est le superlatif de « mooi » ?",
        options: ["het mooiste", "de mooiere", "mooiste", "het mooier"],
        answer: 0,
        note: "Superlatif : het mooiste."
      },
      {
        prompt: "Que signifie « langzaam » ?",
        options: ["lent", "rapide", "court", "long"],
        answer: 0,
        note: "« Langzaam » = lent ; « snel » = rapide."
      },
      {
        prompt: "Quelle phrase signifie « Ma sœur est plus grande que moi » ?",
        options: ["Mijn zus is groter dan ik.", "Mijn zus is grootst dan ik.", "Mijn zus is groot dan ik.", "Mijn zus is groter als ik."],
        answer: 0,
        note: "On utilise « dan » avec le comparatif."
      },
      {
        prompt: "Quel adjectif signifie « court » ?",
        options: ["kort", "lang", "klein", "groot"],
        answer: 0,
        note: "« Kort » = court ; « lang » = long."
      },
      {
        type: "audio",
        audio: "Dat is de snelste trein.",
        prompt: "Quelle phrase entends-tu ?",
        options: ["C’est le train le plus rapide.", "C’est le train le plus long.", "C’est le train le plus proche.", "C’est le train le plus beau."],
        answer: 0,
        note: "« De snelste » = le plus rapide."
      },
      {
        prompt: "Complète : « Mijn broer is ___ dan ik. » (grand)",
        options: ["groter", "grootst", "groot", "grote"],
        answer: 0,
        note: "Comparatif : groter dan."
      },
      {
        prompt: "Texte : « Het park is mooi, maar het strand is het mooiste. » Que dit-on de la plage ?",
        options: ["C’est la plus belle.", "C’est la plus petite.", "C’est la plus loin.", "C’est la plus laide."],
        answer: 0,
        note: "« Het mooiste » = le plus beau."
      }
    ]
  },
  {
    id: "schrijven",
    number: 18,
    niveau: 5,
    title: "Een bericht schrijven",
    description: "Écris un message, un e-mail ou une lettre simple.",
    icon: "message",
    color: "mint",
    minutes: 12,
    vocabulary: [
      ["Hoi Sara,", "Salut Sara,"],
      ["Beste meneer Peeters,", "Cher monsieur Peeters,"],
      ["Groetjes", "Bises"],
      ["Tot snel", "À bientôt"],
      ["de e-mail", "le mail"],
      ["schrijven", "écrire"],
      ["antwoorden", "répondre"],
      ["bedankt", "merci"]
    ],
    rules: [
      {
        title: "Formules d’ouverture et de fin",
        text: "Informel : Hoi + prénom, puis Groetjes. Formel : Beste + titre + nom, puis Met vriendelijke groeten.",
        examples: [
          ["Hoi Sara, … Groetjes, Tom", "Salut Sara, … Bises, Tom"],
          ["Beste meneer Peeters, … Met vriendelijke groeten", "Cher monsieur Peeters, … Cordialement"]
        ]
      },
      {
        title: "Demander poliment",
        text: "Kun je … ? = peux-tu … ? Zou je … kunnen ? = pourrais-tu … ?",
        examples: [
          ["Kun je me helpen?", "Peux-tu m’aider ?"],
          ["Zou je me de weg kunnen tonen?", "Pourrais-tu me montrer le chemin ?"]
        ]
      },
      {
        title: "Raconter le passé",
        text: "Pour raconter ce qui s’est passé : perfectum (ik heb / ik ben + participe).",
        examples: [
          ["Gisteren heb ik een film gezien.", "Hier, j’ai vu un film."],
          ["Vorige week ben ik naar Brugge geweest.", "La semaine dernière, je suis allé à Bruges."]
        ]
      }
    ],
    exercises: [
      {
        prompt: "Quelle formule commence un message informel à Sara ?",
        options: ["Hoi Sara,", "Beste Sara,", "Met vriendelijke groeten,", "Geachte Sara,"],
        answer: 0,
        note: "« Hoi » est familier."
      },
      {
        prompt: "Quelle formule est la plus formelle pour finir une lettre ?",
        options: ["Met vriendelijke groeten,", "Groetjes,", "Tot snel,", "Doei,"],
        answer: 0,
        note: "« Met vriendelijke groeten » = cordialement."
      },
      {
        prompt: "Que signifie « Groetjes » ?",
        options: ["Bises", "Merci", "Bonjour", "Au revoir définitif"],
        answer: 0,
        note: "« Groetjes » est une formule amicale de fin de message."
      },
      {
        prompt: "Complète : « Kun ___ me helpen? »",
        options: ["je", "jij", "jou", "jullie"],
        answer: 0,
        note: "Dans cette question, on dit « kun je »."
      },
      {
        prompt: "Quelle question est polie ?",
        options: ["Zou je me kunnen helpen?", "Help me!", "Waarom helpt jij niet?", "Ga weg."],
        answer: 0,
        note: "« Zou je … kunnen ? » est une formule polie."
      },
      {
        prompt: "Complète au perfectum : « Gisteren ___ ik een film ___. » (voir)",
        options: ["heb … gezien", "ben … gezien", "heb … zien", "heb … gezet"],
        answer: 0,
        note: "Zien prend hebben : heb gezien."
      },
      {
        prompt: "Que signifie « Vorige week » ?",
        options: ["la semaine dernière", "la semaine prochaine", "cette semaine", "demain"],
        answer: 0,
        note: "« Vorige » = passé, dernier."
      },
      {
        type: "audio",
        audio: "Dank je wel voor je bericht.",
        prompt: "Qu’entends-tu ?",
        options: ["Merci beaucoup pour ton message.", "Je suis désolé pour ton message.", "Je vais t’écrire demain.", "Ton message est long."],
        answer: 0,
        note: "« Dank je wel » = merci beaucoup."
      },
      {
        prompt: "Quel mot signifie « répondre » ?",
        options: ["antwoorden", "schrijven", "vragen", "lezen"],
        answer: 0,
        note: "« Antwoorden » = répondre ; « schrijven » = écrire."
      },
      {
        prompt: "Texte : « Beste Jan, bedankt voor de uitnodiging. Tot snel! » Que fait la personne ?",
        options: ["Elle remercie pour l’invitation.", "Elle refuse l’invitation.", "Elle demande une info.", "Elle s’excuse."],
        answer: 0,
        note: "« Bedankt voor de uitnodiging » = merci pour l’invitation."
      }
    ]
  }
];
