const GRADE_KEY = "lernassistent-grade";

const completedTopics = JSON.parse(
  localStorage.getItem("lernassistent-completed-topics") || "[]",
);

const totalTopics = {
  6: {
    math: 10,
    english: 10,
    biology: 17,
  },
  7: {
    math: 8,
    english: 15,
    biology: 9,
  },
  8: {
    math: 15,
    english: 11,
    biology: 10,
  },
};

let selectedGrade = Number(localStorage.getItem(GRADE_KEY)) || 7;

const gradeButtons = document.querySelectorAll("#class-options [data-grade]");

gradeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedGrade = Number(button.dataset.grade);
    localStorage.setItem(GRADE_KEY, selectedGrade);

    updateGradeDisplay();
    updateAllProgress();
  });
});

function updateGradeDisplay() {
  gradeButtons.forEach((button) => {
    const isSelected = Number(button.dataset.grade) === selectedGrade;
    button.classList.toggle("is-selected", isSelected);
  });

  const profileGrade = document.getElementById("profile-grade");
  if (profileGrade) {
    profileGrade.textContent = `${selectedGrade}. Klasse`;
  }
}

function updateAllProgress() {
  updateSubjectProgress("math", "mathclass", "math-percent");
  updateSubjectProgress("biology", "bioclass", "bio-percent");
  updateSubjectProgress("english", "englischclass", "english-percent");
}

function updateSubjectProgress(subject, progressId, percentId) {
  const completedCount = completedTopics.filter((topic) =>
    topic.startsWith(`${subject}-${selectedGrade}-`),
  ).length;

  const total = totalTopics[selectedGrade][subject];
  const percentage = Math.round((completedCount / total) * 100);

  const progressElement = document.getElementById(progressId);
  const percentElement = document.getElementById(percentId);

  if (progressElement) {
    progressElement.value = percentage;
  }

  if (percentElement) {
    percentElement.textContent = `${percentage}%`;
  }
}

updateGradeDisplay();
updateAllProgress();
