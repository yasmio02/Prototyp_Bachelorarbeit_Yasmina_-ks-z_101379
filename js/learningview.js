import { learningContent } from "./content/content-registry.js";
import { renderReading } from "./renderers/reading-renderer.js";
import { renderQuiz } from "./renderers/quiz-renderer.js";
import { renderSteps } from "./renderers/steps-renderer.js";
import { renderLabeling } from "./renderers/labeling-renderer.js";
import { renderGapText } from "./renderers/gaptext-renderer.js";
import { requestAiFeedback } from "./ai/ai-feedback.js";
import {
  addPoints,
  addPointsForPerfectScore,
  completeTopic,
  isTopicComplete,
} from "./progress/progress-manager.js";

const params = new URLSearchParams(window.location.search);

const subject = params.get("subject");
const grade = params.get("grade");
const topic = params.get("topic");
const type = params.get("type");
const topicId = `${subject}-${grade}-${topic}`;

const simplifyButton = document.getElementById("simplify-button");
const hintButton = document.getElementById("hint-button");
const resultCard = document.getElementById("ai-result-card");
const resultHeading = document.getElementById("ai-result-heading");
const responseText = document.getElementById("ai-response");
const categoryElement = document.getElementById("learning-category");
const titleElement = document.getElementById("topic-heading");
const typeElement = document.getElementById("learning-type");
const descriptionElement = document.getElementById("learning-description");
const contentArea = document.getElementById("content-area");

initializeLearningView();

function initializeLearningView() {
  const topicContent = learningContent?.[subject]?.[grade]?.[topic];
  const selectedContent = topicContent?.[type];

  if (!topicContent || !selectedContent) {
    showError("Für dieses Thema sind noch keine Inhalte vorhanden.");
    return;
  }

  categoryElement.textContent = `${getSubjectName(subject)} · ${grade}. Klasse`;
  titleElement.textContent = topicContent.title;
  typeElement.textContent = selectedContent.label;
  descriptionElement.textContent = selectedContent.description;

  switch (type) {
    case "read":
      renderReading(selectedContent, contentArea, handleReadingComplete);
      break;
    case "quiz":
      renderQuiz(selectedContent, contentArea, handleAnswer, (result) =>
        handleTaskComplete(result, "quiz", "Quiz"),
      );
      break;
    case "steps":
      renderSteps(selectedContent, contentArea, handleAnswer, (result) =>
        handleTaskComplete(result, "steps", "Aufgabe"),
      );
      break;
    case "labeling":
      renderLabeling(selectedContent, contentArea, (result) =>
        handleTaskComplete(result, "labeling", "Beschriftungsaufgabe"),
      );
      break;
    case "gaptext":
      renderGapText(selectedContent, contentArea, (result) =>
        handleTaskComplete(result, "gaptext", "Lückentext"),
      );
      break;
    default:
      showError("Die ausgewählte Lernart wurde nicht gefunden.");
  }
}

function handleTaskComplete(result, activityType, activityName) {
  /*Hinweis ausblenden nach aufabe*/
  hideSidebarFeedback();

  const percentage = Number(result.percentage);
  const awardedPoints = addPointsForPerfectScore(
    20,
    `${topicId}-${activityType}`,
    percentage,
  );

  if (percentage === 100) {
    checkTopicCompletion();
  }

  if (awardedPoints > 0) {
    updateSidebarFeedback(
      `Perfekt! Du hast ${activityName} mit 100 % abgeschlossen und 20 Punkte erhalten.`,
    );
  } else if (percentage === 100) {
    updateSidebarFeedback(
      `${activityName} wurde bereits mit 100 % abgeschlossen.`,
    );
  } else {
    updateSidebarFeedback(
      `Du hast ${percentage} % erreicht. Für Punkte musst du 100 % erreichen.`,
    );
  }

  const autoReturnTypes = ["labeling", "gaptext"];
  if (autoReturnTypes.includes(activityType)) {
    setTimeout(() => {
      window.location.href = document.referrer;
    }, 3000);
  }
}

async function handleReadingComplete() {
  const awardedPoints = addPoints(10, `${topicId}-read`);
  checkTopicCompletion();

  updateSidebarFeedback(
    awardedPoints > 0
      ? "Du hast das Kapitel abgeschlossen und 10 Punkte erhalten."
      : "Dieses Kapitel hast du bereits abgeschlossen.",
  );

  setTimeout(() => {
    goBackToPreviousPage();
  }, 3000);
}

