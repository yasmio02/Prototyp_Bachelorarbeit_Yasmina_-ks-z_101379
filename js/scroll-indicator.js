const indicator = document.querySelector(".scroll-indicator");

window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    indicator.style.opacity = "0";
  } else {
    indicator.style.opacity = "1";
  }
});
