export const photosynthesisContent = {
  title: "Photosynthese",

  read: {
    label: "Lesen",
    description:
      "Lerne, wie Pflanzen mithilfe von Licht ihre eigene Nahrung herstellen.",
    sections: [
      {
        heading: "Was ist Photosynthese?",
        paragraphs: [
          "Photosynthese ist ein Vorgang, bei dem Pflanzen Zucker und Sauerstoff herstellen.",
          "Dafür benötigen sie Wasser, Kohlenstoffdioxid und Sonnenlicht.",
        ],
      },
      {
        heading: "Was benötigt die Pflanze?",
        paragraphs: [
          "Die Wurzeln nehmen Wasser aus dem Boden auf.",
          "Über die Blätter nimmt die Pflanze Kohlenstoffdioxid aus der Luft auf.",
          "Das Sonnenlicht liefert die notwendige Energie.",
        ],
        notes: [
          "Wasser kommt aus dem Boden.",
          "Kohlenstoffdioxid kommt aus der Luft.",
          "Licht kommt von der Sonne.",
        ],
      },
      {
        heading: "Was entsteht bei der Photosynthese?",
        paragraphs: [
          "Die Pflanze stellt Traubenzucker her. Dieser dient ihr als Nahrung und Energiespeicher.",
          "Zusätzlich entsteht Sauerstoff, der über die Blätter an die Luft abgegeben wird.",
        ],
      },
      {
        heading: "Die vereinfachte Reaktionsgleichung",
        paragraphs: [
          "Aus Wasser und Kohlenstoffdioxid entstehen mithilfe von Licht Traubenzucker und Sauerstoff.",
        ],
        calculation:
          "Wasser + Kohlenstoffdioxid + Licht → Traubenzucker + Sauerstoff",
      },
    ],
  },

  quiz: {
    label: "Quiz",
    description: "Prüfe dein Wissen zur Photosynthese.",
    questions: [
      {
        question: "Was benötigt eine Pflanze für die Photosynthese?",
        answers: [
          "Wasser, Kohlenstoffdioxid und Licht",
          "Sauerstoff und Zucker",
          "Nur Wasser",
          "Nur Erde",
        ],
        correct: 0,
      },
      {
        question: "Welcher Teil der Pflanze nimmt Wasser auf?",
        answers: ["Die Blüte", "Die Wurzel", "Das Blatt", "Die Frucht"],
        correct: 1,
      },
      {
        question:
          "Welcher Stoff wird bei der Photosynthese an die Luft abgegeben?",
        answers: ["Wasser", "Erde", "Sauerstoff", "Zucker"],
        correct: 2,
      },
      {
        question: "Wozu benötigt die Pflanze Sonnenlicht?",
        answers: [
          "Als Energiequelle",
          "Als Wasserquelle",
          "Als Boden",
          "Als Sauerstoffspeicher",
        ],
        correct: 0,
      },
    ],
  },

  labeling: {
    label: "Bild zuordnen",
    description: "Ordne die Begriffe den Zahlen im Bild zu.",
    image: "/images/photosynthese-schema.png",
    imageAlt: "Schema der Photosynthese",
    labels: ["Sonnenlicht", "Wasser", "Kohlenstoffdioxid", "Sauerstoff"],
    assignments: [
      {
        number: 1,
        correct: "Sonnenlicht",
      },
      {
        number: 2,
        correct: "Wasser",
      },
      {
        number: 3,
        correct: "Kohlenstoffdioxid",
      },
      {
        number: 4,
        correct: "Sauerstoff",
      },
    ],
  },
};
