const regionSelect = document.querySelector("#region");
const modelSelect = document.querySelector("#model");
const topicSelect = document.querySelector("#topic");
const findButton = document.querySelector("#find-guides");
const formError = document.querySelector("#form-error");
const results = document.querySelector("#results");
const guideGrid = document.querySelector("#guide-grid");
const officialSupport = document.querySelector("#official-support");
const manufacturerLink = document.querySelector("#manufacturer-link");
const headerNav = document.querySelector(".header-nav");
const menuToggle = document.querySelector(".menu-toggle");

const manufacturers = {
  hp: { name: "HP", url: "https://support.hp.com/fr-fr" },
  lenovo: { name: "Lenovo", url: "https://support.lenovo.com/fr/fr/" },
  dell: { name: "Dell", url: "https://www.dell.com/support/home/fr-fr" },
  acer: { name: "Acer", url: "https://www.acer.com/fr-fr/support" },
};

const guides = {
  account: [
    {
      title: "Vérifiez votre compte",
      text: "Confirmez que vous utilisez le compte fourni par votre établissement ou l’organisme prêteur. Vérifiez aussi la disposition du clavier et la connexion Internet.",
    },
    {
      title: "Récupérez votre mot de passe",
      text: "Utilisez la page officielle de récupération du compte concerné. Si le compte est géré par votre établissement, seul son service informatique peut rétablir l’accès.",
    },
    {
      title: "Demandez de l’aide",
      text: "Indiquez à votre établissement le message affiché et le nom de la région sélectionnée. Ne communiquez jamais votre mot de passe.",
    },
  ],
  technical: [
    {
      title: "Notez ce qui se passe",
      text: "Relevez le message d’erreur exact, le moment où le problème survient et les changements récents. Une photo de l’écran peut aider le support.",
    },
    {
      title: "Essayez les vérifications simples",
      text: "Branchez le chargeur fourni, vérifiez la prise et redémarrez normalement l’ordinateur. Évitez d’ouvrir l’appareil ou d’installer des outils inconnus.",
    },
    {
      title: "Contactez le support",
      text: "Signalez le problème à l’établissement prêteur. Pour une panne matérielle, utilisez aussi le support officiel du fabricant indiqué plus bas.",
    },
  ],
  managed: [
    {
      title: "Ne contournez pas le verrouillage",
      text: "Un écran de gestion, une demande de code administrateur ou un verrouillage à distance indique que l’appareil est administré. Les protections doivent rester en place.",
    },
    {
      title: "Relevez les informations utiles",
      text: "Notez le message affiché et le numéro d’inventaire ou de série visible sur l’étiquette. N’essayez pas de supprimer les profils de gestion.",
    },
    {
      title: "Demandez le déverrouillage officiel",
      text: "Contactez l’organisme qui vous a prêté le PC ou votre établissement. Lui seul peut confirmer votre droit d’accès et autoriser une intervention.",
    },
  ],
  reset: [
    {
      title: "Vérifiez avant d’effacer",
      text: "Une réinitialisation peut supprimer vos fichiers et rendre l’ordinateur inutilisable si sa configuration dépend de la région ou de l’établissement.",
    },
    {
      title: "Obtenez une autorisation",
      text: "Demandez par écrit au prêteur si la réinitialisation est permise et quelle procédure officielle suivre pour ce modèle.",
    },
    {
      title: "Sauvegardez vos fichiers",
      text: "Si le prêteur l’autorise, sauvegardez d’abord vos fichiers personnels dans un emplacement approuvé. Ne lancez pas la réinitialisation sans confirmation.",
    },
  ],
  return: [
    {
      title: "Consultez les conditions du prêt",
      text: "Vérifiez la date de retour, les accessoires à remettre et les consignes de sauvegarde communiquées par l’établissement ou la région.",
    },
    {
      title: "Demandez les consignes de préparation",
      text: "Confirmez si vous devez supprimer vos fichiers personnels ou laisser l’appareil tel quel. Ne réinitialisez pas le PC sans accord.",
    },
    {
      title: "Conservez une preuve de restitution",
      text: "Notez le numéro d’inventaire, remettez l’ordinateur et ses accessoires au contact indiqué, puis demandez un reçu ou une confirmation.",
    },
  ],
};

function createGuideCard(guide, index) {
  const card = document.createElement("article");
  card.className = "guide-card";

  const number = document.createElement("span");
  number.className = "guide-card-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = guide.title;

  const text = document.createElement("p");
  text.textContent = guide.text;

  card.append(number, title, text);
  return card;
}

function showGuides() {
  const region = regionSelect.value;
  const model = modelSelect.value;
  const topic = topicSelect.value;

  if (!region || !model || !topic) {
    formError.hidden = false;
    if (!region) regionSelect.focus();
    else if (!model) modelSelect.focus();
    else topicSelect.focus();
    return;
  }

  formError.hidden = true;
  guideGrid.replaceChildren(...guides[topic].map(createGuideCard));

  const chosenModel = modelSelect.options[modelSelect.selectedIndex].text;
  document.querySelector("#results-title").textContent = "Les démarches adaptées";
  document.querySelector("#results-summary").textContent = `${region} · ${chosenModel}`;

  const manufacturer = manufacturers[model];
  if (manufacturer) {
    manufacturerLink.href = manufacturer.url;
    manufacturerLink.setAttribute("aria-label", `Ouvrir le support officiel ${manufacturer.name} dans un nouvel onglet`);
    officialSupport.hidden = false;
  } else {
    officialSupport.hidden = true;
  }

  results.hidden = false;
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

findButton.addEventListener("click", showGuides);

[regionSelect, modelSelect, topicSelect].forEach((select) => {
  select.addEventListener("change", () => {
    if (!formError.hidden) formError.hidden = true;
  });
});

document.querySelector("#edit-selection").addEventListener("click", () => {
  document.querySelector("#guides").scrollIntoView({ behavior: "smooth", block: "start" });
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  headerNav.classList.toggle("is-open", !isOpen);
});

headerNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    headerNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});
