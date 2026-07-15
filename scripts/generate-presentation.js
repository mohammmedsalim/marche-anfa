const PptxGenJS = require("pptxgenjs");
const path = require("path");

// ── Brand ──────────────────────────────────────────────
const C = {
  green: "0D3B2E",
  greenLight: "1B5E4A",
  gold: "D4AF37",
  goldLight: "F0D060",
  red: "C1272D",
  white: "FFFFFF",
  offWhite: "F8F6F0",
  dark: "1A1A1A",
  gray: "666666",
  lightGray: "E8E8E8",
};

const prs = new PptxGenJS();
prs.layout = "LAYOUT_16x9";
prs.author = "Marché Anfa";
prs.title = "Rapport de stage — Marché Anfa";
prs.subject = "Développement site e-commerce";

// ── Helpers ────────────────────────────────────────────
function bar(slide, y = 0, h = 0.08) {
  slide.addShape(prs.shapes.RECTANGLE, {
    x: 0, y, w: 10, h,
    fill: { color: C.gold }, line: { color: C.gold },
  });
}

function header(slide, title, subtitle) {
  slide.addShape(prs.shapes.RECTANGLE, {
    x: 0, y: 0, w: 10, h: 1.05,
    fill: { color: C.green }, line: { color: C.green },
  });
  slide.addText(title, {
    x: 0.55, y: 0.18, w: 8.5, h: 0.55,
    fontSize: 24, bold: true, color: C.white, fontFace: "Calibri",
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.55, y: 0.68, w: 8.5, h: 0.35,
      fontSize: 11, color: C.goldLight, fontFace: "Calibri",
    });
  }
  bar(slide, 1.05, 0.06);
}

function bullets(slide, items, opts = {}) {
  const { x = 0.55, y = 1.35, w = 8.9, fontSize = 16, color = C.dark } = opts;
  slide.addText(
    items.map((t) => ({ text: t, options: { bullet: { code: "2022" }, breakLine: true } })),
    { x, y, w, h: 5.2, fontSize, color, fontFace: "Calibri", valign: "top", paraSpaceAfter: 8 }
  );
}

function statCard(slide, x, y, value, label) {
  slide.addShape(prs.shapes.RECTANGLE, {
    x, y, w: 2.1, h: 1.35,
    fill: { color: C.offWhite }, line: { color: C.lightGray, width: 1 },
    rectRadius: 0.08,
  });
  slide.addShape(prs.shapes.RECTANGLE, {
    x, y, w: 2.1, h: 0.06,
    fill: { color: C.gold }, line: { color: C.gold },
  });
  slide.addText(String(value), {
    x, y: y + 0.2, w: 2.1, h: 0.65,
    fontSize: 28, bold: true, color: C.green, align: "center", fontFace: "Calibri",
  });
  slide.addText(label, {
    x, y: y + 0.85, w: 2.1, h: 0.4,
    fontSize: 11, color: C.gray, align: "center", fontFace: "Calibri",
  });
}

function sectionSlide(number, title, subtitle) {
  const slide = prs.addSlide();
  slide.background = { color: C.green };
  bar(slide, 0, 0.1);
  slide.addText(String(number).padStart(2, "0"), {
    x: 0.6, y: 1.8, w: 1.5, h: 1,
    fontSize: 52, bold: true, color: C.gold, fontFace: "Calibri",
  });
  slide.addText(title, {
    x: 0.6, y: 2.9, w: 8.5, h: 0.9,
    fontSize: 32, bold: true, color: C.white, fontFace: "Calibri",
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.6, y: 3.85, w: 8, h: 0.6,
      fontSize: 16, color: C.goldLight, fontFace: "Calibri",
    });
  }
  bar(slide, 6.8, 0.1);
  return slide;
}

