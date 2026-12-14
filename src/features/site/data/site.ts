/**
 * Tout ce qui se modifie sans toucher au design est ici :
 * liens, prix, textes des packs, modèles vidéo et FAQ.
 */

export type OfferId = "videos" | "pour-toi" | "toi-meme";

/** Laisser une chaîne vide tant que le lien n'existe pas : le site affiche alors « [À COMPLÉTER] ». */
export const links = {
  email: "contact@zekipia.com",
  instagram: "https://www.instagram.com/zekipia",
  linkedin: "https://www.linkedin.com/in/jj-jordana/",
  whatsapp: "",
  /** Page ou PDF des 45 outils, affiché juste après l'envoi du formulaire. */
  tools: "",
};

export const hero = {
  title: "Ton agence traîne.",
  highlight: "Passe devant.",
  problem: "Tes pubs brûlent ton budget. Ton tunnel ne vend rien.",
  promise: "Je te monte un système qui tourne : pubs Ads, vidéos IA et tunnel de vente automatisé.",
  reassurance: ["Livraison express", "Zéro blabla technique", "Prêt à déployer", "ROI mesurable"],
};

export const marquee = ["Pubs Ads", "Vidéos IA", "Tunnels automatisés", "45 outils gratuits"];

export type VideoModel = {
  id: string;
  category: string;
  hook: string;
  /** Plans joués dans l'aperçu animé, après l'accroche. */
  scenes: string[];
  /** Ex. "/videos/avatar.mp4" : remplace l'aperçu animé par la vraie vidéo. */
  videoSrc?: string;
  image: string;
};

export const videoModels: VideoModel[] = [
  {
    id: "avatar",
    category: "Avatar IA",
    hook: "Tu fais encore ça à la main ?",
    scenes: ["Devis, relances, factures : ta soirée y passe.", "Un seul outil s'en charge.", "Essaie-le aujourd'hui."],
    image: "/visuels/avatar.webp",
  },
  {
    id: "probleme",
    category: "Problème / solution",
    hook: "Ton café est froid. Encore.",
    scenes: ["Tu l'as oublié trois fois ce matin.", "Cette tasse le garde chaud.", "Choisis ta couleur."],
    image: "/visuels/cafe.webp",
  },
  {
    id: "local",
    category: "Service local",
    hook: "Ton concurrent répond avant toi.",
    scenes: ["Ton prospect a écrit à 21 h.", "À 21 h 10, il a signé ailleurs.", "Réponds en premier. Réserve ta démo."],
    image: "/visuels/local.webp",
  },
  {
    id: "demo",
    category: "Démo produit",
    hook: "Regarde bien la tache.",
    scenes: ["Une goutte.", "Un passage. Plus rien.", "Commande le tien."],
    image: "/visuels/demo.webp",
  },
  {
    id: "offre",
    category: "Offre flash",
    hook: "Demain, cette pub ne sert plus à rien.",
    scenes: ["L'offre s'arrête ce soir.", "Un produit. Un prix. Un bouton.", "Prends-le maintenant."],
    image: "/visuels/offre.webp",
  },
];

export const leadMagnet = {
  description: "Ma sélection d'outils IA, marketing et automatisation. Le tri est fait, tu n'as plus qu'à piocher.",
  benefits: [
    "Tu arrêtes de tester dix outils pour en garder un.",
    "Tu sais quoi ouvrir pour tes pubs, tes vidéos et ton tunnel.",
    "Tu commences ce soir, même sans profil technique.",
  ],
};

export type Pack = {
  /** Sert aussi de lien direct vers le pack, ex. #premiere-pub-ia. */
  id: string;
  name: string;
  description: string;
  price: string;
  priceNote?: string;
  badge?: string;
  /** Lien Stripe, Systeme.io, etc. Vide : le bouton ouvre un email de commande. */
  checkoutUrl: string;
  /** Pack mis en avant dans son onglet : bordure et bouton verts. */
  featured?: boolean;
};

export type Offer = {
  id: OfferId;
  tab: string;
  image: string;
  title: string;
  subtitle?: string;
  text?: string;
  packs: Pack[];
};

