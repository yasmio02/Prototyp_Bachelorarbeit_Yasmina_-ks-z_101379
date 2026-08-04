export function renderReading(readingContent, contentArea, onComplete) {
  contentArea.innerHTML = "";

  readingContent.sections.forEach((section) => {
    const article = document.createElement("article");
    article.classList.add("reading-card");

    const heading = document.createElement("h2");
    heading.textContent = section.heading;
    article.appendChild(heading);

    section.paragraphs?.forEach((text) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      article.appendChild(paragraph);
    });

    if (section.fraction) {
      article.appendChild(
        createFraction(
          section.fraction.numerator,
          section.fraction.denominator,
        ),
      );
    }

    if (section.calculation) {
      const calculation = document.createElement("div");
      calculation.classList.add("calculation-box");
      calculation.textContent = section.calculation;
      article.appendChild(calculation);
    }

    if (section.notes?.length) {
      const list = document.createElement("ul");
      list.classList.add("learning-notes");

      section.notes.forEach((noteText) => {
        const listItem = document.createElement("li");
        listItem.textContent = noteText;
        list.appendChild(listItem);
      });

      article.appendChild(list);
    }

    contentArea.appendChild(article);
  });

  const completeButton = document.createElement("button");
  completeButton.type = "button";
  completeButton.classList.add("primary-button");
  completeButton.textContent = "Lerneinheit abschließen";

  completeButton.addEventListener("click", async () => {
    completeButton.disabled = true;
    completeButton.textContent = "✓ Lerneinheit abgeschlossen";
    await onComplete?.();
  });

  contentArea.appendChild(completeButton);
}

function createFraction(numerator, denominator) {
  const fraction = document.createElement("div");
  fraction.classList.add("fraction-example");

  fraction.innerHTML = `
    <span class="fraction-numerator">${numerator}</span>
    <span class="fraction-line"></span>
    <span class="fraction-denominator">${denominator}</span>
  `;

  return fraction;
}
