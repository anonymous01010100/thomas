const topicSelect = document.querySelector("#topic");
const modelSelect = document.querySelector("#model");
const findButton = document.querySelector("#find-guides");
const formError = document.querySelector("#form-error");
const results = document.querySelector("#results");
const resultsTitle = document.querySelector("#results-title");
const resultsSummary = document.querySelector("#results-summary");
const resultsCount = document.querySelector("#results-count");
const guideGrid = document.querySelector("#guide-grid");
const officialSupport = document.querySelector("#official-support");
const manufacturerLink = document.querySelector("#manufacturer-link");
const headerNav = document.querySelector(".nav-links");
const menuToggle = document.querySelector(".menu-toggle");

const manufacturers = {
  hp: { name: "HP", url: "https://support.hp.com/fr-fr" },
  lenovo: { name: "Lenovo", url: "https://support.lenovo.com/fr/fr/" },
  dell: { name: "Dell", url: "https://www.dell.com/support/home/fr-fr" },
  acer: { name: "Acer", url: "https://www.acer.com/fr-fr/support" },
};

const tagLabels = {
  self: "en autonomie",
  org: "côté propriétaire",
  maker: "côté fabricant",
  limit: "ne marche pas",
};

// Repère visuel du canal d'action de chaque méthode.
const channelMarks = {
  self: "✓",
  org: "↔",
  maker: "↗",
  limit: "✕",
};