function weekSlide(num, title, tasks) {
  const slide = prs.addSlide();
  header(slide, `Semaine ${num}`, title);

  slide.addShape(prs.shapes.RECTANGLE, {
    x: 0.55, y: 1.35, w: 0.55, h: 0.55,
    fill: { color: C.gold }, line: { color: C.gold }, rectRadius: 0.05,
  });
  slide.addText(String(num), {
    x: 0.55, y: 1.38, w: 0.55, h: 0.5,
    fontSize: 18, bold: true, color: C.green, align: "center", fontFace: "Calibri",
  });

  bullets(slide, tasks, { x: 1.3, y: 1.35, fontSize: 17 });
}

// ══════════════════════════════════════════════════════
// SLIDES
// ══════════════════════════════════════════════════════

// ── COVER ──
{
  const s = prs.addSlide();
  s.background = { color: C.green };

  s.addShape(prs.shapes.RECTANGLE, {
    x: 0, y: 0, w: 10, h: 5.625,
    fill: { color: C.green, transparency: 15 },
    line: { color: C.green },
  });

  // Decorative circles
  s.addShape(prs.shapes.OVAL, {
    x: 7.5, y: -0.5, w: 3, h: 3,
    fill: { color: C.gold, transparency: 85 }, line: { color: C.gold, transparency: 85 },
  });
  s.addShape(prs.shapes.OVAL, {
    x: -0.8, y: 4, w: 2.5, h: 2.5,
    fill: { color: C.red, transparency: 88 }, line: { color: C.red, transparency: 88 },
  });

  bar(s, 0, 0.12);

  s.addText("RAPPORT DE STAGE", {
    x: 0.6, y: 1.5, w: 8.8, h: 0.55,
    fontSize: 16, color: C.gold, charSpacing: 4, fontFace: "Calibri",
  });
  s.addText("Marché Anfa", {
    x: 0.6, y: 2.05, w: 8.8, h: 0.9,
    fontSize: 44, bold: true, color: C.white, fontFace: "Calibri",
  });
  s.addText("Développement d'un site e-commerce", {
    x: 0.6, y: 2.95, w: 8.8, h: 0.55,
    fontSize: 22, color: C.goldLight, fontFace: "Calibri",
  });
  s.addText("Épicerie marocaine halal · Saint-Léonard, Montréal", {
    x: 0.6, y: 3.55, w: 8.8, h: 0.45,
    fontSize: 15, color: "CCCCCC", fontFace: "Calibri",
  });

  bar(s, 4.2, 0.04);

  const fields = [
    ["Stagiaire", "_________________________"],
    ["Institution", "_________________________"],
    ["Encadrant", "_________________________"],
    ["Période", "7 semaines · Juillet 2026"],
  ];
  fields.forEach(([label, value], i) => {
    const y = 4.45 + i * 0.38;
    s.addText(label + " :", {
      x: 0.6, y, w: 1.6, h: 0.35,
      fontSize: 12, bold: true, color: C.gold, fontFace: "Calibri",
    });
    s.addText(value, {
      x: 2.2, y, w: 6, h: 0.35,
      fontSize: 12, color: C.white, fontFace: "Calibri",
    });
  });
}

// ── SOMMAIRE ──
{
  const s = prs.addSlide();
  header(s, "Sommaire");
  const items = [
    "01  Contexte et présentation du projet",
    "02  Objectifs du stage",
    "03  Déroulement — 7 semaines de travail",
    "04  Réalisation technique",
    "05  Fonctionnalités du site",
    "06  Résultats et compétences acquises",
    "07  Conclusion",
  ];
  items.forEach((item, i) => {
    s.addText(item, {
      x: 0.8, y: 1.4 + i * 0.62, w: 8.5, h: 0.5,
      fontSize: 17, color: C.dark, fontFace: "Calibri",
    });
    if (i < items.length - 1) {
      s.addShape(prs.shapes.RECTANGLE, {
        x: 0.8, y: 1.9 + i * 0.62, w: 8.4, h: 0.01,
        fill: { color: C.lightGray }, line: { color: C.lightGray },
      });
    }
  });
}

