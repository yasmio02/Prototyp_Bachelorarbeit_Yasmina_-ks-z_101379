export function renderGapText(content, container, onComplete) {
  container.innerHTML = "";

  const form = document.createElement("div");
  form.classList.add("gaptext-form");

  content.sentences.forEach((sentence, sentenceIndex) => {
    const row = document.createElement("article");
    row.classList.add("gaptext-row");

    const sentenceNumber = document.createElement("p");
    sentenceNumber.classList.add("gaptext-number");
    sentenceNumber.textContent = `Satz ${sentenceIndex + 1}`;

    const sentenceContainer = document.createElement("p");
    sentenceContainer.classList.add("gaptext-sentence");

    const sentenceParts = sentence.text.split("___");

    let gapInput = null;

    sentenceParts.forEach((part, partIndex) => {
      const text = document.createTextNode(part);
      sentenceContainer.appendChild(text);

      if (partIndex < sentenceParts.length - 1) {
        const input = document.createElement("input");
        input.type = "text";
        input.readOnly = true;
        input.classList.add("gaptext-input");
        input.dataset.correct = sentence.answers[partIndex];
        input.setAttribute(
          "aria-label",
          `Lücke ${partIndex + 1} in Satz ${sentenceIndex + 1}`,
        );

        gapInput = input;
        sentenceContainer.appendChild(input);
      }
    });

    const optionContainer = document.createElement("div");
    optionContainer.classList.add("gaptext-options");

    sentence.options.forEach((option) => {
      const optionButton = document.createElement("button");
      optionButton.type = "button";
      optionButton.classList.add("gaptext-option");
      optionButton.textContent = option;
      optionButton.setAttribute("aria-pressed", "false");

      optionButton.addEventListener("click", () => {
        if (!gapInput) {
          return;
        }

        gapInput.value = option;
        gapInput.classList.remove("answer-correct", "answer-wrong");

        const optionButtons =
          optionContainer.querySelectorAll(".gaptext-option");

        optionButtons.forEach((button) => {
          button.classList.remove("gaptext-option-selected");
          button.setAttribute("aria-pressed", "false");
        });

        optionButton.classList.add("gaptext-option-selected");
        optionButton.setAttribute("aria-pressed", "true");
      });

      optionContainer.appendChild(optionButton);
    });

    row.appendChild(sentenceNumber);
    row.appendChild(sentenceContainer);
    row.appendChild(optionContainer);
    form.appendChild(row);
  });

  const checkButton = document.createElement("button");
  checkButton.type = "button";
  checkButton.classList.add("primary-button");
  checkButton.textContent = "Überprüfen";

  const feedback = document.createElement("p");
  feedback.classList.add("gaptext-feedback");
  feedback.setAttribute("aria-live", "polite");

  checkButton.addEventListener("click", async () => {
    const inputs = form.querySelectorAll(".gaptext-input");
    let correctAnswers = 0;
    let emptyAnswers = 0;

    inputs.forEach((input) => {
      input.classList.remove("answer-correct", "answer-wrong");

      const enteredAnswer = normalizeAnswer(input.value);
      const correctAnswer = normalizeAnswer(input.dataset.correct);

      if (!enteredAnswer) {
        emptyAnswers += 1;
        input.classList.add("answer-wrong");
        return;
      }

      if (enteredAnswer === correctAnswer) {
        correctAnswers += 1;
        input.classList.add("answer-correct");
      } else {
        input.classList.add("answer-wrong");
      }
    });

    if (correctAnswers === inputs.length) {
      feedback.textContent = "Sehr gut! Alle Lücken sind richtig ausgefüllt.";
      checkButton.disabled = true;
      checkButton.textContent = "✓ Lerneinheit abgeschlossen";

      inputs.forEach((input) => {
        input.disabled = true;
      });

      const optionButtons = form.querySelectorAll(".gaptext-option");
      optionButtons.forEach((button) => {
        button.disabled = true;
      });

      const percentage = Math.round((correctAnswers / inputs.length) * 100);

      await onComplete?.({
        score: correctAnswers,
        total: inputs.length,
        percentage,
      });
      return;
    }

    if (emptyAnswers > 0) {
      feedback.textContent = `Bitte fülle zuerst alle Lücken aus. ${correctAnswers} von ${inputs.length} Antworten sind bisher richtig.`;
    } else {
      feedback.textContent = `${correctAnswers} von ${inputs.length} Lücken sind richtig. Versuche es noch einmal.`;
    }

    const firstWrongInput = form.querySelector(".answer-wrong");
    firstWrongInput?.focus();
  });

  container.appendChild(form);
  container.appendChild(checkButton);
  container.appendChild(feedback);
}

function normalizeAnswer(answer) {
  return String(answer ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}
