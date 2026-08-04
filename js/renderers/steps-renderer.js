export function renderSteps(stepContent, contentArea, onAnswer, onComplete) {
  let currentStepIndex = 0;
  let score = 0;

  function showStep() {
    const currentStep = stepContent.steps[currentStepIndex];
    let answered = false;

    contentArea.innerHTML = `
      <article class="step-card">
        <div class="step-progress">
          <span>Schritt ${currentStepIndex + 1} von ${stepContent.steps.length}</span>
          <progress value="${currentStepIndex + 1}" max="${stepContent.steps.length}"></progress>
        </div>
        <div class="task-box">
          <span>Aufgabe</span>
          <strong>${stepContent.task}</strong>
        </div>
        <h2>${currentStep.heading}</h2>
        <p>${currentStep.instruction}</p>
        <div id="step-answers" class="step-answers"></div>
        <p id="step-feedback" class="step-feedback" aria-live="polite"></p>
        <p id="step-ai-feedback" class="step-ai-feedback" aria-live="polite"></p>
        <button id="next-step" class="primary-button" type="button" disabled>
          Weiter
        </button>
      </article>
    `;

    const answerContainer = document.getElementById("step-answers");
    const stepFeedback = document.getElementById("step-feedback");
    const stepAiFeedback = document.getElementById("step-ai-feedback");
    const nextButton = document.getElementById("next-step");

    currentStep.answers.forEach((answer, answerIndex) => {
      const answerButton = document.createElement("button");
      answerButton.type = "button";
      answerButton.classList.add("step-answer");
      answerButton.textContent = answer;

      answerButton.addEventListener("click", async () => {
        if (answered) {
          return;
        }

        answered = true;

        const allButtons = answerContainer.querySelectorAll(".step-answer");
        allButtons.forEach((button) => {
          button.disabled = true;
        });

        const isCorrect = answerIndex === currentStep.correct;
        const correctAnswer = currentStep.answers[currentStep.correct];

        if (isCorrect) {
          score += 1;
          answerButton.classList.add("is-correct");
          stepFeedback.textContent = "Richtig! Sehr gut.";
          stepAiFeedback.textContent = "";
        } else {
          answerButton.classList.add("is-wrong");
          stepFeedback.textContent = "Oh, das ist leider noch nicht richtig.";
          stepAiFeedback.textContent = "Leo erstellt ein kurzes Feedback …";
        }

        nextButton.disabled = false;

        try {
          const feedback = await onAnswer?.({
            question: `${stepContent.task}: ${currentStep.heading}. ${currentStep.instruction}`,
            userAnswer: answer,
            correctAnswer,
            isCorrect,
          });

          if (!isCorrect && feedback) {
            stepAiFeedback.textContent = feedback;
          }
        } catch (error) {
          console.error("KI-Feedback konnte nicht geladen werden:", error);

          if (!isCorrect) {
            stepFeedback.textContent =
              "Das Feedback konnte gerade nicht geladen werden.";
          }
        }
      });

      answerContainer.appendChild(answerButton);
    });

    nextButton.addEventListener("click", () => {
      currentStepIndex += 1;

      if (currentStepIndex < stepContent.steps.length) {
        showStep();
      } else {
        showResult();
      }
    });
  }

  async function showResult() {
    const total = stepContent.steps.length;
    const percentage = Math.round((score / total) * 100);

    contentArea.innerHTML = `
      <article class="result-card">
        <div class="result-icon">✓</div>
        <h2>Aufgabe abgeschlossen!</h2>
        <p>
          Du hast <strong>${score} von ${total}</strong> Schritten richtig beantwortet.
        </p>
        <p class="result-percentage">${percentage} %</p>
        <div class="calculation-box">${stepContent.result}</div>
        <button id="restart-steps" class="primary-button" type="button">
          Aufgabe wiederholen
        </button>
      </article>
    `;

    try {
      await onComplete?.({
        task: stepContent.task,
        result: stepContent.result,
        score,
        total,
        percentage,
      });
    } catch (error) {
      console.error(error);
    }

    document.getElementById("restart-steps")?.addEventListener("click", () => {
      currentStepIndex = 0;
      score = 0;
      showStep();
    });
  }

  showStep();
}
