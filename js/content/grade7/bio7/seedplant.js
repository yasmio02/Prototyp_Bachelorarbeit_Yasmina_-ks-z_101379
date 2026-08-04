export const seedPlantContent = {
  title: "Der Aufbau der Samenpflanze",

  read: {
    label: "Lesen",
    description:
      "Lerne die wichtigsten Bestandteile einer Samenpflanze kennen.",
    sections: [
      {
        heading: "Die Wurzel",
        paragraphs: [
          "Die Wurzel verankert die Pflanze im Boden.",
          "Sie nimmt Wasser und Mineralstoffe aus dem Boden auf.",
        ],
      },
      {
        heading: "Die Sprossachse",
        paragraphs: [
          "Die Sprossachse trägt Blätter und Blüten.",
          "Sie transportiert Wasser und Nährstoffe innerhalb der Pflanze.",
        ],
      },
      {
        heading: "Die Blätter",
        paragraphs: [
          "In den Blättern findet hauptsächlich die Photosynthese statt.",
          "Über kleine Öffnungen können Gase aufgenommen und abgegeben werden.",
        ],
      },
      {
        heading: "Die Blüte",
        paragraphs: [
          "Die Blüte dient der Fortpflanzung der Pflanze.",
          "Nach der Befruchtung können Samen und Früchte entstehen.",
        ],
      },
    ],
  },

  quiz: {
    label: "Quiz",
    description: "Überprüfe dein Wissen über den Aufbau der Samenpflanze.",
    questions: [
      {
        question: "Welcher Pflanzenteil nimmt Wasser aus dem Boden auf?",
        answers: ["Die Blüte", "Die Wurzel", "Das Blatt"],
        correct: 1,
      },
      {
        question: "Wo findet hauptsächlich die Photosynthese statt?",
        answers: ["In den Blättern", "In der Wurzel", "Im Samen"],
        correct: 0,
      },
      {
        question: "Welche Aufgabe hat die Sprossachse?",
        answers: [
          "Sie trägt Blätter und Blüten.",
          "Sie bildet nur Samen.",
          "Sie nimmt ausschließlich Licht auf.",
        ],
        correct: 0,
      },
    ],
  },

  labeling: {
    label: "Bild zuordnen",
    description: "Ordne die Begriffe den Zahlen im Bild zu.",
    image: "/images/samenpflanze-schema.png",
    imageAlt: "Schema einer Samenpflanze",
    labels: ["Blüte", "Blatt", "Sprossachse", "Wurzel"],
    assignments: [
      {
        number: 1,
        correct: "Blüte",
      },
      {
        number: 2,
        correct: "Blatt",
      },
      {
        number: 3,
        correct: "Sprossachse",
      },
      {
        number: 4,
        correct: "Wurzel",
      },
    ],
  },
};
