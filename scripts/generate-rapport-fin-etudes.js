/**
 * Génère le rapport de fin d'études Word — Marché Anfa
 * Usage: node scripts/generate-rapport-fin-etudes.js
 */
const fs = require("fs");
const path = require("path");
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
  TableOfContents,
  Header,
  Footer,
  PageNumber,
  NumberFormat,
  ImageRun,
} = require("docx");

const SCREENSHOTS_DIR = path.join(__dirname, "..", "docs", "screenshots");

// ── Styles réutilisables ───────────────────────────────
const FONT = "Calibri";
const BODY = 22; // 11pt
const SMALL = 20; // 10pt

function body(text, opts = {}) {
  return new Paragraph({
    children: [new TextRun({ text, font: FONT, size: BODY, ...opts })],
    spacing: { after: 200, line: 276 },
    alignment: opts.italic ? AlignmentType.JUSTIFIED : AlignmentType.JUSTIFIED,
  });
}

function bodyRuns(runs) {
  return new Paragraph({
    children: runs.map((r) =>
      typeof r === "string"
        ? new TextRun({ text: r, font: FONT, size: BODY })
        : new TextRun({ font: FONT, size: BODY, ...r })
    ),
    spacing: { after: 200, line: 276 },
    alignment: AlignmentType.JUSTIFIED,
  });
}

function h1(text) {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 240 },
    pageBreakBefore: true,
  });
}

function h2(text) {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 160 },
  });
}

function h3(text) {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 120 },
  });
}

function bullet(text) {
  return new Paragraph({
    text,
    bullet: { level: 0 },
    spacing: { after: 100 },
  });
}

function center(text, size = 28, bold = false) {
  return new Paragraph({
    children: [new TextRun({ text, font: FONT, size, bold })],
    alignment: AlignmentType.CENTER,
    spacing: { after: 160 },
  });
}

function emptyLine() {
  return new Paragraph({ text: "", spacing: { after: 120 } });
}

function screenshotBlock(file, caption, description, width = 560, height = 315) {
  const filePath = path.join(SCREENSHOTS_DIR, file);
  const blocks = [];
  if (fs.existsSync(filePath)) {
    blocks.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 160, after: 80 },
        children: [
          new ImageRun({
            type: "png",
            data: fs.readFileSync(filePath),
            transformation: { width, height },
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 100 },
        children: [
          new TextRun({
            text: caption,
            font: FONT,
            size: SMALL,
            bold: true,
            italics: true,
            color: "444444",
          }),
        ],
      })
    );
  }
  if (description) blocks.push(body(description));
  blocks.push(emptyLine());
  return blocks;
}

function simpleTable(headers, rows) {
  const border = { style: BorderStyle.SINGLE, size: 1, color: "AAAAAA" };
  const borders = { top: border, bottom: border, left: border, right: border };
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        tableHeader: true,
        children: headers.map(
          (h) =>
            new TableCell({
              borders,
              shading: { fill: "0D3B2E" },
              children: [
                new Paragraph({
                  children: [new TextRun({ text: h, bold: true, color: "FFFFFF", font: FONT, size: SMALL })],
                }),
              ],
            })
        ),
      }),
      ...rows.map(
        (row) =>
          new TableRow({
            children: row.map(
              (cell) =>
                new TableCell({
                  borders,
                  children: [new Paragraph({ children: [new TextRun({ text: cell, font: FONT, size: SMALL })] })],
                })
            ),
          })
      ),
    ],
  });
}

