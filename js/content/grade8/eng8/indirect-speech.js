export const indirectSpeechContent = {
  title: "Indirekte Rede",

  read: {
    label: "Lesen",
    description:
      "Lerne die wichtigsten Regeln der indirekten Rede im Englischen.",
    sections: [
      {
        heading: "Was ist die indirekte Rede?",
        paragraphs: [
          "Mit der indirekten Rede wird wiedergegeben, was eine andere Person gesagt hat, ohne ihre Aussage wörtlich zu wiederholen.",
          "Im Englischen wird sie als reported speech bezeichnet.",
        ],
      },
      {
        heading: "Die Verschiebung der Zeitform",
        paragraphs: [
          "Steht das einleitende Verb in der Vergangenheit, wird die ursprüngliche Zeitform häufig eine Stufe in die Vergangenheit verschoben.",
          "Diese Verschiebung wird als backshift bezeichnet.",
        ],
        notes: [
          "Simple Present → Simple Past\nBeispiel: “I play football.” → He said that he played football.",
          "Present Progressive → Past Progressive\nBeispiel: “I am reading a book.” → She said that she was reading a book.",
          "Simple Past → Past Perfect\nBeispiel: “I visited London.” → He said that he had visited London.",
          "Present Perfect → Past Perfect\nBeispiel: “I have finished my homework.” → She said that she had finished her homework.",
          "will → would\nBeispiel: “I will help you.” → He said that he would help me.",
          "can → could\nBeispiel: “I can swim.” → She said that she could swim.",
        ],
      },
      {
        heading: "Pronomen anpassen",
        paragraphs: [
          "Auch Pronomen und Possessivbegleiter müssen an die neue Perspektive angepasst werden.",
          "Aus I kann beispielsweise he oder she werden. Aus my wird je nach Person his oder her.",
        ],
      },
      {
        heading: "Zeit- und Ortsangaben",
        notes: [
          "today → that day",
          "tomorrow → the next day",
          "yesterday → the day before",
          "now → then",
          "here → there",
        ],
      },
      {
        heading: "Beispiel",
        paragraphs: [
          "Direkte Rede: Emma said: “I am tired.”",
          "Indirekte Rede: Emma said that she was tired.",
        ],
      },
    ],
  },

  quiz: {
    label: "Quiz",
    description: "Überprüfe dein Wissen über die indirekte Rede.",
    questions: [
      {
        question:
          "Welche Zeitform entsteht beim Backshift aus dem Simple Present?",
        answers: ["Simple Past", "Present Perfect", "Future"],
        correct: 0,
      },
      {
        question: "Welche indirekte Rede ist richtig? Tom said: “I am hungry.”",
        answers: [
          "Tom said that I am hungry.",
          "Tom said that he was hungry.",
          "Tom said that he is hungry.",
        ],
        correct: 1,
      },
      {
        question: "Wie verändert sich „today“ häufig in der indirekten Rede?",
        answers: ["the next day", "that day", "the day before"],
        correct: 1,
      },
      {
        question: "Wie verändert sich „will“ häufig in der indirekten Rede?",
        answers: ["would", "was", "could"],
        correct: 0,
      },
    ],
  },

  gaptext: {
    label: "Lückentext",
    description:
      "Wähle für jeden Satz die passende Form der indirekten Rede aus.",
    sentences: [
      {
        text: "Emma said that she ___ tired.",
        answers: ["was"],
        options: ["is", "was", "were"],
      },
      {
        text: "Tom said that he ___ football every Saturday.",
        answers: ["played"],
        options: ["plays", "played", "playing"],
      },
      {
        text: "Lucy said that she ___ finished her homework.",
        answers: ["had"],
        options: ["has", "have", "had"],
      },
      {
        text: "Ben said that he ___ help me the next day.",
        answers: ["would"],
        options: ["will", "would", "could"],
      },
      {
        text: "Mia said that she was staying ___ that day.",
        answers: ["there"],
        options: ["here", "there", "then"],
      },
    ],
  },
};
