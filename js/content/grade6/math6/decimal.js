export const decimalContent = {
  title: "Dezimalbrüche",

  read: {
    label: "Lesen",
    description:
      "Lerne die Grundlagen der Dezimalbrüche anhand einfacher Erklärungen und Beispiele.",
    sections: [
      {
        heading: "Was ist ein Dezimalbruch?",
        paragraphs: [
          "Ein Dezimalbruch ist eine Zahl mit einem Komma. Er stellt Bruchteile eines Ganzen dar.",
          "Die Stellen hinter dem Komma heißen Dezimalstellen.",
        ],
        notes: [
          "Die erste Stelle nach dem Komma steht für Zehntel.",
          "Die zweite Stelle nach dem Komma steht für Hundertstel.",
          "Die dritte Stelle nach dem Komma steht für Tausendstel.",
        ],
        calculation: "0,5 = 5/10 = 1/2",
      },
      {
        heading: "Stellenwerttafel",
        paragraphs: [
          "Bei Dezimalzahlen besitzt jede Ziffer einen bestimmten Stellenwert.",
          "Links vom Komma stehen die Einer, Zehner und Hunderter. Rechts vom Komma stehen die Zehntel, Hundertstel und Tausendstel.",
        ],
        calculation: "3,47 = 3 Einer + 4 Zehntel + 7 Hundertstel",
      },
      {
        heading: "Dezimalbrüche vergleichen",
        paragraphs: [
          "Beim Vergleichen von Dezimalzahlen werden zuerst die Stellen vor dem Komma betrachtet.",
          "Sind diese gleich, werden die Nachkommastellen von links nach rechts verglichen.",
        ],
        calculation: "2,35 < 2,41",
      },
      {
        heading: "Dezimalbrüche addieren",
        paragraphs: [
          "Beim Addieren von Dezimalzahlen werden die Zahlen so untereinander geschrieben, dass die Kommas genau untereinander stehen.",
          "Anschließend wird wie bei natürlichen Zahlen addiert.",
        ],
        calculation: "2,35 + 1,40 = 3,75",
      },
      {
        heading: "Dezimalbrüche subtrahieren",
        paragraphs: [
          "Auch beim Subtrahieren müssen die Kommas genau untereinander stehen.",
          "Fehlende Nachkommastellen können durch Nullen ergänzt werden.",
        ],
        calculation: "5,00 - 2,75 = 2,25",
      },
    ],
  },

  quiz: {
    label: "Quiz",
    description: "Prüfe dein Wissen zu Dezimalbrüchen.",
    questions: [
      {
        question: "Welche Ziffer steht bei 3,47 an der Zehntelstelle?",
        answers: ["3", "4", "7", "0"],
        correct: 1,
      },
      {
        question: "Welcher Bruch entspricht der Dezimalzahl 0,5?",
        answers: ["1/5", "1/2", "5/100", "2/5"],
        correct: 1,
      },
      {
        question: "Welche Zahl ist größer?",
        answers: [
          "2,35",
          "2,41",
          "Beide sind gleich groß",
          "Das kann man nicht bestimmen",
        ],
        correct: 1,
      },
      {
        question: "Wie lautet 1,25 + 2,50?",
        answers: ["3,75", "3,25", "2,75", "4,75"],
        correct: 0,
      },
    ],
  },

  steps: {
    label: "Schritt für Schritt",
    description:
      "Löse eine Aufgabe zur Addition von Dezimalbrüchen Schritt für Schritt.",
    task: "Berechne 2,35 + 1,4.",
    steps: [
      {
        heading: "Schritt 1: Zahlen untereinander schreiben",
        instruction: "Wie müssen die Zahlen angeordnet werden?",
        answers: [
          "Die Kommas stehen untereinander",
          "Die Zahlen werden ohne Komma geschrieben",
          "Die Nachkommastellen werden weggelassen",
        ],
        correct: 0,
      },
      {
        heading: "Schritt 2: Nachkommastellen ergänzen",
        instruction:
          "Wie kann 1,4 geschrieben werden, damit beide Zahlen gleich viele Nachkommastellen haben?",
        answers: ["1,04", "1,40", "1,400"],
        correct: 1,
      },
      {
        heading: "Schritt 3: Hundertstel addieren",
        instruction: "Wie lautet 5 Hundertstel plus 0 Hundertstel?",
        answers: ["0", "5", "10"],
        correct: 1,
      },
      {
        heading: "Schritt 4: Zehntel addieren",
        instruction: "Wie lautet 3 Zehntel plus 4 Zehntel?",
        answers: ["5 Zehntel", "6 Zehntel", "7 Zehntel"],
        correct: 2,
      },
      {
        heading: "Schritt 5: Einer addieren",
        instruction: "Wie lautet 2 Einer plus 1 Einer?",
        answers: ["2 Einer", "3 Einer", "4 Einer"],
        correct: 1,
      },
      {
        heading: "Schritt 6: Ergebnis bestimmen",
        instruction: "Wie lautet das vollständige Ergebnis?",
        answers: ["3,75", "3,57", "4,75"],
        correct: 0,
      },
    ],
    result: "2,35 + 1,4 = 3,75",
  },
};
