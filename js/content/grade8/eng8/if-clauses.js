export const ifClausesContent = {
  title: "If-Sätze Typ 1 und Typ 2",

  read: {
    label: "Lesen",
    description: "Lerne die Regeln für If-Sätze Typ 1 und Typ 2 kennen.",
    sections: [
      {
        heading: "Was sind If-Sätze?",
        paragraphs: [
          "If-Sätze bestehen aus einem Bedingungssatz (if-clause) und einem Hauptsatz.",
          "Sie beschreiben, was unter einer bestimmten Bedingung passiert oder passieren könnte.",
        ],
      },
      {
        heading: "If-Satz Typ 1",
        paragraphs: [
          "Der If-Satz Typ 1 beschreibt eine reale oder mögliche Situation in der Gegenwart oder Zukunft.",
          "Im if-Satz steht das Simple Present, im Hauptsatz steht meist will + Infinitiv.",
        ],
        notes: [
          "if + Simple Present → will + Infinitive\nBeispiel: If it rains, I will stay at home.",
          "If you study, you will pass the test.",
        ],
      },
      {
        heading: "If-Satz Typ 2",
        paragraphs: [
          "Der If-Satz Typ 2 beschreibt eine unwahrscheinliche oder nicht reale Situation.",
          "Im if-Satz steht das Simple Past, im Hauptsatz would + Infinitiv.",
        ],
        notes: [
          "if + Simple Past → would + Infinitive\nBeispiel: If I had more time, I would travel more.",
          "If she were rich, she would buy a yacht.",
        ],
      },
      {
        heading: "Typ 1 oder Typ 2?",
        paragraphs: [
          "Typ 1 wird verwendet, wenn die Bedingung realistisch ist.",
          "Typ 2 wird verwendet, wenn die Bedingung unwahrscheinlich oder nur vorgestellt ist.",
        ],
      },
    ],
  },

  quiz: {
    label: "Quiz",
    description: "Teste dein Wissen über If-Sätze Typ 1 und Typ 2.",
    questions: [
      {
        question: "Welche Zeitform steht im If-Satz Typ 1?",
        answers: ["Simple Present", "Simple Past", "Present Perfect"],
        correct: 0,
      },
      {
        question: "Welche Form gehört zum Hauptsatz eines If-Satzes Typ 2?",
        answers: ["will + Infinitiv", "would + Infinitiv", "had + Partizip II"],
        correct: 1,
      },
      {
        question: "Welcher Satz ist ein If-Satz Typ 1?",
        answers: [
          "If I won the lottery, I would buy a house.",
          "If it rains, I will stay at home.",
          "If I had a car, I would drive to school.",
        ],
        correct: 1,
      },
      {
        question: "Wann verwendet man If-Sätze Typ 2?",
        answers: [
          "Für reale Bedingungen.",
          "Für unwahrscheinliche oder vorgestellte Situationen.",
          "Nur für Vergangenes.",
        ],
        correct: 1,
      },
    ],
  },

  gaptext: {
    label: "Lückentext",
    description: "Wähle die passende Form für jeden If-Satz.",
    sentences: [
      {
        text: "If it ___ tomorrow, we will stay at home.",
        answers: ["rains"],
        options: ["rains", "rained", "raining"],
      },
      {
        text: "If I had more money, I ___ a new bike.",
        answers: ["would buy"],
        options: ["will buy", "would buy", "buy"],
      },
      {
        text: "If you study hard, you ___ the test.",
        answers: ["will pass"],
        options: ["would pass", "will pass", "passed"],
      },
      {
        text: "If she ___ taller, she would play basketball.",
        answers: ["were"],
        options: ["is", "was", "were"],
      },
      {
        text: "If we leave now, we ___ the bus.",
        answers: ["will catch"],
        options: ["would catch", "will catch", "caught"],
      },
    ],
  },
};