function goBackToPreviousPage() {
  if (document.referrer && document.referrer !== window.location.href) {
    window.location.href = document.referrer;
  } else {
    window.history.back();
  }
}

async function handleAnswer(answerData) {
  /*Hinsweise wieder ausblenden nach abschluss der Frage*/
  hideSidebarFeedback();

  const { question, userAnswer, correctAnswer, isCorrect } = answerData;

  if (isCorrect) {
    return "Richtig beantwortet.";
  }

  if (type !== "steps") {
    showImmediateAnswerFeedback(isCorrect);
  }

  try {
    const feedback = await requestAiFeedback({
      action: "feedback",
      grade,
      subject: getSubjectName(subject),
      topic,
      question,
      userAnswer,
      correctAnswer,
    });

    if (type !== "steps") {
      const taskFeedback = document.getElementById("task-feedback");
      const aiFeedbackText = document.getElementById("ai-feedback-text");

      if (taskFeedback && aiFeedbackText) {
        taskFeedback.hidden = false;
        aiFeedbackText.textContent = feedback;
      }
    }

    return feedback;
  } catch (error) {
    console.error("KI-Feedback konnte nicht geladen werden:", error);
    return "Das KI-Feedback konnte gerade nicht geladen werden.";
  }
}

function updateSidebarFeedback(message, heading = "Feedback") {
  if (!resultCard || !responseText) {
    return;
  }

  resultCard.hidden = false;
  responseText.textContent = message;

  if (resultHeading) {
    resultHeading.textContent = heading;
  }
}

function hideSidebarFeedback() {
  if (!resultCard || !responseText) {
    return;
  }

  resultCard.hidden = true;
  responseText.textContent = "";
}

function getSubjectName(subjectKey) {
  const subjectNames = {
    math: "Mathematik",
    biology: "Biologie",
    english: "Englisch",
  };

  return subjectNames[subjectKey] ?? subjectKey;
}

function showError(message) {
  if (titleElement) {
    titleElement.textContent = "Inhalt nicht gefunden";
  }

  if (typeElement) {
    typeElement.textContent = "";
  }

  if (descriptionElement) {
    descriptionElement.textContent = "";
  }

  if (contentArea) {
    contentArea.innerHTML = `
      <div class="message-card error-message">
        <p>${message}</p>
      </div>
    `;
  }
}

async function loadAiHelp(action) {
  updateSidebarFeedback(
    "Leo denkt nach...",
    action === "hint" ? "Hinweis" : "Erklärung",
  );

  try {
    const currentTask = getCurrentTaskData();

    const feedback = await requestAiFeedback({
      action,
      grade,
      subject: getSubjectName(subject),
      topic: titleElement?.textContent || topic,
      question: currentTask.question,
      userAnswer: "",
      correctAnswer: currentTask.correctAnswer,
    });

    responseText.textContent = feedback;
  }  catch (error) {
  updateSidebarFeedback(
    error.message || "Die KI-Antwort konnte nicht geladen werden.",
    action === "hint" ? "Hinweis" : "Erklärung",
  );
    }
}

function getCurrentTaskData() {
  const question = document.querySelector("h2, h3")?.textContent?.trim();

  if (!question) {
    return {
      question: `Erkläre das aktuelle Lernthema "${titleElement?.textContent || topic}" verständlich.`,
      correctAnswer: "nicht angegeben",
    };
  }

  return {
    question,
    correctAnswer: "nicht angegeben",
  };
}

function checkTopicCompletion() {
  const topicContent = learningContent?.[subject]?.[grade]?.[topic];
  if (!topicContent) return;

  const requiredActivities = Object.keys(topicContent).filter((key) =>
    ["read", "quiz", "steps", "labeling", "gaptext"].includes(key),
  );

  if (isTopicComplete(topicId, requiredActivities)) {
    completeTopic(topicId);
  }
}

simplifyButton.addEventListener("click", () => {
  loadAiHelp("explain");
});

hintButton.addEventListener("click", () => {
  loadAiHelp("hint");
});

function showImmediateAnswerFeedback(isCorrect) {
  const taskFeedback = document.getElementById("task-feedback");
  const aiFeedbackText = document.getElementById("ai-feedback-text");

  if (!taskFeedback || !aiFeedbackText) {
    console.error("Der KI-Feedbackbereich wurde nicht gefunden.");
    return;
  }

  if (isCorrect) {
    taskFeedback.hidden = true;
    aiFeedbackText.textContent = "";
    return;
  }

  taskFeedback.hidden = false;
  aiFeedbackText.textContent = "Leo erstellt ein kurzes Feedback …";
}
