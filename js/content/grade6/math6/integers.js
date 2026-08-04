export const integersContent = {
  title: "Ganze Zahlen",

  read: {
    label: "Lesen",
    description:
      "Lerne die Grundlagen zu ganzen Zahlen anhand einfacher Erklärungen und Beispiele.",
    sections: [
      {
        heading: "Was sind ganze Zahlen?",
        paragraphs: [
          "Zu den ganzen Zahlen gehören positive Zahlen, negative Zahlen und die Zahl null.",
          "Positive Zahlen sind größer als null. Negative Zahlen sind kleiner als null.",
        ],
        notes: [
          "Positive Zahlen können mit einem Pluszeichen geschrieben werden, zum Beispiel +4.",
          "Negative Zahlen werden mit einem Minuszeichen geschrieben, zum Beispiel -4.",
          "Die Zahl 0 ist weder positiv noch negativ.",
        ],
        calculation: "..., -3, -2, -1, 0, 1, 2, 3, ...",
      },
      {
        heading: "Ganze Zahlen auf dem Zahlenstrahl",
        paragraphs: [
          "Ganze Zahlen können auf einem Zahlenstrahl dargestellt werden.",
          "Je weiter rechts eine Zahl liegt, desto größer ist sie. Je weiter links sie liegt, desto kleiner ist sie.",
        ],
        calculation: "-5 < -2 < 0 < 3 < 6",
      },
      {
        heading: "Ganze Zahlen vergleichen",
        paragraphs: [
          "Positive Zahlen sind immer größer als negative Zahlen.",
          "Bei zwei negativen Zahlen ist die Zahl größer, die näher an der null liegt.",
        ],
        calculation: "-3 > -7",
      },
      {
        heading: "Ganze Zahlen addieren",
        paragraphs: [
          "Beim Addieren einer positiven Zahl bewegt man sich auf dem Zahlenstrahl nach rechts.",
          "Beim Addieren einer negativen Zahl bewegt man sich auf dem Zahlenstrahl nach links.",
        ],
        calculation: "-2 + 5 = 3",
      },
      {
        heading: "Ganze Zahlen subtrahieren",
        paragraphs: [
          "Beim Subtrahieren einer positiven Zahl bewegt man sich auf dem Zahlenstrahl nach links.",
          "Das Subtrahieren einer negativen Zahl entspricht dem Addieren der entsprechenden positiven Zahl.",
        ],
        calculation: "3 - (-2) = 3 + 2 = 5",
      },
    ],
  },

  quiz: {
    label: "Quiz",
    description: "Prüfe dein Wissen zu ganzen Zahlen.",
    questions: [
      {
        question: "Welche Zahl ist eine negative ganze Zahl?",
        answers: ["4", "0", "-3", "2,5"],
        correct: 2,
      },
      {
        question: "Welche Zahl ist größer?",
        answers: [
          "-7",
          "-3",
          "Beide sind gleich groß",
          "Das kann man nicht bestimmen",
        ],
        correct: 1,
      },
      {
        question: "Wie lautet -2 + 5?",
        answers: ["-7", "-3", "3", "7"],
        correct: 2,
      },
      {
        question: "Wie lautet 3 - (-2)?",
        answers: ["1", "-1", "5", "-5"],
        correct: 2,
      },
    ],
  },

  steps: {
    label: "Schritt für Schritt",
    description: "Löse eine Aufgabe mit ganzen Zahlen Schritt für Schritt.",
    task: "Berechne -4 + 7.",
    steps: [
      {
        heading: "Schritt 1: Startzahl bestimmen",
        instruction: "Bei welcher Zahl beginnt die Rechnung?",
        answers: ["-4", "4", "7"],
        correct: 0,
      },
      {
        heading: "Schritt 2: Rechenzeichen beachten",
        instruction:
          "In welche Richtung bewegt man sich bei +7 auf dem Zahlenstrahl?",
        answers: ["Nach links", "Nach rechts", "Man bleibt stehen"],
        correct: 1,
      },
      {
        heading: "Schritt 3: Schritte zählen",
        instruction: "Wie viele Schritte bewegt man sich nach rechts?",
        answers: ["4", "7", "11"],
        correct: 1,
      },
      {
        heading: "Schritt 4: Zwischenwerte bestimmen",
        instruction: "Welche Zahl erreicht man nach vier Schritten von -4 aus?",
        answers: ["-8", "0", "4"],
        correct: 1,
      },
      {
        heading: "Schritt 5: Ergebnis bestimmen",
        instruction:
          "Welche Zahl erreicht man nach insgesamt sieben Schritten?",
        answers: ["-3", "3", "11"],
        correct: 1,
      },
    ],
    result: "-4 + 7 = 3",
  },
};
