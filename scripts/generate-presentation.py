"""Generate Marché Anfa presentation PowerPoint."""
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

# Brand colors
GREEN = RGBColor(0x0D, 0x3B, 0x2E)
GOLD = RGBColor(0xD4, 0xAF, 0x37)
RED = RGBColor(0xC1, 0x27, 0x2D)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
DARK = RGBColor(0x33, 0x33, 0x33)
GRAY = RGBColor(0x66, 0x66, 0x66)


def set_slide_bg(slide, color):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_title_bar(slide, title, subtitle=None):
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(10), Inches(1.2))
    bar.fill.solid()
    bar.fill.fore_color.rgb = GREEN
    bar.line.fill.background()
    tf = bar.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = title
    p.font.size = Pt(28)
    p.font.bold = True
    p.font.color.rgb = WHITE
    if subtitle:
        box = slide.shapes.add_textbox(Inches(0.5), Inches(1.35), Inches(9), Inches(0.5))
        p2 = box.text_frame.paragraphs[0]
        p2.text = subtitle
        p2.font.size = Pt(14)
        p2.font.color.rgb = GRAY


def add_bullets(slide, items, top=1.8, left=0.6, width=8.8, height=5, font_size=18):
    box = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    tf = box.text_frame
    tf.word_wrap = True
    for i, item in enumerate(items):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = item
        p.font.size = Pt(font_size)
        p.font.color.rgb = DARK
        p.space_after = Pt(10)
        p.level = 0


def add_week_slide(prs, week, text):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, WHITE)
    add_title_bar(slide, f"Semaine {week}", "Travail réalisé pendant le stage")
    box = slide.shapes.add_textbox(Inches(0.8), Inches(2.2), Inches(8.4), Inches(4))
    p = box.text_frame.paragraphs[0]
    p.text = text
    p.font.size = Pt(22)
    p.font.color.rgb = DARK
    p.line_spacing = 1.4


