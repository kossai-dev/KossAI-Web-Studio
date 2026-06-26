document.querySelectorAll(".reserve-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const form = button.closest("form");
    const message = form.querySelector(".demo-msg");
    message.textContent = "Demande enregistrée en démonstration ✅";
    form.reset();
  });
});

document.addEventListener("contextmenu", (event) => event.preventDefault());

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if ((event.ctrlKey || event.metaKey) && ["c", "u", "s"].includes(key)) {
    event.preventDefault();
  }
});
