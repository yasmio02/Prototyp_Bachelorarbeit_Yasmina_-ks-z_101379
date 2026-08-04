export const fractionsContent = {
  title: "Bruchrechnung",

  read: {
    label: "Lesen",
    description:
      "Lerne die Grundlagen der Bruchrechnung anhand einfacher Erklärungen und Beispiele.",
    sections: [
      {
        heading: "Was ist ein Bruch?",
        paragraphs: [
          "Ein Bruch beschreibt einen oder mehrere Teile eines Ganzen. Ein Ganzes kann zum Beispiel eine Pizza, ein Kuchen oder eine Tafel Schokolade sein.",
          "Ein Bruch besteht aus einem Zähler, einem Bruchstrich und einem Nenner.",
        ],
        fraction: {
          numerator: "3",
          denominator: "4",
        },
        notes: [
          "Der Zähler steht oben. Er zeigt, wie viele Teile betrachtet werden.",
          "Der Nenner steht unten. Er zeigt, in wie viele gleich große Teile das Ganze aufgeteilt wurde.",
        ],
      },
      {
        heading: "Brüche erweitern",
        paragraphs: [
          "Beim Erweitern werden der Zähler und der Nenner mit derselben Zahl multipliziert.",
          "Der Wert des Bruchs verändert sich dadurch nicht.",
        ],
        calculation: "1/2 · 2/2 = 2/4",
      },
      {
        heading: "Brüche kürzen",
        paragraphs: [
          "Beim Kürzen werden der Zähler und der Nenner durch dieselbe Zahl geteilt.",
          "Auch beim Kürzen verändert sich der Wert des Bruchs nicht.",
        ],
        calculation: "6/8 : 2/2 = 3/4",
      },
      {
        heading: "Gleichnamige Brüche addieren",
        paragraphs: [
          "Gleichnamige Brüche besitzen denselben Nenner.",
          "Beim Addieren werden nur die Zähler addiert. Der Nenner bleibt gleich.",
        ],
        calculation: "2/7 + 3/7 = 5/7",
      },
      {
        heading: "Ungleichnamige Brüche addieren",
        paragraphs: [
          "Ungleichnamige Brüche besitzen unterschiedliche Nenner.",
          "Vor dem Addieren müssen die Brüche auf einen gemeinsamen Nenner gebracht werden.",
        ],
        calculation: "1/2 + 1/4 = 2/4 + 1/4 = 3/4",
      },
    ],
  },

  quiz: {
    label: "Quiz",
    description: "Prüfe dein Wissen zur Bruchrechnung.",
    questions: [
      {
        question: "Welche Zahl ist beim Bruch 3/5 der Zähler?",
        answers: ["3", "5", "8", "2"],
        correct: 0,
      },
      {
        question: "Was zeigt der Nenner eines Bruchs an?",
        answers: [
          "Wie viele Teile betrachtet werden",
          "In wie viele gleich große Teile das Ganze geteilt wurde",
          "Wie viele Brüche addiert werden",
          "Wie groß der Zähler ist",
        ],
        correct: 1,
      },
      {
        question: "Welcher Bruch ist gleich groß wie 1/2?",
        answers: ["1/4", "2/3", "2/4", "3/4"],
        correct: 2,
      },
      {
        question: "Wie lautet 2/7 + 3/7?",
        answers: ["5/14", "5/7", "6/7", "1/7"],
        correct: 1,
      },
    ],
  },

  steps: {
    label: "Schritt für Schritt",
    description:
      "Löse eine Aufgabe zur Addition ungleichnamiger Brüche Schritt für Schritt.",
    task: "Berechne 1/2 + 1/3.",
    steps: [
      {
        heading: "Schritt 1: Nenner bestimmen",
        instruction: "Welche Nenner haben die beiden Brüche?",
        answers: ["1 und 1", "2 und 3", "2 und 2"],
        correct: 1,
      },
      {
        heading: "Schritt 2: Gemeinsamen Nenner finden",
        instruction: "Welcher gemeinsame Nenner eignet sich?",
        answers: ["5", "6", "8"],
        correct: 1,
      },
      {
        heading: "Schritt 3: Ersten Bruch erweitern",
        instruction: "Wie wird 1/2 auf den Nenner 6 erweitert?",
        answers: ["1/6", "2/6", "3/6"],
        correct: 2,
      },
      {
        heading: "Schritt 4: Zweiten Bruch erweitern",
        instruction: "Wie wird 1/3 auf den Nenner 6 erweitert?",
        answers: ["2/6", "3/6", "1/6"],
        correct: 0,
      },
      {
        heading: "Schritt 5: Addieren",
        instruction: "Wie lautet 3/6 + 2/6?",
        answers: ["5/12", "5/6", "1/6"],
        correct: 1,
      },
    ],
    result: "1/2 + 1/3 = 5/6",
  },
};