// ── SECTION 01 ──
sectionSlide("01", "Contexte du projet", "Présentation du commerce et du besoin");

{
  const s = prs.addSlide();
  header(s, "Le commerce — Marché Anfa", "Contexte du projet");

  s.addShape(prs.shapes.RECTANGLE, {
    x: 0.55, y: 1.35, w: 4.2, h: 4.8,
    fill: { color: C.offWhite }, line: { color: C.lightGray, width: 1 }, rectRadius: 0.1,
  });
  s.addText("Informations", {
    x: 0.75, y: 1.5, w: 3.8, h: 0.4,
    fontSize: 14, bold: true, color: C.green, fontFace: "Calibri",
  });

  const info = [
    ["Nom", "Marché Anfa"],
    ["Type", "Épicerie marocaine halal"],
    ["Adresse", "8892 Boul Langelier"],
    ["Ville", "Saint-Léonard, QC H1P 3C8"],
    ["Clientèle", "Communauté marocaine de Montréal"],
  ];
  info.forEach(([k, v], i) => {
    const y = 2.0 + i * 0.72;
    s.addText(k, { x: 0.75, y, w: 1.4, h: 0.35, fontSize: 11, bold: true, color: C.gray, fontFace: "Calibri" });
    s.addText(v, { x: 2.1, y, w: 2.5, h: 0.55, fontSize: 13, color: C.dark, fontFace: "Calibri" });
  });

  bullets(s, [
    "Proposer les produits marocains et halal en ligne",
    "Faciliter les commandes avec livraison ou ramassage",
    "Renforcer la visibilité du commerce sur internet",
    "Inspirer confiance avec une image professionnelle",
  ], { x: 5.1, y: 1.5, w: 4.3, fontSize: 15 });
}

{
  const s = prs.addSlide();
  header(s, "Produits vendus");
  bullets(s, [
    "Viandes halal certifiées — bœuf, agneau, poulet, veau",
    "Épices marocaines — ras el hanout, safran, cumin",
    "Épicerie marocaine — semoule, harissa, miel, amlou",
    "Fruits et légumes frais",
    "Dattes Medjool, olives, huiles d'olive",
    "Pâtisseries — chebakia, cornes de gazelle, makroud",
    "Produits surgelés et laitiers",
  ], { fontSize: 16 });
}

// ── SECTION 02 ──
sectionSlide("02", "Objectifs du stage", "Ce que le projet devait accomplir");

{
  const s = prs.addSlide();
  header(s, "Objectifs du stage");

  const objectives = [
    ["Analyser", "Comprendre les besoins du commerce et définir les fonctionnalités"],
    ["Concevoir", "Créer une interface moderne avec l'identité marocaine du magasin"],
    ["Développer", "Programmer toutes les pages et le catalogue de produits"],
    ["Intégrer", "Panier, paiement en ligne, comptes utilisateurs"],
    ["Administrer", "Tableau de bord pour gérer produits et commandes"],
    ["Optimiser", "Référencement Google pour Montréal (SEO local)"],
  ];

  objectives.forEach(([title, desc], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.55 + col * 4.6;
    const y = 1.35 + row * 1.45;

    s.addShape(prs.shapes.RECTANGLE, {
      x, y, w: 4.3, h: 1.25,
      fill: { color: C.offWhite }, line: { color: C.lightGray, width: 1 }, rectRadius: 0.08,
    });
    s.addShape(prs.shapes.RECTANGLE, {
      x, y, w: 0.08, h: 1.25,
      fill: { color: C.gold }, line: { color: C.gold },
    });
    s.addText(title, {
      x: x + 0.25, y: y + 0.12, w: 3.9, h: 0.4,
      fontSize: 15, bold: true, color: C.green, fontFace: "Calibri",
    });
    s.addText(desc, {
      x: x + 0.25, y: y + 0.52, w: 3.9, h: 0.65,
      fontSize: 12, color: C.gray, fontFace: "Calibri",
    });
  });
}

