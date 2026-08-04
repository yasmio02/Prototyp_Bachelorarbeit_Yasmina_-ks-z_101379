export function renderQuiz(quizContent, contentArea, onAnswer, onComplete) {
  let currentQuestionIndex = 0;
  let score = 0;

  function showQuestion() {
    const currentQuestion = quizContent.questions[currentQuestionIndex];
    let answered = false;

    contentArea.innerHTML = `
      <article class="quiz-card">
        <p class="question-counter">
          Frage ${currentQuestionIndex + 1} von ${quizContent.questions.length}
        </p>
        <h2>${currentQuestion.question}</h2>
        <div id="quiz-answers" class="quiz-answers"></div>
        <p id="quiz-feedback" class="quiz-feedback" aria-live="polite"></p>
        <div id="task-feedback" class="task-feedback" hidden>
          <p id="ai-feedback-text" class="ai-feedback-text" aria-live="polite"></p>
        </div>
        <button id="next-question" class="primary-button" type="button" disabled>
          Nächste Frage
        </button>
      </article>
    `;

    const answersContainer = document.getElementById("quiz-answers");
    const quizFeedback = document.getElementById("quiz-feedback");
    const nextButton = document.getElementById("next-question");

    currentQuestion.answers.forEach((answer, answerIndex) => {
      const answerButton = document.createElement("button");
      answerButton.type = "button";
      answerButton.classList.add("quiz-answer");
      answerButton.textContent = answer;

      answerButton.addEventListener("click", async () => {
        if (answered) {
          return;
        }

        answered = true;

        const allButtons = answersContainer.querySelectorAll(".quiz-answer");
        allButtons.forEach((button) => {
          button.disabled = true;
        });

        const isCorrect = answerIndex === currentQuestion.correct;
        const correctAnswer = currentQuestion.answers[currentQuestion.correct];

        if (isCorrect) {
          answerButton.classList.add("is-correct");
          score += 1;
        } else {
          answerButton.classList.add("is-wrong");
        }

        quizFeedback.textContent = isCorrect
          ? "Richtig! Sehr gut."
          : "Oh, das ist leider noch nicht richtig.";

        nextButton.disabled = false;

        try {
          await onAnswer?.({
            question: currentQuestion.question,
            userAnswer: answer,
            correctAnswer,
            isCorrect,
          });
        } catch (error) {
          console.error(error);
        }
      });

      answersContainer.appendChild(answerButton);
    });

    nextButton.addEventListener("click", () => {
      currentQuestionIndex += 1;

      if (currentQuestionIndex < quizContent.questions.length) {
        showQuestion();
      } else {
        showResult();
      }
    });
  }

  async function showResult() {
    const percentage = Math.round((score / quizContent.questions.length) * 100);

    contentArea.innerHTML = `
      <article class="result-card">
        <div class="result-icon">🎉</div>
        <h2>Quiz abgeschlossen</h2>
        <p>
          Du hast <strong>${score} von ${quizContent.questions.length}</strong>
          Fragen richtig beantwortet.
        </p>
        <p class="result-percentage">${percentage} %</p>
        <button id="restart-quiz" class="primary-button" type="button">
          Quiz wiederholen
        </button>
      </article>
    `;

    await onComplete?.({
      score,
      total: quizContent.questions.length,
      percentage,
    });

    document.getElementById("restart-quiz")?.addEventListener("click", () => {
      currentQuestionIndex = 0;
      score = 0;
      showQuestion();
    });
  }

  showQuestion();
}
