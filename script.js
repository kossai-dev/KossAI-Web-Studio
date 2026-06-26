const menu = document.getElementById("menu");
const menuToggle = document.getElementById("menuToggle");
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");
const WEB3FORMS_ACCESS_KEY = "2ef4578b-36f9-4743-b8ba-11d9d2d3f923";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => menu.classList.toggle("open"));
}

document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => menu?.classList.remove("open"));
});

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const activity = document.getElementById("projectType").value.trim();
    const message = document.getElementById("projectMessage").value.trim();

    if (!name || !phone || !activity) {
      formMsg.textContent = "Veuillez compléter votre nom, votre téléphone et votre activité.";
      return;
    }

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: "Nouvelle demande de site web - KossAI Web Studio",
      from_name: "KossAI Web Studio",
      "Nom complet": name,
      "Téléphone / WhatsApp": phone,
      "Activité": activity,
      "Message": message || "Non précisé",
      "Source": "Formulaire du site KossAI Web Studio"
    };

    try {
      formMsg.textContent = "Envoi de votre demande...";
      if (submitButton) submitButton.disabled = true;

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        form.reset();
        formMsg.textContent = "Votre demande a bien été envoyée. Nous vous répondrons rapidement.";
      } else {
        throw new Error(result.message || "Erreur d’envoi");
      }
    } catch (error) {
      formMsg.textContent = "L’envoi a échoué. Veuillez réessayer ou nous contacter par téléphone.";
      console.error("Erreur Web3Forms:", error);
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.addEventListener("contextmenu", (event) => event.preventDefault());

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if ((event.ctrlKey || event.metaKey) && ["c", "u", "s"].includes(key)) {
    event.preventDefault();
  }
});