// ── SECTION 03 ──
sectionSlide("03", "Déroulement du stage", "7 semaines de travail");

weekSlide(1, "Analyse et initialisation", [
  "Analyse des besoins du client et des fonctionnalités requises",
  "Création du projet Next.js avec TypeScript et Tailwind CSS",
  "Définition de la structure des pages et des catégories",
  "Initialisation du dépôt Git et de l'environnement de développement",
]);

weekSlide(2, "Design et navigation", [
  "Conception de la charte graphique (vert, doré, rouge)",
  "Création du logo SVG « Marché Anfa »",
  "Développement de l'en-tête, du footer et de la navigation",
  "Mise en place du mode sombre et de l'architecture multilingue",
]);

weekSlide(3, "Page d'accueil", [
  "Hero banner avec message d'accueil et bouton « Commander »",
  "Sections catégories, meilleures ventes, nouveautés et promotions",
  "Section « Pourquoi nous choisir » et témoignages clients",
  "Intégration de la carte Google Maps (Saint-Léonard)",
]);

weekSlide(4, "Catalogue et produits", [
  "Ajout de 52 produits répartis en 12 catégories",
  "Page boutique avec filtres (catégorie, prix, disponibilité)",
  "Fiches produit complètes (photos, avis, info halal)",
  "Liste de souhaits et suggestions de produits similaires",
]);

weekSlide(5, "Panier, paiement et comptes", [
  "Panier avec gestion des quantités et calcul des taxes TPS/TVQ",
  "Checkout : livraison Montréal ou ramassage en magasin",
  "Intégration du paiement sécurisé Stripe",
  "Connexion utilisateur avec NextAuth (client et administrateur)",
]);

weekSlide(6, "Administration et SEO", [
  "Tableau de bord admin (produits, catégories, commandes)",
  "Optimisation SEO : sitemap, robots.txt, métadonnées",
  "Données structurées JSON-LD pour Google",
  "Schéma base de données PostgreSQL avec Prisma",
]);

weekSlide(7, "Tests et livraison", [
  "Tests complets du site et correction des erreurs",
  "Mise à jour de l'adresse du magasin (Saint-Léonard)",
  "Validation du build production (73 pages générées)",
  "Rédaction du rapport de stage et documentation",
]);

// ── SECTION 04 ──
sectionSlide("04", "Réalisation technique", "Architecture et technologies");

{
  const s = prs.addSlide();
  header(s, "Chiffres clés du projet");
  statCard(s, 0.55, 1.45, "73", "Pages générées");
  statCard(s, 2.85, 1.45, "52", "Produits");
  statCard(s, 5.15, 1.45, "12", "Catégories");
  statCard(s, 7.45, 1.45, "9", "Pages principales");

  s.addShape(prs.shapes.RECTANGLE, {
    x: 0.55, y: 3.1, w: 8.9, h: 2.5,
    fill: { color: C.offWhite }, line: { color: C.lightGray, width: 1 }, rectRadius: 0.1,
  });
  s.addText("Parcours client", {
    x: 0.75, y: 3.25, w: 8.5, h: 0.4,
    fontSize: 14, bold: true, color: C.green, fontFace: "Calibri",
  });

  const steps = ["Accueil", "Boutique", "Produit", "Panier", "Paiement", "Confirmation"];
  steps.forEach((step, i) => {
    const x = 0.75 + i * 1.45;
    s.addShape(prs.shapes.RECTANGLE, {
      x, y: 3.85, w: 1.25, h: 0.55,
      fill: { color: i % 2 === 0 ? C.green : C.goldLight },
      line: { color: C.green }, rectRadius: 0.06,
    });
    s.addText(step, {
      x, y: 3.9, w: 1.25, h: 0.45,
      fontSize: 11, bold: true,
      color: i % 2 === 0 ? C.white : C.green,
      align: "center", fontFace: "Calibri",
    });
    if (i < steps.length - 1) {
      s.addText("→", {
        x: x + 1.2, y: 3.9, w: 0.3, h: 0.45,
        fontSize: 14, color: C.gray, align: "center",
      });
    }
  });
}

