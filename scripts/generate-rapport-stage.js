const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  PageBreak,
} = require("docx");
const fs = require("fs");
const path = require("path");

const GREEN = "0D3B2E";

function h1(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } });
}

function h2(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 150 } });
}

function h3(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_3, spacing: { before: 200, after: 100 } });
}

function p(text, opts = {}) {
  return new Paragraph({
    children: [new TextRun({ text, size: 22, ...opts })],
    spacing: { after: 120 },
  });
}

function bullet(text) {
  return new Paragraph({
    text,
    bullet: { level: 0 },
    spacing: { after: 80 },
  });
}

function center(text, size = 28, bold = false) {
  return new Paragraph({
    children: [new TextRun({ text, size, bold })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 },
  });
}

const weeks = [
  ["Semaine 1 — Analyse et initialisation", "J'ai analysé les besoins du client et créé le projet Next.js avec TypeScript et Tailwind CSS."],
  ["Semaine 2 — Design et navigation", "J'ai conçu le design du site, le logo et la navigation avec le mode sombre."],
  ["Semaine 3 — Page d'accueil", "J'ai développé la page d'accueil avec le banner, les catégories et la carte Google Maps."],
  ["Semaine 4 — Catalogue et produits", "J'ai ajouté 52 produits, les catégories, les filtres de recherche et les fiches produit."],
  ["Semaine 5 — Panier, paiement et comptes", "J'ai créé le panier, le paiement, la livraison et la connexion des utilisateurs."],
  ["Semaine 6 — Administration et SEO", "J'ai développé le tableau de bord admin et optimisé le référencement du site (SEO)."],
  ["Semaine 7 — Tests et rapport final", "J'ai testé le site, corrigé les erreurs, mis à jour l'adresse du magasin et rédigé le rapport final."],
];

