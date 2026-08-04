function markCompletedTopics() {
  const completedTopics = JSON.parse(
    localStorage.getItem("lernassistent-completed-topics") || "[]",
  );

  document.querySelectorAll(".topic-link").forEach((link) => {
    const url = new URL(link.href, window.location.href);
    const subject = url.searchParams.get("subject");
    const grade = url.searchParams.get("grade");
    const topic = url.searchParams.get("topic");

    if (!subject || !grade || !topic) {
      return;
    }

    const topicId = `${subject}-${grade}-${topic}`;
    link.classList.toggle(
      "topic-completed",
      completedTopics.includes(topicId),
    );
  });
}

markCompletedTopics();
window.addEventListener("pageshow", markCompletedTopics);