{
  const s = prs.addSlide();
  header(s, "Technologies utilisées");

  const techs = [
    ["Next.js 16", "Framework React — pages et API"],
    ["TypeScript", "Code typé et maintenable"],
    ["Tailwind CSS 4", "Design responsive moderne"],
    ["Prisma + PostgreSQL", "Base de données produits"],
    ["NextAuth", "Authentification sécurisée"],
    ["Stripe", "Paiement en ligne"],
    ["Framer Motion", "Animations fluides"],
    ["Cloudinary", "Gestion des images"],
  ];

  techs.forEach(([name, desc], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.55 + col * 4.6;
    const y = 1.35 + row * 0.95;

    s.addShape(prs.shapes.RECTANGLE, {
      x, y, w: 4.3, h: 0.8,
      fill: { color: C.offWhite }, line: { color: C.lightGray, width: 1 }, rectRadius: 0.06,
    });
    s.addText(name, {
      x: x + 0.2, y: y + 0.1, w: 2, h: 0.35,
      fontSize: 14, bold: true, color: C.green, fontFace: "Calibri",
    });
    s.addText(desc, {
      x: x + 0.2, y: y + 0.42, w: 3.9, h: 0.35,
      fontSize: 11, color: C.gray, fontFace: "Calibri",
    });
  });
}

// ── SECTION 05 ──
sectionSlide("05", "Fonctionnalités du site", "Ce que le client peut faire");

{
  const s = prs.addSlide();
  header(s, "Pages du site");

  const pages = [
    ["Accueil", "Présentation, produits vedettes, carte"],
    ["Boutique", "Catalogue complet avec filtres"],
    ["Catégories", "Navigation par type de produit"],
    ["Promotions", "Produits en solde"],
    ["Contact", "Formulaire et coordonnées"],
    ["Panier", "Gestion des articles"],
    ["Paiement", "Livraison ou ramassage + Stripe"],
    ["Mon compte", "Connexion, commandes, wishlist"],
    ["Admin", "Gestion produits et commandes"],
  ];

  pages.forEach(([name, desc], i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 0.55 + col * 3.1;
    const y = 1.35 + row * 1.35;

    s.addShape(prs.shapes.RECTANGLE, {
      x, y, w: 2.85, h: 1.15,
      fill: { color: C.offWhite }, line: { color: C.lightGray, width: 1 }, rectRadius: 0.08,
    });
    s.addText(name, {
      x: x + 0.15, y: y + 0.15, w: 2.55, h: 0.4,
      fontSize: 14, bold: true, color: C.green, fontFace: "Calibri",
    });
    s.addText(desc, {
      x: x + 0.15, y: y + 0.55, w: 2.55, h: 0.5,
      fontSize: 11, color: C.gray, fontFace: "Calibri",
    });
  });
}

{
  const s = prs.addSlide();
  header(s, "Fonctionnalités e-commerce");

  const left = [
    "Recherche par nom de produit",
    "Filtres : catégorie, prix, stock",
    "Panier avec gestion des quantités",
    "Liste de souhaits (wishlist)",
    "Avis clients avec notation étoiles",
  ];
  const right = [
    "Taxes TPS/TVQ automatiques (14,975 %)",
    "Livraison Montréal — gratuite dès 75 $",
    "Ramassage gratuit en magasin",
    "Paiement sécurisé via Stripe",
    "Mode sombre · Site responsive",
  ];

  s.addText("Côté client", {
    x: 0.55, y: 1.3, w: 4, h: 0.4,
    fontSize: 13, bold: true, color: C.green, fontFace: "Calibri",
  });
  bullets(s, left, { x: 0.55, y: 1.7, w: 4.2, fontSize: 14 });

  s.addText("Commande & paiement", {
    x: 5.2, y: 1.3, w: 4, h: 0.4,
    fontSize: 13, bold: true, color: C.green, fontFace: "Calibri",
  });
  bullets(s, right, { x: 5.2, y: 1.7, w: 4.2, fontSize: 14 });
}

