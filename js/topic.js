const params = new URLSearchParams(window.location.search);

const subject = params.get("subject");
const grade = params.get("grade");
const topic = params.get("topic");

const topicHeading = document.querySelector("#topic-heading");
const topicCategory = document.querySelector("#topic-category");

const readLink = document.querySelector("#read-link");
const quizLink = document.querySelector("#quiz-link");
const stepsLink = document.querySelector("#steps-link");
const labelingLink = document.querySelector("#labeling-link");
const backLink = document.querySelector("#back-link");
const gapTextLink = document.querySelector("#gaptext-link");

const topicNames = {
  bruchrechnung: "Bruchrechnung",
  dezimalbrueche: "Dezimalbrüche",
  ganzezahlen: "Ganze Zahlen",
  winkel: "Winkel",
  photosynthese: "Photosynthese",
  samenpflanze: "Der Aufbau der Samenpflanze",
  indirectSpeech: "Indirekte Rede",
  ifClauses: "If-Sätze Typ 1 und Typ 2",
};

const subjectNames = {
  math: "Mathematik",
  english: "Englisch",
  biology: "Biologie",
};

function initializeTopicPage() {
  if (!subject || !grade || !topic) {
    showError("Das Thema konnte nicht geladen werden.");
    return;
  }

  const topicName = topicNames[topic] ?? topic;
  const subjectName = subjectNames[subject] ?? subject;

  topicHeading.textContent = topicName;
  topicCategory.textContent = `${subjectName} · ${grade}. Klasse`;

  const learningViewPath = `/learning-site/learningview.html?subject=${encodeURIComponent(subject)}&grade=${encodeURIComponent(grade)}&topic=${encodeURIComponent(topic)}`;

  if (readLink) {
    readLink.href = `${learningViewPath}&type=read`;
  }

  if (quizLink) {
    quizLink.href = `${learningViewPath}&type=quiz`;
  }

  if (stepsLink) {
    stepsLink.href = `${learningViewPath}&type=steps`;
  }

  if (labelingLink) {
    labelingLink.href = `${learningViewPath}&type=labeling`;
  }

  if (gapTextLink) {
    gapTextLink.href = `${learningViewPath}&type=gaptext`;
  }

  if (backLink) {
    backLink.href = getSubjectPagePath(subject, grade);
  }
}

function getSubjectPagePath(subject, grade) {
  if (subject === "math") {
    return `/learning-site/rank-${grade}/math${grade}.html`;
  }

  if (subject === "english") {
    if (grade === "6") {
      return "/learning-site/rank-6/english6.html";
    }
    return `/learning-site/rank-${grade}/eng${grade}.html`;
  }

  if (subject === "biology") {
    if (grade === "6") {
      return "/learning-site/rank-6/biologie6.html";
    }
    return `/learning-site/rank-${grade}/bio${grade}.html`;
  }

  return "javascript:history.back()";
}

function showError(message) {
  if (topicHeading) {
    topicHeading.textContent = "Fehler";
  }

  if (topicCategory) {
    topicCategory.textContent = "";
  }

  const options = document.querySelector(".learning-type-options");
  if (options) {
    options.innerHTML = `<p>${message}</p>`;
  }
}

initializeTopicPage();

window.addEventListener("pageshow", () => {
  markCompletedActivities();
});

/*grün wird die karte wenn sie vollständig bearbeitet wurde*/
function markCompletedActivities() {
  const completed = JSON.parse(
    localStorage.getItem("lernassistent-completed") || "[]",
  );

  [readLink, quizLink, stepsLink, labelingLink, gapTextLink].forEach(
    (link) => {
      if (!link) {
        return;
      }

      const type = new URL(link.href).searchParams.get("type");
      const activityId = `${subject}-${grade}-${topic}-${type}`;

      if (completed.includes(activityId)) {
        link.classList.add("topic-completed");
      }
    },
  );
}
markCompletedActivities();