const guides = {
  account: {
    title: "Mot de passe Windows oublié",
    lead: "Trois façons de réinitialiser un mot de passe Windows. Une seule garde le profil et les fichiers.",
    methods: [
      {
        tag: "self",
        title: "Compte Microsoft : réinitialisation en ligne",
        text: "C'est la seule méthode qui garde le profil et les fichiers en place. Il faut encore avoir accès au téléphone ou à l'adresse de secours du compte.",
        steps: [
          "Depuis un autre appareil, ouvrez account.microsoft.com et cliquez sur « Mot de passe oublié ».",
          "Validez avec le code envoyé au numéro ou à l’adresse de secours du compte.",
          "Redémarrez le PC et connectez-vous avec le nouveau mot de passe. À l’écran de connexion, un PC hors ligne ne peut pas valider un compte Microsoft : branchez un câble Ethernet ou partagez la connexion du téléphone.",
        ],
      },
      {
        tag: "self",
        title: "Compte local : les questions de sécurité",
        text: "Le lien « Réinitialiser le mot de passe » n’apparaît que si des questions de sécurité ont été définies à la création du compte.",
        steps: [
          "Saisissez un mot de passe erroné, validez, puis cliquez sur « Réinitialiser le mot de passe » sous le champ.",
          "Répondez aux deux questions, puis choisissez un nouveau mot de passe.",
          "Pas de lien affiché : le compte n’a pas de questions. Il faut alors un autre compte administrateur sur la machine.",
        ],
      },
      {
        tag: "self",
        title: "Un autre compte administrateur sur le PC",
        text: "Uniquement sur un compte local. Pas sur un compte Microsoft, pas sur un compte d’organisme.",
        steps: [
          "Connectez-vous avec un autre compte administrateur de la machine.",
          "Paramètres → Comptes → Autres utilisateurs → sélectionnez le compte → « Modifier le mot de passe ».",
          "Aucun second compte : c’est le cas par défaut d’un PC neuf, il faut passer par les deux méthodes ci-dessus.",
        ],
      },
      {
        tag: "org",
        title: "Compte scolaire ou professionnel (Entra ID / AD)",
        text: "L’écran mentionne un domaine, « Autre utilisateur » ou une organisation : le mot de passe est stocké chez l’organisme et aucun réglage local ne le réinitialise.",
        steps: [
          "Si l’organisme a activé la réinitialisation en libre-service, passez par aka.ms/sspr avec votre adresse scolaire : c’est immédiat.",
          "Sinon, demandez la réinitialisation à l’informatique. Comptez 24 à 48 h ouvrées ; la semaine de rentrée est la plus lente.",
          "Joignez le numéro de série inscrit sous l’appareil : la demande est traitée sans aller-retour.",
        ],
      },
      {
        tag: "limit",
        title: "Les manipulations trouvées en ligne",
        text: "Remplacer utilman.exe ou osk.exe par une invite de commandes fonctionne sur un compte local non chiffré, et c’est documenté partout. Sur un compte Microsoft, un disque BitLocker ou un appareil enrôlé dans Intune, elles ne mènent à rien : la stratégie les neutralise ou le disque réclame sa clé avant toute chose. Elles ne récupèrent jamais les fichiers d’un profil Microsoft.",
      },
    ],
  },
  bitlocker: {
    title: "Clé de récupération BitLocker",
    lead: "La clé de 48 chiffres est rangée dans un compte. Aucun logiciel ne la retrouve à votre place.",
    methods: [
      {
        tag: "self",
        title: "Clé enregistrée dans votre compte Microsoft",
        text: "Cas d’un PC personnel ou d’un appareil où vous vous êtes connecté avec votre propre compte Microsoft.",
        steps: [
          "Depuis un autre appareil : account.microsoft.com/devices/recoverykey.",
          "Repérez la ligne dont l’ID de clé commence par les 8 premiers chiffres affichés sur l’écran bloqué.",
          "Saisissez les 48 chiffres. Sur cet écran, le pavé numérique intégré ne répond pas : utilisez les touches de la rangée du haut.",
        ],
      },
      {
        tag: "self",
        title: "Clé dans le compte de l’organisme",
        text: "Sur un PC prêté, la sauvegarde automatique de la clé part dans le compte de l’organisation. Votre compte personnel ne la recevra jamais.",
        steps: [
          "Essayez aka.ms/myrecoverykey avec votre adresse scolaire : la clé y est parfois visible directement.",
          "Sinon, demandez-la à l’informatique en donnant l’ID de clé affiché à l’écran. Côté serveur, elle se lit dans Entra ID → Appareils → Clés BitLocker en quelques secondes.",
        ],
      },
      {
        tag: "org",
        title: "Pourquoi la demande apparaît sans raison",
        text: "La clé est liée à l’état du TPM et du firmware. Une mise à jour de BIOS, un changement de carte mère, une réinitialisation du TPM ou un démarrage sur un périphérique externe suffisent à déclencher la demande.",
        steps: [
          "Notez l’ID de clé et le message exact : il indique lequel de ces changements a été détecté.",
          "Ne réinitialisez jamais le TPM avant d’avoir la clé : c’est ce qui rend le disque définitivement illisible.",
        ],
      },
      {
        tag: "limit",
        title: "Sans clé et sans sauvegarde",
        text: "Sans la clé, le contenu reste inaccessible. Du BitLocker adossé au TPM ne se déchiffre pas, aucun logiciel ne le fait. Il ne reste qu’une installation propre, qui efface le disque : à ne faire que si la machine est à vous et que rien ne doit être rendu.",
      },
      {
        tag: "self",
        title: "Éviter que ça recommence",
        text: "Avant une mise à jour de BIOS ou une intervention matérielle, suspendez la protection le temps d’un redémarrage, puis réactivez-la.",
        steps: [
          "Invite de commandes en administrateur : manage-bde -protectors -disable C: -rebootcount 1",
          "Après le redémarrage : manage-bde -protectors -enable C:",
          "manage-bde -status C: donne l’état, manage-bde -protectors -get C: affiche l’ID de la clé à sauvegarder.",
        ],
      },
    ],
  },
  bios: {
    title: "Mot de passe BIOS / UEFI",
    lead: "Sur un portable professionnel, le mot de passe du firmware se lève chez le constructeur, ou par le propriétaire.",
    methods: [
      {
        tag: "org",
        title: "Comprendre où il est stocké",
        text: "Sur les portables d’entreprise (ProBook, ThinkPad, Latitude), le mot de passe superviseur est écrit dans une puce dédiée. Retirer la pile CMOS ne l’efface pas, et plusieurs tentatives ratées verrouillent définitivement la carte mère sur certains modèles. C’est pour ça que les recettes « enlevez la pile » des forums ne s’appliquent pas ici.",
      },
      {
        tag: "maker",
        title: "HP (ProBook, 250 / 255)",
        text: "Le support HP délivre un code de déverrouillage sur preuve d’achat.",
        steps: [
          "Notez le code affiché par l’écran BIOS et le numéro de série inscrit sous l’appareil.",
          "Ouvrez le formulaire de réinitialisation du mot de passe BIOS sur support.hp.com, avec la facture au nom du propriétaire.",
          "HP renvoie un code de réponse à saisir au démarrage suivant.",
        ],
      },
      {
        tag: "maker",
        title: "Lenovo (ThinkPad, V15)",
        text: "Le mot de passe superviseur se lève en atelier Lenovo, après vérification de propriété.",
        steps: [
          "Contactez le support Lenovo avec le numéro de série et une preuve d’achat.",
          "Sur les générations récentes, les utilitaires publics ne lisent pas le mot de passe : inutile d’essayer, le risque est de bloquer la carte mère.",
        ],
      },
      {
        tag: "maker",
        title: "Dell (Latitude, Vostro)",
        text: "Dell génère un mot de passe de déverrouillage à partir du Service Tag et du code de challenge affiché.",
        steps: [
          "Relevez le Service Tag (étiquette sous l’appareil) et le code affiché par l’écran.",
          "Le support Dell vérifie la propriété, puis renvoie le mot de passe — payant hors garantie sur certains modèles.",
        ],
      },
      {
        tag: "org",
        title: "Si le mot de passe a été posé par le prêteur",
        text: "Il détient la facture, donc il est le seul à pouvoir obtenir le déverrouillage gratuitement. Un atelier sans facture à votre nom se fait refuser, et vous payez l’intervention pour rien.",
        steps: [
          "Écrivez à l’informatique de la région ou de l’établissement avec le modèle et le numéro de série.",
          "Demandez la levée du mot de passe superviseur, pas un échange : c’est une opération de dix minutes côté constructeur.",
        ],
      },
      {
        tag: "limit",
        title: "Ce qui ne marche pas",
        text: "Les générateurs de « master password » par modèle ne fonctionnent que sur des portables grand public anciens. Flasher un BIOS modifié ou dessouder la puce rend souvent la machine définitivement inutilisable, et le prêteur peut la facturer.",
      },
    ],
  },
  mdm: {
    title: "« Appareil géré par votre organisation »",
    lead: "L’enrôlement est enregistré chez le prêteur. Deux opérations à demander, pas une.",
    methods: [
      {
        tag: "org",
        title: "Ce que l’écran signifie",
        text: "« Votre organisation gère cet appareil », « Se préparer pour l’organisation » ou une demande de code administrateur signifient Autopilot + Intune. L’identité matérielle du PC est enregistrée dans le tenant du prêteur : ce n’est pas un fichier sur le disque, donc réinstaller Windows ne l’efface pas.",
      },
      {
        tag: "self",
        title: "Déconnecter le compte de l’organisation",
        text: "Ne fonctionne que si la stratégie autorise le départ et que vous avez un compte administrateur local.",
        steps: [
          "Paramètres → Comptes → Accès professionnel ou scolaire.",
          "Sélectionnez le compte, puis « Déconnecter ».",
          "Bouton absent, grisé ou erreur de stratégie : l’appareil est verrouillé côté serveur, la suite se passe chez l’informatique du prêteur.",
        ],
      },
      {
        tag: "org",
        title: "La demande de libération complète",
        text: "Deux opérations distinctes, et une seule est souvent faite — d’où les PC qui se ré-enrôlent après réinstallation. Demandez les deux, par écrit.",
        steps: [
          "Suppression de l’appareil dans Intune : Appareils → Toutes les plateformes.",
          "Suppression du hash Autopilot : Appareils → Inscription des appareils → Appareils.",
          "Demandez une confirmation des deux suppressions, avec la date.",
        ],
      },
      {
        tag: "self",
        title: "Réinstaller après la libération",
        text: "Une fois les deux suppressions faites, l’installation depuis une clé USB ne redemande plus d’organisation. La licence OEM inscrite dans le firmware réactive Windows automatiquement.",
        steps: [
          "Créez la clé : microsoft.com/software-download/windows11, puis Rufus en GPT/UEFI sur 8 Go.",
          "Menu d’amorçage au démarrage : F9 (HP), F12 (Lenovo, Dell).",
          "« Installation personnalisée », suppression de toutes les partitions, installation.",
        ],
      },
      {
        tag: "limit",
        title: "Les contournements d’Autopilot",
        text: "Les scripts qui sautent l’écran de première configuration font passer une installation. Une seule fois. Au premier redémarrage, à la première connexion ou à la prochaine remontée de stratégie, l’enrôlement reprend la main. Ils ne donnent ni la clé BitLocker ni le mot de passe BIOS, et ils ne rendent pas la machine propriétaire.",
      },
    ],
  },
  reinstall: {
    title: "Windows ne démarre plus",
    lead: "Réparer d’abord, réinstaller ensuite, restaurer l’image d’usine en dernier.",
    methods: [
      {
        tag: "self",
        title: "Réparer avant de réinstaller",
        text: "Beaucoup de PC « morts » démarrent encore en environnement de récupération, et vos fichiers restent accessibles depuis l’invite de commandes si le disque n’est pas chiffré.",
        steps: [
          "Depuis l’écran de connexion : Maj + Redémarrer. Sinon, trois interruptions d’allumage forcées déclenchent la récupération.",
          "Options avancées → Réparation du démarrage, puis Restauration du système si un point de restauration existe.",
          "Options avancées → Invite de commandes pour copier des fichiers sur une clé USB avant d’effacer quoi que ce soit.",
        ],
      },
      {
        tag: "self",
        title: "Réinstaller depuis une clé USB",
        text: "La méthode universelle, à condition de pouvoir démarrer sur USB et d’accepter de perdre les données.",
        steps: [
          "Depuis un autre PC : microsoft.com/software-download/windows11, puis Rufus en GPT/UEFI sur une clé de 8 Go minimum.",
          "Menu d’amorçage : F9 (HP), F12 (Lenovo, Dell), F2 ou Échap ailleurs.",
          "« Installation personnalisée », suppression de toutes les partitions, installation.",
          "Windows s’active seul : la licence OEM est dans le firmware (MSDM), aucune clé à saisir.",
        ],
      },
      {
        tag: "maker",
        title: "Restauration constructeur",
        text: "HP Sure Recover (ProBook), Lenovo Recovery et Dell SupportAssist OS Recovery réinstallent l’image d’usine sans clé USB ni licence.",
        steps: [
          "Lancez l’outil depuis le menu d’amorçage ou une touche dédiée au démarrage.",
          "Sur un appareil encore enrôlé, l’outil réapplique la configuration de l’organisation à la fin : c’est le verrou de gestion, pas un bug.",
        ],
      },
      {
        tag: "limit",
        title: "Si la clé USB ne démarre pas",
        text: "Ordre d’amorçage verrouillé, Secure Boot imposé ou démarrage USB désactivé : c’est un mot de passe BIOS, pas un problème de clé USB. Aucun réglage logiciel ne se substitue au firmware : voir le blocage « Mot de passe BIOS / UEFI ».",
      },
      {
        tag: "org",
        title: "Effacer un PC qui doit être rendu",
        text: "Une réinitialisation avant restitution sans consigne du prêteur peut lui coûter sa configuration et vous être facturée. La procédure est souvent « ne touchez à rien, on réimage » : demandez-la avant d’effacer.",
      },
    ],
  },
};

