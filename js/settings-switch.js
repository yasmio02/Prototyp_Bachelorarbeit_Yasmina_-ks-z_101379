document.querySelectorAll(".option-group").forEach((group) => {
  group.addEventListener("click", (e) => {
    const btn = e.target.closest(".option");
    if (!btn) return;

    group
      .querySelectorAll(".option")
      .forEach((o) => o.classList.remove("is-selected"));
    btn.classList.add("is-selected");
  });
});