// ── SECTION 06 ──
sectionSlide("06", "Résultats et compétences", "Bilan du stage");

{
  const s = prs.addSlide();
  header(s, "Résultats obtenus");
  bullets(s, [
    "Site e-commerce complet, fonctionnel et prêt pour démonstration",
    "73 pages générées avec succès en build production",
    "52 produits et 12 catégories intégrés au catalogue",
    "Parcours d'achat complet : de la découverte à la confirmation",
    "Code source structuré, modulaire et documenté",
    "Architecture prête pour la mise en production (BDD, Stripe, Cloudinary)",
  ], { fontSize: 15 });
}

{
  const s = prs.addSlide();
  header(s, "Compétences acquises");

  const skills = [
    ["Développement web", "Next.js, React, TypeScript, Tailwind CSS"],
    ["E-commerce", "Panier, paiement Stripe, gestion des commandes"],
    ["Base de données", "Modélisation Prisma, PostgreSQL, seed"],
    ["Authentification", "NextAuth, rôles admin/client, middleware"],
    ["SEO & accessibilité", "Sitemap, JSON-LD, WCAG, performance"],
    ["Gestion de projet", "Planification 7 semaines, documentation, livraison"],
  ];

  skills.forEach(([cat, detail], i) => {
    const y = 1.35 + i * 0.82;
    s.addShape(prs.shapes.RECTANGLE, {
      x: 0.55, y, w: 8.9, h: 0.7,
      fill: { color: i % 2 === 0 ? C.offWhite : C.white },
      line: { color: C.lightGray, width: 0.5 }, rectRadius: 0.05,
    });
    s.addText(cat, {
      x: 0.75, y: y + 0.15, w: 2.5, h: 0.4,
      fontSize: 14, bold: true, color: C.green, fontFace: "Calibri",
    });
    s.addText(detail, {
      x: 3.3, y: y + 0.15, w: 5.9, h: 0.4,
      fontSize: 13, color: C.gray, fontFace: "Calibri",
    });
  });
}

// ── SECTION 07 ──
sectionSlide("07", "Conclusion", "Bilan et perspectives");

{
  const s = prs.addSlide();
  header(s, "Conclusion");

  s.addShape(prs.shapes.RECTANGLE, {
    x: 0.55, y: 1.35, w: 8.9, h: 1.6,
    fill: { color: C.green }, line: { color: C.green }, rectRadius: 0.1,
  });
  s.addText(
    "Ce stage m'a permis de développer un site e-commerce complet pour Marché Anfa, " +
    "de l'analyse des besoins jusqu'à la livraison d'un produit fonctionnel.",
    { x: 0.85, y: 1.55, w: 8.3, h: 1.2, fontSize: 16, color: C.white, fontFace: "Calibri", valign: "middle" }
  );

  bullets(s, [
    "Le site répond aux objectifs fixés au début du stage",
    "Prochaine étape : connecter PostgreSQL, activer Stripe, déployer en ligne",
    "Expérience enrichissante en développement web sur un projet réel",
  ], { y: 3.2, fontSize: 15 });

  s.addText("Merci pour votre attention", {
    x: 0.55, y: 5.0, w: 8.9, h: 0.5,
    fontSize: 20, bold: true, color: C.green, align: "center", fontFace: "Calibri",
  });
  s.addText("Questions ?", {
    x: 0.55, y: 5.45, w: 8.9, h: 0.4,
    fontSize: 14, color: C.gray, align: "center", fontFace: "Calibri",
  });
}

// ── SAVE ──
const out = path.join(__dirname, "..", "RAPPORT-MARCHE-ANFA.pptx");
prs.writeFile({ fileName: out }).then(() => console.log("Created:", out));