function createReply(method, index) {
  const reply = document.createElement("article");
  reply.className = `reply reply--${method.tag}`;

  const mark = document.createElement("span");
  mark.className = "reply-mark";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = channelMarks[method.tag] || "✓";

  const body = document.createElement("div");
  body.className = "reply-body";

  const meta = document.createElement("p");
  meta.className = "reply-meta";
  const tag = document.createElement("span");
  tag.className = `reply-tag reply-tag--${method.tag}`;
  tag.textContent = tagLabels[method.tag];
  const metaIndex = document.createElement("span");
  metaIndex.className = "reply-index";
  metaIndex.textContent = `méthode ${String(index + 1).padStart(2, "0")}`;
  meta.append(tag, metaIndex);

  const title = document.createElement("h3");
  title.className = "reply-title";
  title.textContent = method.title;

  const text = document.createElement("p");
  text.className = "reply-text";
  text.textContent = method.text;

  body.append(meta, title, text);

  if (method.steps && method.steps.length) {
    const list = document.createElement("ol");
    list.className = "reply-steps";
    method.steps.forEach((step) => {
      const item = document.createElement("li");
      item.textContent = step;
      list.append(item);
    });
    body.append(list);
  }

  reply.append(mark, body);
  return reply;
}

function selectedBrand() {
  const option = modelSelect.selectedOptions[0];
  return option ? option.dataset.brand : "";
}

function showGuides() {
  const topic = topicSelect.value;

  if (!topic) {
    formError.hidden = false;
    topicSelect.focus();
    return;
  }

  formError.hidden = true;

  const guide = guides[topic];
  guideGrid.replaceChildren(...guide.methods.map(createReply));

  const modelLabel = modelSelect.value
    ? modelSelect.selectedOptions[0].textContent.trim()
    : "";

  resultsTitle.textContent = guide.title;
  resultsCount.textContent = `${guide.methods.length} méthodes`;
  resultsSummary.textContent = modelLabel
    ? `${modelLabel} · ${guide.lead}`
    : guide.lead;

  const manufacturer = manufacturers[selectedBrand()];
  if (manufacturer) {
    manufacturerLink.href = manufacturer.url;
    manufacturerLink.setAttribute(
      "aria-label",
      `Ouvrir le support officiel ${manufacturer.name} dans un nouvel onglet`
    );
    officialSupport.hidden = false;
  } else {
    officialSupport.hidden = true;
  }

  results.hidden = false;
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

findButton.addEventListener("click", showGuides);

[topicSelect, modelSelect].forEach((select) => {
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