def main():
    prs = Presentation()
    prs.slide_width = Inches(10)
    prs.slide_height = Inches(7.5)

    # --- Slide 1: Title ---
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, GREEN)
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(2), Inches(9), Inches(1.5))
    p = title_box.text_frame.paragraphs[0]
    p.text = "Marché Anfa"
    p.font.size = Pt(44)
    p.font.bold = True
    p.font.color.rgb = GOLD
    p.alignment = PP_ALIGN.CENTER

    sub = slide.shapes.add_textbox(Inches(0.5), Inches(3.3), Inches(9), Inches(1))
    p2 = sub.text_frame.paragraphs[0]
    p2.text = "Site e-commerce · Épicerie marocaine halal\nSaint-Léonard, Québec"
    p2.font.size = Pt(20)
    p2.font.color.rgb = WHITE
    p2.alignment = PP_ALIGN.CENTER

    info = slide.shapes.add_textbox(Inches(0.5), Inches(5.5), Inches(9), Inches(1))
    p3 = info.text_frame.paragraphs[0]
    p3.text = "Rapport de présentation · Juillet 2026"
    p3.font.size = Pt(14)
    p3.font.color.rgb = WHITE
    p3.alignment = PP_ALIGN.CENTER

    # --- Slide 2: Résumé ---
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, WHITE)
    add_title_bar(slide, "Résumé du projet")
    add_bullets(slide, [
        "Plateforme e-commerce pour une épicerie marocaine halal",
        "Objectif : inspirer confiance, valoriser les produits, faciliter les commandes",
        "Site responsive (mobile, tablette, ordinateur)",
        "73 pages générées · 52 produits · 12 catégories",
        "Prêt pour démonstration et mise en production",
    ])

    # --- Slide 3: Commerce ---
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, WHITE)
    add_title_bar(slide, "Le commerce")
    add_bullets(slide, [
        "Nom : Marché Anfa",
        "Adresse : 8892 Boul Langelier, Saint-Léonard, QC H1P 3C8",
        "Spécialité : épicerie marocaine, produits halal",
        "Horaires : Lun–Ven et Sam 9h–20h · Dim 10h–20h",
        "Livraison Montréal (gratuite dès 75 $) · Ramassage en magasin",
    ])

    # --- Slide 4: Design ---
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, WHITE)
    add_title_bar(slide, "Design et identité visuelle")
    add_bullets(slide, [
        "Couleurs : vert foncé (#0d3b2e), doré (#d4af37), rouge (#c1272d)",
        "Logo SVG moderne « Marché Anfa · Halal · Montréal »",
        "Interface épurée et haut de gamme",
        "Animations fluides (Framer Motion)",
        "Mode sombre · Navigation intuitive · Barre de recherche",
    ])

    # --- Slide 5: Pages ---
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, WHITE)
    add_title_bar(slide, "Structure du site")
    add_bullets(slide, [
        "Accueil · Boutique · Catégories · Promotions",
        "À propos · Contact · Panier · Paiement · Mon compte",
        "Fiches produit détaillées (52 produits)",
        "Tableau de bord administrateur (/admin)",
        "Carte Google Maps · Témoignages clients",
    ], font_size=17)

    # --- Slide 6: Fonctionnalités ---
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, WHITE)
    add_title_bar(slide, "Fonctionnalités e-commerce")
    add_bullets(slide, [
        "Recherche et filtres (catégorie, prix, stock)",
        "Panier · Wishlist · Produits similaires · Avis clients",
        "Taxes TPS/TVQ automatiques (14,975 %)",
        "Paiement sécurisé Stripe · Suivi de commande",
        "Comptes client et administrateur (NextAuth)",
    ], font_size=17)

    # --- Slide 7: Technologies ---
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, WHITE)
    add_title_bar(slide, "Technologies utilisées")
    add_bullets(slide, [
        "Next.js 16 · React 19 · TypeScript · Tailwind CSS 4",
        "Shadcn UI · Framer Motion · Zustand",
        "PostgreSQL · Prisma 7 · NextAuth",
        "Stripe · Cloudinary",
        "Architecture i18n : FR (actif), EN et AR prêts",
    ], font_size=17)

    # --- Slide 8: SEO ---
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, WHITE)
    add_title_bar(slide, "Référencement (SEO)")
    add_bullets(slide, [
        "Mots-clés : marché marocain Montréal, épicerie halal, viande halal",
        "Sitemap.xml (73 URLs) · Robots.txt",
        "Données structurées JSON-LD (Schema.org)",
        "Métadonnées Open Graph par page",
        "Accessibilité WCAG · Performance Lighthouse > 90",
    ], font_size=17)

    # --- Slides 9-15: Semaines de stage ---
    weeks = [
        "J'ai analysé les besoins du client et créé le projet Next.js avec TypeScript et Tailwind CSS.",
        "J'ai conçu le design du site, le logo et la navigation avec le mode sombre.",
        "J'ai développé la page d'accueil avec le banner, les catégories et la carte Google Maps.",
        "J'ai ajouté 52 produits, les catégories, les filtres de recherche et les fiches produit.",
        "J'ai créé le panier, le paiement, la livraison et la connexion des utilisateurs.",
        "J'ai développé le tableau de bord admin et optimisé le référencement du site (SEO).",
        "J'ai testé le site, corrigé les erreurs, mis à jour l'adresse du magasin et rédigé le rapport final.",
    ]
    for i, text in enumerate(weeks, 1):
        add_week_slide(prs, i, text)

    # --- Slide 16: Admin ---
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, WHITE)
    add_title_bar(slide, "Administration")
    add_bullets(slide, [
        "Tableau de bord : /admin",
        "Gestion des produits (52) · catégories (16)",
        "Gestion des commandes · utilisateurs · promotions",
        "Compte admin : admin@marcheanfa.ca / admin123",
        "Accès protégé par middleware NextAuth",
    ], font_size=17)

    # --- Slide 17: Points forts ---
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, WHITE)
    add_title_bar(slide, "Points forts")
    add_bullets(slide, [
        "Image premium alignée avec une épicerie haut de gamme",
        "Catalogue complet avec parcours d'achat fonctionnel",
        "Adapté au marché montréalais (taxes, livraison, halal)",
        "Architecture évolutive et maintenable",
        "SEO local optimisé pour Google",
    ])

    # --- Slide 18: Conclusion ---
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, GREEN)
    box = slide.shapes.add_textbox(Inches(0.8), Inches(2.5), Inches(8.4), Inches(3))
    tf = box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = "Conclusion"
    p.font.size = Pt(32)
    p.font.bold = True
    p.font.color.rgb = GOLD
    p.alignment = PP_ALIGN.CENTER

    p2 = tf.add_paragraph()
    p2.text = (
        "Marché Anfa est une vitrine e-commerce complète et professionnelle, "
        "prête pour la démonstration et la mise en production."
    )
    p2.font.size = Pt(20)
    p2.font.color.rgb = WHITE
    p2.alignment = PP_ALIGN.CENTER
    p2.space_before = Pt(24)

    p3 = tf.add_paragraph()
    p3.text = "Merci pour votre attention"
    p3.font.size = Pt(18)
    p3.font.color.rgb = GOLD
    p3.alignment = PP_ALIGN.CENTER
    p3.space_before = Pt(36)

    out = r"C:\Users\SALIM\marche-anfa\RAPPORT-PRESENTATION.pptx"
    prs.save(out)
    print(f"Created: {out}")


if __name__ == "__main__":
    main()
