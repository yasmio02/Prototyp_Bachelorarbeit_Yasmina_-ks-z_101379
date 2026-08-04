const POINTS_KEY = "lernassistent-points";
const ACTIVITIES_KEY = "lernassistent-completed";
const TOPICS_KEY = "lernassistent-completed-topics";
const POINTS_PER_LEVEL = 100;

function getArray(key) {
  return JSON.parse(localStorage.getItem(key) || "[]");
}

export function getPoints() {
  return Number(localStorage.getItem(POINTS_KEY)) || 0;
}

export function addPoints(points, activityId) {
  const completed = getArray(ACTIVITIES_KEY);

  if (activityId && completed.includes(activityId)) {
    return 0;
  }

  localStorage.setItem(POINTS_KEY, getPoints() + points);

  if (activityId) {
    completed.push(activityId);
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(completed));
  }

  updateProgressDisplay();
  return points;
}

export function addPointsForPerfectScore(points, activityId, percentage) {
  if (Number(percentage) !== 100) {
    return 0;
  }

  return addPoints(points, activityId);
}

export function completeTopic(topicId) {
  const topics = getArray(TOPICS_KEY);

  if (topics.includes(topicId)) {
    return;
  }

  topics.push(topicId);
  localStorage.setItem(TOPICS_KEY, JSON.stringify(topics));
  updateProgressDisplay();
}

export function isTopicComplete(topicId, requiredActivities) {
  const completed = getArray(ACTIVITIES_KEY);

  return requiredActivities.every((activity) =>
    completed.includes(`${topicId}-${activity}`),
  );
}

export function updateProgressDisplay() {
  const points = getPoints();
  const level = Math.floor(points / POINTS_PER_LEVEL) + 1;
  const progressValue = points % POINTS_PER_LEVEL;
  const topics = getArray(TOPICS_KEY);

  const elements = {
    levelLabel: document.getElementById("level-label"),
    levelProgress: document.getElementById("level-progress"),
    totalPoints: document.getElementById("total-points"),
    profileLevel: document.getElementById("profile-level"),
    completedTopics: document.getElementById("completed-topics"),
  };

  if (elements.levelLabel) {
    elements.levelLabel.textContent = `Level ${level}`;
  }

  if (elements.levelProgress) {
    elements.levelProgress.max = POINTS_PER_LEVEL;
    elements.levelProgress.value = progressValue;
  }

  if (elements.totalPoints) {
    elements.totalPoints.textContent = points;
  }

  if (elements.profileLevel) {
    elements.profileLevel.textContent = level;
  }

  if (elements.completedTopics) {
    elements.completedTopics.textContent = topics.length;
  }
}