export const offers: Offer[] = [
  {
    id: "videos",
    tab: "AI Creative Studio",
    image: "/visuels/videos.webp",
    title: "L'imagination sans limites.",
    subtitle: "La créativité avec une stratégie.",
    text: "Des vidéos IA sur mesure qui donnent vie à tes idées, captent l'attention et transforment ta communication.",
    packs: [
      {
        id: "studio-7-videos",
        name: "Studio 7 vidéos",
        description: "7 vidéos en 7 jours",
        price: "327 €",
        priceNote: "Prix bêta · tarif définitif 697 €",
        checkoutUrl: "",
        featured: true,
      },
      {
        id: "premiere-pub-ia",
        name: "Première pub IA",
        description: "1 vidéo, 2 accroches à tester",
        price: "97 €",
        checkoutUrl: "",
      },
      {
        id: "pack-prompts",
        name: "Pack prompts vidéos IA",
        description: "Mes prompts prêts à copier",
        price: "37 €",
        checkoutUrl: "",
      },
    ],
  },
  {
    id: "pour-toi",
    tab: "Je le fais pour toi",
    image: "/visuels/tunnels.webp",
    title: "Tu n'as rien à monter : je m'en occupe.",
    packs: [
      {
        id: "systeme-complet",
        name: "Système complet",
        description: "De la vidéo jusqu'au paiement",
        price: "990 €",
        badge: "Le plus complet",
        checkoutUrl: "",
        featured: true,
      },
      {
        id: "tunnel-automatise",
        name: "Tunnel automatisé",
        description: "Tes prospects relancés automatiquement",
        price: "497 €",
        checkoutUrl: "",
      },
    ],
  },
  {
    id: "toi-meme",
    tab: "Fais-le toi-même",
    image: "/visuels/kit.webp",
    title: "Mon modèle prêt à copier, à ton rythme.",
    packs: [
      {
        id: "kit-systeme",
        name: "Kit système",
        description: "Tunnel, prompts et guide",
        price: "147 €",
        checkoutUrl: "",
        featured: true,
      },
      {
        id: "modele-de-tunnel",
        name: "Modèle de tunnel",
        description: "La structure prête à remplir",
        price: "97 €",
        checkoutUrl: "",
      },
    ],
  },
];

export const fit = {
  yes: [
    "Tu vends déjà, mais chaque vente te coûte trop d'efforts.",
    "Tu veux des pubs et des vidéos sans gérer une agence.",
    "Tu préfères un système régulier à un coup de chance.",
    "Tu acceptes de tester, de mesurer et d'ajuster.",
  ],
  no: [
    "Tu veux 10 000 € en 48 h sans lever le petit doigt.",
    "Tu n'as pas encore d'offre à vendre.",
    "Tu comptes lancer une pub et ne jamais regarder les chiffres.",
    "Tu penses que l'IA va décider à ta place.",
  ],
};

export const faq = [
  {
    question: "En combien de temps je suis livré ?",
    answer:
      "Les vidéos IA arrivent en 7 jours, une fois ton brief de 15 minutes validé. Pour les pubs et les tunnels, je te donne une date ferme avant de commencer.",
  },
  {
    question: "Il faut s'y connaître en technique ?",
    answer:
      "Non. Si tu sais copier un texte et cliquer sur « publier », tu sais utiliser les packs à lancer toi-même. Et si tu ne veux rien toucher, prends une version clé en main.",
  },
  {
    question: "Les vidéos IA seront vraiment à mon image ?",
    answer:
      "Oui. Le script part de ton offre et de tes clients. Tu choisis l'avatar ou la voix-off, j'ajoute ton logo et tes couleurs. Une correction est incluse par vidéo.",
  },
  {
    question: "Le tunnel marche avec mes outils actuels ?",
    answer:
      "Dis-moi ce que tu utilises pour ton site, tes emails et tes paiements. Je vérifie avant que tu paies. Si ça ne colle pas, je te le dis et je te propose une autre solution.",
  },
  {
    question: "Quels résultats je peux attendre ?",
    answer:
      "Je ne te promets pas un chiffre d'affaires : il dépend aussi de ton offre, de ton prix et de ton budget. Ce que tu obtiens, c'est un système qui se mesure. Tu vois ce que coûte un prospect, ce que rapporte une vente et quoi corriger.",
  },
  {
    question: "Le budget publicitaire est compris ?",
    answer:
      "Non. Tu le paies directement à la plateforme, depuis ton propre compte. Tu gardes la main sur tes dépenses et sur tes données.",
  },
];

export const legalPages: Record<string, { title: string; sections: { title: string; text: string }[] }> = {
  "mentions-legales": {
    title: "Mentions légales",
    sections: [
      { title: "Éditeur du site", text: "Zekipia, [forme juridique], [adresse], [SIREN ou numéro d'immatriculation]." },
      { title: "Responsable de la publication", text: "[Prénom et nom]." },
      { title: "Hébergeur", text: "[Nom, adresse et téléphone de l'hébergeur]." },
    ],
  },
  cgv: {
    title: "Conditions générales de vente",
    sections: [
      { title: "Produits et services", text: "[Description des packs et de leurs limites]." },
      { title: "Prix et paiement", text: "[Prix, TVA et moyens de paiement]." },
      { title: "Livraison et corrections", text: "[Délais par pack et nombre de corrections]." },
      { title: "Rétractation et remboursement", text: "[Conditions applicables]." },
      { title: "Litiges", text: "[Médiateur et droit applicable]." },
    ],
  },
  confidentialite: {
    title: "Politique de confidentialité",
    sections: [
      { title: "Données collectées", text: "Ton prénom et ton email, quand tu demandes les 45 Outils Pépites." },
      { title: "Utilisation", text: "[Finalités et base légale, dont l'envoi éventuel d'emails commerciaux]." },
      { title: "Durée et destinataires", text: "[Durée de conservation et outil d'emailing utilisé]." },
      { title: "Tes droits", text: "Pour consulter, corriger ou supprimer tes données, écris à l'adresse ci-dessous." },
    ],
  },
};