const doc = new Document({
  sections: [
    {
      properties: {},
      children: [
        center("RAPPORT DE STAGE", 36, true),
        center("", 20),
        center("Développement d'un site e-commerce", 24, true),
        center("pour Marché Anfa", 24, true),
        center("", 20),
        center("Épicerie marocaine halal — Saint-Léonard, Québec", 22),
        center("", 20),
        center("Période : 7 semaines", 22),
        center("Date : Juillet 2026", 22),
        center("", 20),
        p("Stagiaire : _________________________________"),
        p("Institution : _________________________________"),
        p("Programme : _________________________________"),
        p("Encadrant : _________________________________"),
        new Paragraph({ children: [new PageBreak()] }),

        h1("Remerciements"),
        p("Je tiens à remercier mon encadrant de stage pour son accompagnement et ses conseils tout au long de ce projet. Je remercie également l'équipe de Marché Anfa pour m'avoir permis de travailler sur un projet concret. Mes remerciements vont enfin à mon professeur superviseur académique pour son suivi durant cette période de stage."),

        h1("Résumé"),
        p("Ce rapport présente le travail réalisé durant mon stage de 7 semaines, consacré au développement d'un site e-commerce pour Marché Anfa, une épicerie marocaine halal située à Saint-Léonard (Montréal)."),
        p("Le site comprend 9 pages principales, un catalogue de 52 produits, un système de panier et de paiement, un espace client, un tableau de bord administrateur et des optimisations SEO. La solution est responsive et construite avec Next.js, React, TypeScript et Tailwind CSS."),
        p("Mots-clés : stage, e-commerce, Next.js, développement web, épicerie halal, Montréal"),

        h1("1. Introduction"),
        p("Les commerces locaux doivent aujourd'hui s'adapter au numérique pour rester compétitifs. Marché Anfa souhaitait un site web pour présenter ses produits marocains et halal, permettre les commandes en ligne et améliorer sa visibilité à Montréal."),
        p("Mon stage a consisté à analyser les besoins, concevoir l'interface, développer le site et préparer sa mise en production. Ce rapport documente l'ensemble du travail effectué."),

        h1("2. Présentation de l'entreprise"),
        bullet("Nom : Marché Anfa"),
        bullet("Adresse : 8892 Boul Langelier, Saint-Léonard, QC H1P 3C8"),
        bullet("Spécialité : Épicerie marocaine, produits halal"),
        bullet("Clientèle : Communauté marocaine et maghrébine de Montréal"),

        h1("3. Objectifs du stage"),
        h2("Objectif général"),
        p("Développer un site e-commerce complet, moderne et responsive pour Marché Anfa."),
        h2("Objectifs spécifiques"),
        bullet("Analyser les besoins et définir l'architecture du site"),
        bullet("Concevoir une interface avec l'identité marocaine du commerce"),
        bullet("Développer les pages principales et le catalogue produits"),
        bullet("Implémenter le panier, le paiement et les comptes utilisateurs"),
        bullet("Créer un tableau de bord administrateur"),
        bullet("Optimiser le référencement local (SEO)"),
        bullet("Tester et documenter le projet"),

        h1("4. Méthodologie"),
        p("Le stage s'est déroulé sur 7 semaines : analyse, conception, développement itératif, tests et documentation. J'ai utilisé Git, npm, Next.js et les outils de développement web modernes."),

        h1("5. Déroulement du stage — travail par semaine"),
        ...weeks.flatMap(([title, text]) => [h3(title), p(text)]),

        h1("6. Description technique"),
        h2("Technologies utilisées"),
        bullet("Next.js 16, React 19, TypeScript, Tailwind CSS 4"),
        bullet("Shadcn UI, Framer Motion, Zustand"),
        bullet("PostgreSQL, Prisma 7, NextAuth, Stripe, Cloudinary"),
        h2("Pages développées"),
        bullet("Accueil, Boutique, Catégories, Promotions"),
        bullet("À propos, Contact, Panier, Checkout, Mon compte"),
        bullet("Fiches produit (52) et Administration (/admin)"),

        h1("7. Fonctionnalités réalisées"),
        bullet("Recherche et filtres (catégorie, prix, stock)"),
        bullet("Panier, wishlist, avis clients, produits similaires"),
        bullet("Taxes TPS/TVQ automatiques (14,975 %)"),
        bullet("Livraison Montréal et ramassage en magasin"),
        bullet("Paiement Stripe et comptes utilisateur"),
        bullet("Mode sombre, responsive, SEO local, accessibilité WCAG"),

        h1("8. Difficultés et solutions"),
        bullet("Prisma 7 : mise à jour du schéma et de la configuration"),
        bullet("ThemeProvider SSR : correction du contexte React"),
        bullet("Stripe sans compte prod : mode démo pour les commandes"),

        h1("9. Résultats obtenus"),
        bullet("Site fonctionnel avec 73 pages générées"),
        bullet("52 produits et 16 catégories de démonstration"),
        bullet("Code source structuré et documenté"),
        bullet("Build production validé avec succès"),

        h1("10. Compétences acquises"),
        p("Compétences techniques : Next.js, React, TypeScript, Stripe, NextAuth, Prisma, SEO."),
        p("Compétences transversales : analyse de besoins, gestion de projet, résolution de problèmes, rédaction technique."),

        h1("11. Conclusion"),
        p("Ce stage m'a permis de développer un site e-commerce complet pour Marché Anfa. Le projet répond aux objectifs fixés et est prêt pour la démonstration. Pour la production, il faudra connecter PostgreSQL, activer Stripe, ajouter les vraies photos et déployer le site."),
        p("Cette expérience m'a confirmé mon intérêt pour le développement web et m'a donné une vision pratique d'un projet numérique en entreprise."),

        h1("12. Annexes"),
        h2("Comptes de démonstration"),
        bullet("Admin : admin@marcheanfa.ca / admin123"),
        bullet("Client : client@marcheanfa.ca / client123"),
        h2("Lancer le projet"),
        p("cd marche-anfa → npm install → npm run dev"),
        center("", 20),
        p("Fait à Montréal, le _________________ 2026"),
        p("Signature du stagiaire : _________________________________"),
        p("Signature de l'encadrant : _________________________________"),
      ],
    },
  ],
});

const outPath = path.join(__dirname, "..", "RAPPORT-DE-STAGE.docx");
Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(outPath, buffer);
  console.log("Created:", outPath);
});