// ── Document ───────────────────────────────────────────
const doc = new Document({
  features: { updateFields: true },
  styles: {
    default: {
      document: { run: { font: FONT, size: BODY } },
    },
    paragraphStyles: [
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 32, bold: true, color: "0D3B2E", font: FONT },
        paragraph: { spacing: { before: 360, after: 240 }, outlineLevel: 0 },
      },
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 28, bold: true, color: "1B5E4A", font: FONT },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 1 },
      },
      {
        id: "Heading3",
        name: "Heading 3",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 24, bold: true, color: "333333", font: FONT },
        paragraph: { spacing: { before: 200, after: 120 }, outlineLevel: 2 },
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
        },
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              children: [
                new TextRun({ text: "Rapport de fin d'études — Marché Anfa", font: FONT, size: 18, color: "666666", italics: true }),
              ],
              alignment: AlignmentType.RIGHT,
            }),
          ],
        }),
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({ text: "Page ", font: FONT, size: 18 }),
                new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 18 }),
              ],
            }),
          ],
        }),
      },
      children: [
        // ═══ PAGE DE GARDE ═══
        emptyLine(),
        emptyLine(),
        center("RAPPORT DE FIN D'ÉTUDES", 36, true),
        center("Pour l'obtention du diplôme", 24),
        emptyLine(),
        center("CONCEPTION ET DÉVELOPPEMENT D'UN SITE E-COMMERCE", 26, true),
        center("pour Marché Anfa", 26, true),
        emptyLine(),
        emptyLine(),
        center("Épicerie marocaine halal — Saint-Léonard, Québec", 22),
        emptyLine(),
        emptyLine(),
        emptyLine(),
        ...[
          ["Présenté par", "_______________________________"],
          ["Programme d'études", "_______________________________"],
          ["Institution", "_______________________________"],
          ["Encadrant académique", "_______________________________"],
          ["Encadrant en entreprise", "_______________________________"],
          ["Période de stage", "7 semaines — 2026"],
        ].flatMap(([label, value]) => [
          new Paragraph({
            children: [
              new TextRun({ text: label + " : ", font: FONT, size: BODY, bold: true }),
              new TextRun({ text: value, font: FONT, size: BODY }),
            ],
            spacing: { after: 140 },
          }),
        ]),
        emptyLine(),
        center("Montréal, 2026", 22),
        new Paragraph({ children: [new PageBreak()] }),

        // ═══ REMERCIEMENTS ═══
        h1("Remerciements"),
        body(
          "Je souhaite exprimer ma profonde gratitude à toutes les personnes qui ont contribué à la réussite de ce projet de fin d'études et de stage."
        ),
        body(
          "Je remercie tout d'abord mon encadrant académique pour son suivi rigoureux, ses conseils avisés et sa disponibilité tout au long de ce travail. Ses orientations m'ont permis de structurer ma démarche et d'approfondir mes compétences en développement web."
        ),
        body(
          "Je tiens également à remercier l'équipe de Marché Anfa pour m'avoir accueilli, partagé leur vision et m'avoir permis de travailler sur un projet concret et porteur de sens. Leur confiance m'a motivé à livrer un produit de qualité."
        ),
        body(
          "Enfin, je remercie ma famille et mes proches pour leur soutien constant durant mes études et ce stage exigeant."
        ),
        new Paragraph({ children: [new PageBreak()] }),

        // ═══ RÉSUMÉ ═══
        h1("Résumé"),
        body(
          "Ce rapport présente le travail réalisé dans le cadre d'un stage de fin d'études consacré à la conception et au développement d'un site e-commerce pour Marché Anfa, une épicerie marocaine spécialisée dans les produits halal, située à Saint-Léonard (Montréal, Québec)."
        ),
        body(
          "Face à l'absence de présence en ligne structurée, le commerce souhaitait une plateforme numérique permettant de présenter son catalogue, faciliter les commandes et renforcer sa visibilité auprès de la communauté marocaine et maghrébine de Montréal. La solution proposée est un site web moderne, responsive et sécurisé, développé avec Next.js, React et TypeScript."
        ),
        body(
          "Le site comprend neuf pages principales, un catalogue de 52 produits répartis en douze catégories, un système de panier et de paiement en ligne, un espace client et un tableau de bord administrateur. Les tests et le build de production confirment la viabilité technique de la solution (73 pages générées)."
        ),
        bodyRuns([
          { text: "Mots-clés : ", bold: true },
          "stage, fin d'études, e-commerce, Next.js, développement web, épicerie halal, Montréal, Marché Anfa.",
        ]),
        new Paragraph({ children: [new PageBreak()] }),

        // ═══ TABLE DES MATIÈRES ═══
        new Paragraph({
          text: "Table des matières",
          heading: HeadingLevel.HEADING_1,
          spacing: { after: 300 },
        }),
        new TableOfContents("Table des matières", {
          hyperlink: true,
          headingStyleRange: "1-3",
        }),
        new Paragraph({ children: [new PageBreak()] }),

        // ═══ INTRODUCTION GÉNÉRALE ═══
        h1("Introduction générale"),
        body(
          "Le commerce de détail connaît une transformation profonde sous l'effet de la digitalisation. Les consommateurs recherchent de plus en plus la possibilité de consulter les produits, comparer les offres et commander en ligne, tout en conservant la confiance et la qualité associées aux commerces de proximité. Pour les épiceries spécialisées, disposer d'une vitrine numérique professionnelle n'est plus un avantage concurrentiel optionnel : c'est un levier essentiel de croissance et de fidélisation."
        ),
        body(
          "Marché Anfa, épicerie marocaine halal établie à Saint-Léonard, souhaite répondre à cette demande en offrant à sa clientèle une expérience d'achat en ligne fluide, sécurisée et fidèle à l'identité culturelle du commerce. Mon stage de fin d'études s'inscrit dans cette démarche : concevoir et développer de A à Z une plateforme e-commerce adaptée aux besoins réels du magasin."
        ),
        body(
          "Ce rapport est structuré en trois chapitres. Le premier présente l'entreprise et son contexte d'affaires. Le second expose la problématique identifiée et la solution fonctionnelle retenue. Le troisième détaille la solution technique : architecture, technologies, implémentation et résultats obtenus."
        ),

        // ═══════════════════════════════════════════════
        // CHAPITRE 1 — L'ENTREPRISE
        // ═══════════════════════════════════════════════
        h1("Chapitre 1 — Présentation de l'entreprise"),

        h2("1.1 Historique et mission"),
        body(
          "Marché Anfa est une épicerie indépendante implantée à Saint-Léonard, arrondissement de Montréal. Fondée pour répondre aux besoins alimentaires de la communauté marocaine et maghrébine, l'entreprise s'est spécialisée dans la vente de produits authentiques du Maroc et de l'espace Méditerranéen, avec un engagement fort envers la certification halal de ses viandes et produits carnés."
        ),
        body(
          "La mission de Marché Anfa est triple : offrir des produits de qualité supérieure, préserver l'authenticité des saveurs marocaines et instaurer une relation de confiance durable avec sa clientèle. Le commerce se distingue par la fraîcheur de ses viandes halal, la richesse de son assortiment d'épices et d'épicerie fine, ainsi que par un service personnalisé typique des commerces de quartier."
        ),

        h2("1.2 Activités et produits"),
        body(
          "L'offre de Marché Anfa couvre un large spectre de produits alimentaires, structurés autour de douze catégories principales :"
        ),
        bullet("Viandes halal certifiées : bœuf, agneau, poulet et veau"),
        bullet("Fruits et légumes frais"),
        bullet("Jus, boissons et thés marocains"),
        bullet("Épicerie marocaine : semoule, harissa, miel, amlou, confitures"),
        bullet("Épices marocaines : ras el hanout, safran de Taliouine, cumin"),
        bullet("Huiles d'olive extra vierge, olives marinées, dattes Medjool"),
        bullet("Pâtisseries traditionnelles : chebakia, cornes de gazelle, makroud"),
        bullet("Produits surgelés et produits laitiers"),
        body(
          "Cette diversité répond aux habitudes culinaires marocaines — tajines, couscous, pâtisseries de fête — tout en intégrant des produits locaux québécois pour les fruits, légumes et certains produits laitiers."
        ),

        h2("1.3 Clientèle et marché cible"),
        body(
          "La clientèle de Marché Anfa est principalement composée de familles d'origine marocaine, algérienne et tunisienne résidant à Montréal et en banlieue est (Saint-Léonard, Anjou, Montréal-Nord, Rivière-des-Prairies). Une clientèle élargie, sensible à la qualité halal et aux produits méditerranéens, complète ce noyau fidèle."
        ),
        body(
          "Le marché visé par le site web correspond à cette même clientèle, élargie aux consommateurs montréalais recherchant des produits authentiques, des viandes halal certifiées et une livraison pratique à domicile ou un ramassage en magasin."
        ),

        h2("1.4 Positionnement et valeurs"),
        simpleTable(
          ["Valeur", "Description"],
          [
            ["Authenticité", "Produits importés du Maroc et sélection rigoureuse des fournisseurs"],
            ["Confiance halal", "Certification visible de toutes les viandes (organismes reconnus)"],
            ["Qualité", "Fraîcheur quotidienne des viandes, fruits et légumes"],
            ["Proximité", "Commerce de quartier avec service personnalisé"],
            ["Communauté", "Ancrage fort dans la vie sociale et culturelle montréalaise"],
          ]
        ),
        emptyLine(),

        h2("1.5 Coordonnées et implantation"),
        body(
          "Marché Anfa est situé au 8892 boulevard Langelier, Saint-Léonard, Québec, H1P 3C8. Cette implantation, au cœur d'un quartier à forte densité maghrébine, constitue un atout stratégique pour la clientèle locale et la livraison dans l'est de Montréal."
        ),
        body(
          "Le commerce peut être joint par courriel à info@marcheanfa.ca et par téléphone au (514) 555-0123. Le site web cible le domaine marcheanfa.ca pour la mise en production."
        ),

        h2("1.6 Contexte du stage"),
        body(
          "Mon stage s'est déroulé sur une période de sept semaines, en collaboration directe avec la direction de Marché Anfa. L'objectif confié consistait à analyser les besoins numériques du commerce, concevoir l'expérience utilisateur du futur site et développer une première version fonctionnelle prête pour démonstration et déploiement ultérieur."
        ),

        // ═══════════════════════════════════════════════
        // CHAPITRE 2 — PROBLÉMATIQUE ET SOLUTION
        // ═══════════════════════════════════════════════
        h1("Chapitre 2 — Problématique et solution proposée"),

        h2("2.1 État des lieux"),
        body(
          "Avant le projet, Marché Anfa ne disposait d'aucune plateforme e-commerce structurée. La visibilité en ligne se limitait à une présence informelle sur les réseaux sociaux, sans catalogue centralisé, sans possibilité de commande en ligne et sans outil de gestion des ventes numériques."
        ),
        body(
          "Cette situation générait plusieurs conséquences négatives pour le commerce :"
        ),
        bullet("Perte de clients potentiels recherchant des produits marocains halal en ligne"),
        bullet("Impossibilité de commander hors des heures d'ouverture du magasin"),
        bullet("Concurrence des grandes surfaces et d'autres épiceries disposant déjà d'un site web"),
        bullet("Absence de visibilité sur Google pour les recherches locales (« épicerie halal Montréal »)"),
        bullet("Charge accrue sur le personnel pour répondre aux demandes par téléphone ou message"),

        h2("2.2 Problématique"),
        body(
          "La problématique centrale de ce projet peut être formulée ainsi :"
        ),
        body(
          "Comment concevoir et développer une plateforme e-commerce professionnelle qui permette à Marché Anfa de valoriser son catalogue de produits marocains halal, d'offrir une expérience d'achat en ligne fiable à sa clientèle montréalaise, et de renforcer sa visibilité numérique tout en respectant l'identité culturelle et les exigences halal du commerce ?",
          { italic: true }
        ),

        h2("2.3 Analyse des besoins"),
        body(
          "Une analyse des besoins a été menée en début de stage, en s'appuyant sur des entretiens informels avec la direction du commerce et une étude des pratiques des épiceries spécialisées concurrentes à Montréal. Les besoins fonctionnels identifiés sont les suivants :"
        ),

        h3("2.3.1 Besoins des clients finaux"),
        bullet("Consulter le catalogue complet avec photos, descriptions et prix"),
        bullet("Filtrer les produits par catégorie, prix et disponibilité"),
        bullet("Ajouter des produits au panier et gérer les quantités"),
        bullet("Passer commande avec livraison à Montréal ou ramassage en magasin"),
        bullet("Payer en ligne de façon sécurisée"),
        bullet("Créer un compte pour suivre ses commandes"),
        bullet("Sauvegarder des produits en liste de souhaits"),
        bullet("Lire les avis d'autres clients"),

        h3("2.3.2 Besoins du commerce"),
        bullet("Présenter une image professionnelle et haut de gamme"),
        bullet("Mettre en avant les produits vedettes, nouveautés et promotions"),
        bullet("Gérer le catalogue produits depuis un tableau de bord"),
        bullet("Suivre les commandes reçues en ligne"),
        bullet("Être visible sur Google pour les recherches locales à Montréal"),
        bullet("Offrir le site en français avec possibilité d'ajouter l'anglais et l'arabe"),

        h2("2.4 Objectifs du projet"),
        simpleTable(
          ["Objectif", "Indicateur de réussite"],
          [
            ["Vitrine professionnelle", "Site responsive avec identité visuelle cohérente"],
            ["Catalogue en ligne", "Minimum 50 produits avec fiches détaillées"],
            ["Parcours d'achat complet", "Panier → Checkout → Confirmation fonctionnels"],
            ["Paiement sécurisé", "Intégration Stripe opérationnelle"],
            ["Administration", "Tableau de bord accessible aux gestionnaires"],
            ["Référencement local", "SEO optimisé pour Montréal"],
          ]
        ),
        emptyLine(),

        h2("2.5 Solution proposée"),
        body(
          "La solution retenue est le développement d'un site e-commerce sur mesure, accessible via un navigateur web, sans nécessiter l'installation d'une application mobile. Ce choix maximise l'accessibilité (tous les appareils) et réduit les coûts de maintenance par rapport à une application native iOS/Android."
        ),
        body(
          "La solution fonctionnelle comprend les composantes suivantes :"
        ),

        h3("2.5.1 Pages publiques"),
        simpleTable(
          ["Page", "Rôle"],
          [
            ["Accueil", "Hero banner, catégories, bestsellers, promotions, carte, témoignages"],
            ["Boutique", "Catalogue complet avec recherche et filtres"],
            ["Catégories", "Navigation thématique par type de produit"],
            ["Promotions", "Produits en solde mis en avant"],
            ["À propos", "Histoire et valeurs du commerce"],
            ["Contact", "Formulaire et coordonnées"],
            ["Fiche produit", "Détail complet : photos, prix, avis, info halal"],
          ]
        ),
        emptyLine(),

        h3("2.5.2 Espace transactionnel"),
        bullet("Panier persistant avec calcul automatique des taxes TPS/TVQ (14,975 %)"),
        bullet("Page de checkout : coordonnées, mode de livraison (Montréal) ou ramassage"),
        bullet("Paiement sécurisé via Stripe Checkout"),
        bullet("Confirmation de commande avec numéro de suivi"),

        h3("2.5.3 Espace utilisateur et administration"),
        bullet("Compte client : connexion, historique des commandes, liste de souhaits"),
        bullet("Compte administrateur : tableau de bord de gestion (produits, commandes, promotions)"),

        h2("2.6 Parcours utilisateur"),
        body(
          "Le parcours client a été conçu pour être intuitif et rapide, en quatre étapes principales :"
        ),
        bullet("1. Découverte — Arrivée sur l'accueil ou la boutique, navigation par catégorie"),
        bullet("2. Sélection — Consultation de la fiche produit, ajout au panier ou à la wishlist"),
        bullet("3. Commande — Révision du panier, choix livraison/ramassage, saisie des coordonnées"),
        bullet("4. Confirmation — Paiement Stripe, réception du numéro de commande, suivi dans Mon compte"),

        h2("2.7 Identité visuelle de la solution"),
        body(
          "L'identité visuelle du site s'inspire de l'esthétique marocaine et des couleurs du commerce : vert foncé (#0D3B2E) pour la confiance et le halal, doré (#D4AF37) pour le premium, rouge (#C1272D) pour les accents et promotions. Un logo SVG original a été créé, associant une forme emblématique aux couleurs de la marque."
        ),
        body(
          "Le site intègre également un mode sombre, des animations fluides (Framer Motion) et une navigation responsive adaptée aux smartphones, tablettes et ordinateurs."
        ),

        h3("2.7.1 Aperçu de l'interface — page d'accueil"),
        ...screenshotBlock(
          "01-accueil.png",
          "Figure 1 — Page d'accueil du site Marché Anfa",
          "La page d'accueil présente un hero banner avec le message de bienvenue, les boutons d'action « Commander maintenant » et « Explorer les catégories », ainsi que la barre de navigation complète avec recherche intégrée."
        ),

        // ═══════════════════════════════════════════════
        // CHAPITRE 3 — SOLUTION TECHNIQUE
        // ═══════════════════════════════════════════════
        h1("Chapitre 3 — Solution technique"),

        h2("3.1 Choix technologiques"),
        body(
          "Le choix des technologies a été guidé par trois critères : performance, maintenabilité et adéquation avec les standards actuels du développement web. Le tableau suivant présente la stack retenue :"
        ),
        simpleTable(
          ["Couche", "Technologie", "Justification"],
          [
            ["Framework", "Next.js 16 (App Router)", "SSR/SSG, SEO, performance, écosystème React"],
            ["Interface", "React 19 + TypeScript", "Composants réutilisables, typage strict"],
            ["Styles", "Tailwind CSS 4", "Design responsive rapide et cohérent"],
            ["Composants UI", "Shadcn UI + Radix", "Accessibilité et composants professionnels"],
            ["Animations", "Framer Motion", "Transitions fluides"],
            ["État client", "Zustand", "Gestion légère du panier et wishlist"],
            ["Base de données", "PostgreSQL + Prisma 7", "Modèle relationnel robuste"],
            ["Authentification", "NextAuth 5", "Sessions sécurisées, rôles admin/client"],
            ["Paiements", "Stripe", "Conformité PCI-DSS, paiement Canada"],
            ["Images", "Cloudinary + Next/Image", "Optimisation et CDN"],
          ]
        ),
        emptyLine(),

        h2("3.2 Architecture du projet"),
        body(
          "Le projet suit une architecture modulaire basée sur le App Router de Next.js. La structure des dossiers est la suivante :"
        ),
        body("marche-anfa/", { bold: true }),
        bullet("src/app/ — Pages (routes) et routes API (checkout, auth)"),
        bullet("src/components/ — Composants UI, layout, sections boutique et accueil"),
        bullet("src/lib/ — Données produits, i18n, utilitaires, configuration magasin"),
        bullet("src/stores/ — Stores Zustand (panier, wishlist)"),
        bullet("src/types/ — Définitions TypeScript"),
        bullet("prisma/ — Schéma base de données et script de seed"),
        bullet("public/ — Logo SVG et assets statiques"),

        h2("3.3 Modèle de données"),
        body(
          "Le schéma Prisma modélise les entités principales du système e-commerce :"
        ),
        simpleTable(
          ["Entité", "Description"],
          [
            ["User", "Utilisateurs (client ou admin), authentification"],
            ["Category", "Catégories hiérarchiques (ex. Viandes → Bœuf)"],
            ["Product", "Produits avec prix, images, stock, tags, info halal"],
            ["Review", "Avis clients liés aux produits"],
            ["Order / OrderItem", "Commandes et lignes de commande"],
            ["Promotion", "Campagnes promotionnelles"],
          ]
        ),
        emptyLine(),
        body(
          "Un script de seed (prisma/seed.ts) permet de peupler la base de données avec les 52 produits de démonstration et les 16 catégories lors du déploiement initial."
        ),

        h2("3.4 Développement par phases"),
        body(
          "Le développement s'est déroulé sur sept semaines, selon une approche itérative :"
        ),
        simpleTable(
          ["Semaine", "Phase", "Livrables"],
          [
            ["1", "Analyse & setup", "Cahier des charges, init Next.js, Git"],
            ["2", "Design & layout", "Charte graphique, header, footer, logo, mode sombre"],
            ["3", "Accueil", "Hero, catégories, sections produits, carte Google Maps"],
            ["4", "Catalogue", "52 produits, boutique, filtres, fiches produit"],
            ["5", "Transaction", "Panier, checkout, Stripe, NextAuth"],
            ["6", "Admin & SEO", "Dashboard admin, sitemap, JSON-LD, Prisma"],
            ["7", "Tests & livraison", "Build production, corrections, documentation"],
          ]
        ),
        emptyLine(),

        h2("3.5 Fonctionnalités techniques implémentées"),

        h3("3.5.1 Catalogue et recherche"),
        body(
          "Les 52 produits sont initialement servis depuis un fichier de données TypeScript (src/lib/data/products.ts), permettant un fonctionnement autonome sans base de données pour la démonstration. Chaque produit inclut : slug URL, images multiples, prix et prix promotionnel, origine, poids, ingrédients, certification halal et avis clients."
        ),
        body(
          "La page boutique implémente des filtres côté client par catégorie, fourchette de prix et disponibilité, ainsi qu'une barre de recherche globale dans l'en-tête."
        ),

        h3("3.5.2 Panier et checkout"),
        body(
          "Le panier est géré par un store Zustand persistant (localStorage). Le checkout calcule automatiquement les taxes québécoises (TPS 5 % + TVQ 9,975 % = 14,975 %) et applique les frais de livraison (9,99 $, gratuits dès 75 $ d'achat) ou le ramassage gratuit en magasin."
        ),
        body(
          "L'API route /api/checkout crée une session Stripe Checkout en production, ou retourne une confirmation démo avec numéro de commande (format MA-YYYYMMDD-XXXX) en l'absence de clés Stripe."
        ),

        h3("3.5.3 Authentification et sécurité"),
        body(
          "NextAuth 5 gère l'authentification par credentials avec deux rôles : USER (client) et ADMIN (gestionnaire). Un middleware Next.js protège les routes /admin/* et redirige les utilisateurs non autorisés. Les mots de passe sont hashés avec bcrypt en production via le seed Prisma."
        ),

        h3("3.5.4 Référencement (SEO)"),
        body(
          "Le référencement local a été optimisé pour les requêtes : « marché marocain Montréal », « épicerie halal Montréal », « viande halal Montréal », « produits marocains Montréal ». Les optimisations incluent :"
        ),
        bullet("Métadonnées title/description/Open Graph par page"),
        bullet("Sitemap.xml dynamique (73 URLs)"),
        bullet("Robots.txt"),
        bullet("Données structurées JSON-LD (type GroceryStore, Schema.org)"),
        bullet("Génération statique (SSG) des 52 fiches produit pour la performance"),

        h3("3.5.5 Accessibilité et performance"),
        bullet("Navigation clavier et lien « Aller au contenu principal »"),
        bullet("Attributs ARIA sur les composants interactifs"),
        bullet("Contraste de couleurs conforme aux bonnes pratiques WCAG"),
        bullet("Support prefers-reduced-motion pour les animations"),
        bullet("Images optimisées via next/image avec lazy loading"),
        bullet("Objectif Lighthouse > 90 sur performance, accessibilité et SEO"),

        h2("3.6 Résultats et validation"),
        body(
          "Le build de production a été exécuté avec succès, générant 73 pages statiques et dynamiques. La compilation TypeScript ne présente aucune erreur. Les tests manuels ont validé le parcours complet : navigation, ajout au panier, checkout démo, connexion admin et accès au tableau de bord."
        ),
        simpleTable(
          ["Indicateur", "Résultat"],
          [
            ["Pages générées", "73"],
            ["Produits catalogue", "52"],
            ["Catégories", "16 (12 principales + 4 sous-catégories viandes)"],
            ["Build production", "Succès"],
            ["TypeScript", "Aucune erreur"],
            ["Responsive", "Mobile, tablette, desktop validés"],
          ]
        ),
        emptyLine(),

        h2("3.7 Captures d'écran de l'interface"),
        body(
          "Les captures d'écran suivantes illustrent les principales pages développées durant le stage. Elles démontrent la cohérence visuelle, la navigation intuitive et le bon fonctionnement des fonctionnalités e-commerce."
        ),

        h3("3.7.1 Page boutique"),
        ...screenshotBlock(
          "02-boutique.png",
          "Figure 2 — Page boutique avec filtres et catalogue produits",
          "La page boutique affiche une barre latérale de filtres (recherche, catégorie, prix min/max, disponibilité) et une grille de produits avec badges promotionnels, notes et bouton d'ajout au panier."
        ),

        h3("3.7.2 Page À propos"),
        ...screenshotBlock(
          "03-a-propos.png",
          "Figure 3 — Page À propos présentant l'histoire du commerce",
          "Cette page présente la mission de Marché Anfa, son engagement envers les produits authentiques halal et la qualité de son assortiment marocain."
        ),

        h3("3.7.3 Page Contact"),
        ...screenshotBlock(
          "04-contact.png",
          "Figure 4 — Page Contact avec formulaire et coordonnées",
          "La page contact regroupe les coordonnées du magasin (adresse, téléphone, courriel) et un formulaire de contact permettant aux clients d'envoyer un message directement depuis le site."
        ),

        h3("3.7.4 Espace Mon compte"),
        ...screenshotBlock(
          "05-compte.png",
          "Figure 5 — Page de connexion et création de compte",
          "L'espace « Mon compte » permet aux utilisateurs de se connecter ou de créer un compte. Il donne accès au profil, à l'historique des commandes et à la liste de souhaits."
        ),

        h3("3.7.5 Panier"),
        ...screenshotBlock(
          "06-panier.png",
          "Figure 6 — Page panier et pied de page du site",
          "La page panier gère les articles sélectionnés. Le pied de page (footer) affiche les liens utiles, les coordonnées du magasin à Saint-Léonard et les réseaux sociaux."
        ),

        h3("3.7.6 Liste de souhaits (mode sombre)"),
        ...screenshotBlock(
          "07-wishlist.png",
          "Figure 7 — Liste de souhaits en mode sombre",
          "La liste de souhaits permet aux clients de sauvegarder leurs produits favoris. Le mode sombre, activable depuis l'en-tête, améliore le confort visuel en faible luminosité."
        ),

        h2("3.8 Déploiement et perspectives"),
        body(
          "Pour la mise en production, les étapes suivantes sont recommandées :"
        ),
        bullet("Hébergement frontend/API sur Vercel ou serveur Node.js"),
        bullet("Base PostgreSQL managée (Neon, Supabase) avec npm run db:push && npm run db:seed"),
        bullet("Activation du compte Stripe Canada et configuration des variables d'environnement"),
        bullet("Migration des images vers Cloudinary avec photos réelles du magasin"),
        bullet("Configuration du domaine marcheanfa.ca et certificat HTTPS"),
        bullet("Activation du sélecteur de langue (anglais, arabe)"),

        // ═══ CONCLUSION ═══
        h1("Conclusion générale"),
        body(
          "Ce stage de fin d'études m'a permis de mener à bien un projet complet de conception et de développement d'un site e-commerce pour Marché Anfa. Partant d'une problématique réelle — l'absence de présence en ligne structurée pour un commerce spécialisé — j'ai conçu et implémenté une solution fonctionnelle, moderne et adaptée au marché montréalais."
        ),
        body(
          "Sur le plan fonctionnel, le site répond aux besoins identifiés : catalogue riche, parcours d'achat complet, paiement sécurisé, espace client et administration. Sur le plan technique, l'architecture Next.js/TypeScript/Prisma garantit la maintenabilité et l'évolutivité du projet."
        ),
        body(
          "Ce projet m'a permis de consolider mes compétences en développement web full-stack, en gestion de projet et en communication technique. Il confirme également l'importance de l'approche centrée utilisateur et de l'adaptation culturelle dans la conception d'interfaces pour des commerces de niche."
        ),
        body(
          "Marché Anfa dispose désormais d'une base solide pour entrer dans l'e-commerce et renforcer sa position sur le marché montréalais des épicerie marocaines halal."
        ),

        new Paragraph({ children: [new PageBreak()] }),

        // ═══ BIBLIOGRAPHIE ═══
        h1("Bibliographie et webographie"),
        bullet("Next.js Documentation — https://nextjs.org/docs"),
        bullet("React Documentation — https://react.dev"),
        bullet("Prisma Documentation — https://www.prisma.io/docs"),
        bullet("Stripe Documentation — https://stripe.com/docs"),
        bullet("NextAuth.js Documentation — https://authjs.dev"),
        bullet("Tailwind CSS Documentation — https://tailwindcss.com/docs"),
        bullet("WCAG 2.1 — W3C Web Content Accessibility Guidelines"),
        bullet("Schema.org — GroceryStore type — https://schema.org/GroceryStore"),

        new Paragraph({ children: [new PageBreak()] }),

        // ═══ ANNEXES ═══
        h1("Annexes"),
        h2("Annexe A — Comptes de démonstration"),
        simpleTable(
          ["Rôle", "Courriel", "Mot de passe"],
          [
            ["Administrateur", "admin@marcheanfa.ca", "admin123"],
            ["Client", "client@marcheanfa.ca", "client123"],
          ]
        ),
        emptyLine(),
        h2("Annexe B — Commandes de lancement"),
        body("cd marche-anfa"),
        body("npm install"),
        body("npm run dev  →  http://localhost:3000"),
        body("npm run build  →  build production"),
        h2("Annexe C — Variables d'environnement"),
        simpleTable(
          ["Variable", "Usage"],
          [
            ["DATABASE_URL", "Connexion PostgreSQL"],
            ["AUTH_SECRET", "Secret NextAuth"],
            ["STRIPE_SECRET_KEY", "Paiements Stripe"],
            ["NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY", "Clé publique Stripe"],
            ["CLOUDINARY_*", "Hébergement images"],
          ]
        ),
        emptyLine(),
        emptyLine(),
        body("Fait à Montréal, le ______________________ 2026"),
        emptyLine(),
        body("Signature du stagiaire : _________________________________________"),
        emptyLine(),
        body("Signature de l'encadrant académique : _________________________________________"),
        emptyLine(),
        body("Signature de l'encadrant en entreprise : _________________________________________"),
      ],
    },
  ],
});

const outPath = path.join(__dirname, "..", "RAPPORT-FIN-ETUDES-MARCHE-ANFA.docx");
const outPathAlt = path.join(__dirname, "..", "RAPPORT-FIN-ETUDES-MARCHE-ANFA-V2.docx");
Packer.toBuffer(doc).then((buffer) => {
  try {
    fs.writeFileSync(outPath, buffer);
    console.log("Rapport généré :", outPath);
  } catch {
    fs.writeFileSync(outPathAlt, buffer);
    console.log("Fichier verrouillé — rapport généré :", outPathAlt);
  }
});
