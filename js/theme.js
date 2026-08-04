const THEME_KEY = "lernassistent-theme";
const THEME_CLASSES = [
  "theme-purple-blue",
  "theme-orange-pink",
  "theme-green-blue",
];

function applyTheme(theme) {
  document.documentElement.classList.remove(...THEME_CLASSES);
  document.documentElement.classList.add(theme);

  document.querySelectorAll("[data-theme]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.theme === theme);
  });
}

function loadTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "theme-purple-blue";
  applyTheme(savedTheme);
}

function initializeThemeButtons() {
  const themeButtons = document.querySelectorAll("[data-theme]");

  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedTheme = button.dataset.theme;
      localStorage.setItem(THEME_KEY, selectedTheme);
      applyTheme(selectedTheme);
    });
  });
}

function initializeTheme() {
  loadTheme();
  initializeThemeButtons();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeTheme);
} else {
  initializeTheme();
}

/*
  Wird auch ausgeführt, wenn eine Seite
  über den Zurück-Button wieder angezeigt wird.
*/
window.addEventListener("pageshow", loadTheme);
