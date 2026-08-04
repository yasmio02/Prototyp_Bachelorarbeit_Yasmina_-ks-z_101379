export function renderLabeling(content, container, onComplete) {
  container.innerHTML = "";

  const image = document.createElement("img");
  image.src = content.image;
  image.alt = content.imageAlt || "Beschriftungsbild";
  image.classList.add("labeling-image");

  const form = document.createElement("div");
  form.classList.add("labeling-form");

  content.assignments.forEach((assignment) => {
    const row = document.createElement("div");
    row.classList.add("labeling-row");

    const label = document.createElement("label");
    label.textContent = `Nummer ${assignment.number}:`;

    const select = document.createElement("select");
    select.dataset.correct = assignment.correct;

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Begriff auswählen";
    select.appendChild(placeholder);

    content.labels.forEach((word) => {
      const option = document.createElement("option");
      option.value = word;
      option.textContent = word;
      select.appendChild(option);
    });

    row.appendChild(label);
    row.appendChild(select);
    form.appendChild(row);
  });

  const checkButton = document.createElement("button");
  checkButton.type = "button";
  checkButton.textContent = "Überprüfen";
  checkButton.classList.add("primary-button");

  const feedback = document.createElement("p");
  feedback.classList.add("labeling-feedback");

  checkButton.addEventListener("click", async () => {
    const selects = form.querySelectorAll("select");
    let correctAnswers = 0;

    selects.forEach((select) => {
      select.classList.remove("answer-correct", "answer-wrong");

      if (select.value === select.dataset.correct) {
        correctAnswers += 1;
        select.classList.add("answer-correct");
      } else {
        select.classList.add("answer-wrong");
      }
    });

    const percentage = Math.round((correctAnswers / selects.length) * 100);

    if (correctAnswers === selects.length) {
      feedback.textContent = "Sehr gut! Alle Begriffe sind richtig zugeordnet.";
      checkButton.disabled = true;
      checkButton.textContent = "✓ Lerneinheit abgeschlossen";

      selects.forEach((select) => {
        select.disabled = true;
      });

      await onComplete?.({
        score: correctAnswers,
        total: selects.length,
        percentage,
      });
      return;
    }

    feedback.textContent = `${correctAnswers} von ${selects.length} Zuordnungen sind richtig.`;
  });

  container.appendChild(image);
  container.appendChild(form);
  container.appendChild(checkButton);
  container.appendChild(feedback);
}
