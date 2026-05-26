import type { Product, Review } from "@/types";
import { slugify } from "@/lib/utils";

function reviews(names: string[], ratings: number[]): Review[] {
  const comments = [
    "Excellent produit, fraîcheur garantie!",
    "Qualité authentique, je recommande vivement.",
    "Livraison rapide et produit conforme à la description.",
    "Saveur incomparable, comme au Maroc!",
    "Mon épicerie préférée à Montréal.",
  ];
  return names.map((author, i) => ({
    id: `rev-${slugify(author)}-${i}`,
    author,
    rating: ratings[i] ?? 5,
    comment: comments[i % comments.length],
    date: new Date(2025, 10 - (i % 6), 15 - i).toISOString(),
  }));
}

const img = (id: string) => `https://images.unsplash.com/${id}?w=800&q=80`;

export const products: Product[] = [
  // Viandes - Bœuf
  { id: "p1", slug: "steak-boeuf-halal", name: "Steak de bœuf halal", description: "Steak de bœuf halal tendre, parfait pour le grill.", origin: "Québec, Canada", price: 18.99, salePrice: 15.99, images: [img("photo-1588347818037-65478f7f1b7c"), img("photo-1603048297172-c92544798d5a")], categoryId: "boeuf", subcategory: "Bœuf", inStock: true, weight: "500 g", halalInfo: "Certifié halal par AVS", featured: true, isPromo: true, reviews: reviews(["Karim B.", "Fatima L."], [5, 4]), tags: ["viande halal", "bœuf"] },
  { id: "p2", slug: "boeuf-hache-halal", name: "Bœuf haché halal", description: "Bœuf haché extra maigre, idéal pour kefta et burgers.", origin: "Québec, Canada", price: 12.99, images: [img("photo-1607623814075-e51df1bdc82f")], categoryId: "boeuf", inStock: true, weight: "454 g", halalInfo: "Certifié halal par AVS", featured: true, reviews: reviews(["Ahmed M."], [5]), tags: ["viande halal"] },
  { id: "p3", slug: "cotes-boeuf-halal", name: "Côtes de bœuf halal", description: "Côtes de bœuf halal à griller, saveur intense.", origin: "Québec, Canada", price: 22.99, images: [img("photo-1558030006-450675393462")], categoryId: "boeuf", inStock: true, weight: "600 g", halalInfo: "Certifié halal par AVS", reviews: reviews(["Youssef K."], [5]) },
  { id: "p4", slug: "jarret-boeuf-halal", name: "Jarret de bœuf halal", description: "Jarret de bœuf pour tajines et ragoûts mijotés.", origin: "Québec, Canada", price: 16.49, images: [img("photo-1603048297172-c92544798d5a")], categoryId: "boeuf", inStock: true, weight: "800 g", halalInfo: "Certifié halal par AVS", reviews: reviews(["Samira T."], [4]) },
  // Viandes - Agneau
  { id: "p5", slug: "gigot-agneau-halal", name: "Gigot d'agneau halal", description: "Gigot d'agneau halal tendre pour vos fêtes.", origin: "Québec, Canada", price: 24.99, salePrice: 21.99, images: [img("photo-1546833999-b9f581a1996d")], categoryId: "agneau", inStock: true, weight: "1 kg", halalInfo: "Certifié halal par AVS", featured: true, isPromo: true, reviews: reviews(["Hassan R.", "Nadia O."], [5, 5]) },
  { id: "p6", slug: "cotes-agneau-halal", name: "Côtelettes d'agneau halal", description: "Côtelettes d'agneau halal, parfaites au barbecue.", origin: "Québec, Canada", price: 19.99, images: [img("photo-1546833999-b9f581a1996d")], categoryId: "agneau", inStock: true, weight: "500 g", halalInfo: "Certifié halal par AVS", featured: true, reviews: reviews(["Omar S."], [5]) },
  { id: "p7", slug: "epaule-agneau-halal", name: "Épaule d'agneau halal", description: "Épaule d'agneau pour tajine aux pruneaux.", origin: "Québec, Canada", price: 17.49, images: [img("photo-1546833999-b9f581a1996d")], categoryId: "agneau", inStock: true, weight: "750 g", halalInfo: "Certifié halal par AVS", reviews: reviews(["Leila A."], [4]) },
  { id: "p8", slug: "hache-agneau-halal", name: "Agneau haché halal", description: "Agneau haché pour kefta et boulettes marocaines.", origin: "Québec, Canada", price: 14.99, images: [img("photo-1546833999-b9f581a1996d")], categoryId: "agneau", inStock: true, weight: "454 g", halalInfo: "Certifié halal par AVS", reviews: reviews(["Rachid M."], [5]) },
  // Viandes - Poulet
  { id: "p9", slug: "poulet-entier-halal", name: "Poulet entier halal", description: "Poulet entier halal frais, élevé au grain.", origin: "Québec, Canada", price: 11.99, images: [img("photo-1604503468506-a8da13d4a9d8")], categoryId: "poulet", inStock: true, weight: "1.5 kg", halalInfo: "Certifié halal par AVS", featured: true, reviews: reviews(["Amina B."], [5]) },
  { id: "p10", slug: "cuisses-poulet-halal", name: "Cuisses de poulet halal", description: "Cuisses de poulet halal pour tajine au citron.", origin: "Québec, Canada", price: 9.99, salePrice: 7.99, images: [img("photo-1604503468506-a8da13d4a9d8")], categoryId: "poulet", inStock: true, weight: "1 kg", halalInfo: "Certifié halal par AVS", isPromo: true, reviews: reviews(["Khalid F."], [4]) },
  { id: "p11", slug: "filet-poulet-halal", name: "Filets de poulet halal", description: "Filets de poulet halal sans peau, sans os.", origin: "Québec, Canada", price: 13.49, images: [img("photo-1604503468506-a8da13d4a9d8")], categoryId: "poulet", inStock: true, weight: "600 g", halalInfo: "Certifié halal par AVS", reviews: reviews(["Sara H."], [5]) },
  { id: "p12", slug: "ailes-poulet-halal", name: "Ailes de poulet halal", description: "Ailes de poulet halal pour grillades épicées.", origin: "Québec, Canada", price: 8.99, images: [img("photo-1604503468506-a8da13d4a9d8")], categoryId: "poulet", inStock: true, weight: "800 g", halalInfo: "Certifié halal par AVS", reviews: reviews(["Mehdi Z."], [4]) },
  // Viandes - Veau
  { id: "p13", slug: "escalope-veau-halal", name: "Escalopes de veau halal", description: "Escalopes de veau halal fines et tendres.", origin: "Québec, Canada", price: 21.99, images: [img("photo-1558030006-450675393462")], categoryId: "veau", inStock: true, weight: "400 g", halalInfo: "Certifié halal par AVS", reviews: reviews(["Imane C."], [5]) },
  { id: "p14", slug: "os-buco-veau-halal", name: "Osso buco de veau halal", description: "Tranches de veau avec moelle pour mijotage.", origin: "Québec, Canada", price: 18.49, images: [img("photo-1558030006-450675393462")], categoryId: "veau", inStock: false, weight: "700 g", halalInfo: "Certifié halal par AVS", reviews: reviews(["Tarik N."], [4]) },
  // Fruits et légumes
  { id: "p15", slug: "tomates-fraiches", name: "Tomates fraîches", description: "Tomates mûres et juteuses, cueillies à maturité.", origin: "Québec, Canada", price: 3.99, images: [img("photo-1546094096-0df4bcaaa337")], categoryId: "fruits-legumes", inStock: true, weight: "1 kg", halalInfo: "Produit végétal", featured: true, reviews: reviews(["Zineb M."], [5]), tags: ["fruits légumes frais"] },
  { id: "p16", slug: "citrons-confits", name: "Citrons confits marocains", description: "Citrons confits traditionnels pour tajines.", origin: "Maroc", price: 7.99, images: [img("photo-1592921876307-616a02622427")], categoryId: "fruits-legumes", inStock: true, weight: "350 g", ingredients: "Citrons, sel, eau", halalInfo: "Produit végétal", isNew: true, reviews: reviews(["Houda L."], [5]) },
  { id: "p17", slug: "oranges-navel", name: "Oranges Navel", description: "Oranges juteuses et sucrées.", origin: "Maroc", price: 4.99, images: [img("photo-1547514704-5ec1-69385a077e4")], categoryId: "fruits-legumes", inStock: true, weight: "2 kg", halalInfo: "Produit végétal", reviews: reviews(["Jamal P."], [4]) },
  { id: "p18", slug: "poivrons-tricolores", name: "Poivrons tricolores", description: "Poivrons rouges, jaunes et verts frais.", origin: "Québec, Canada", price: 5.49, images: [img("photo-1563565375-3ced7c1d8c4f")], categoryId: "fruits-legumes", inStock: true, weight: "750 g", halalInfo: "Produit végétal", reviews: reviews(["Nour E."], [5]) },
  { id: "p19", slug: "aubergines-fraiches", name: "Aubergines fraîches", description: "Aubergines pour zaalouk et tajines.", origin: "Québec, Canada", price: 3.49, images: [img("photo-1658666686782-d67a4c9f9880")], categoryId: "fruits-legumes", inStock: true, weight: "1 kg", halalInfo: "Produit végétal", reviews: reviews(["Bilal K."], [4]) },
  { id: "p20", slug: "persil-corriandre", name: "Persil et coriandre frais", description: "Botte de persil et coriandre pour chermoula.", origin: "Québec, Canada", price: 2.49, images: [img("photo-1618375626775-cb117e7a3989")], categoryId: "fruits-legumes", inStock: true, weight: "200 g", halalInfo: "Produit végétal", reviews: reviews(["Salma R."], [5]) },
  // Jus et boissons
  { id: "p21", slug: "jus-orange-frais", name: "Jus d'orange frais", description: "Jus d'orange pressé, sans conservateurs.", origin: "Maroc", price: 5.99, images: [img("photo-1622597467836-fbc1d4d0ef11")], categoryId: "jus-boissons", inStock: true, weight: "1 L", ingredients: "Jus d'orange 100%", halalInfo: "Produit végétal", featured: true, reviews: reviews(["Adil B."], [5]) },
  { id: "p22", slug: "the-menthe-marocain", name: "Thé à la menthe marocain", description: "Thé vert Gunpowder et feuilles de menthe séchées.", origin: "Maroc", price: 8.99, salePrice: 6.99, images: [img("photo-1556679723-b98d887c56ce")], categoryId: "jus-boissons", inStock: true, weight: "200 g", halalInfo: "Produit végétal", isPromo: true, reviews: reviews(["Malika S."], [5]) },
  { id: "p23", slug: "jus-grenade", name: "Jus de grenade", description: "Jus de grenade pur, riche en antioxydants.", origin: "Maroc", price: 6.49, images: [img("photo-1603569283847-aa2954f4a160")], categoryId: "jus-boissons", inStock: true, weight: "750 ml", halalInfo: "Produit végétal", isNew: true, reviews: reviews(["Yasmin A."], [4]) },
  { id: "p24", slug: "eau-rose", name: "Eau de rose", description: "Eau de rose distillée pour pâtisseries et boissons.", origin: "Maroc", price: 9.99, images: [img("photo-1608571423902-eed4a5ad8108")], categoryId: "jus-boissons", inStock: true, weight: "250 ml", halalInfo: "Produit végétal", reviews: reviews(["Hanae T."], [5]) },
  // Épicerie marocaine
  { id: "p25", slug: "semoule-extra-fine", name: "Semoule extra fine", description: "Semoule de blé dur pour couscous royal.", origin: "Maroc", price: 4.99, images: [img("photo-1586201375761-83865001e31c")], categoryId: "epicerie-marocaine", inStock: true, weight: "1 kg", ingredients: "Semoule de blé dur", halalInfo: "Produit végétal", featured: true, reviews: reviews(["Mustapha L."], [5]) },
  { id: "p26", slug: "harissa-traditionnelle", name: "Harissa traditionnelle", description: "Pâte de piment forte, recette familiale.", origin: "Maroc", price: 5.49, images: [img("photo-1596040033229-a9821ebd058d")], categoryId: "epicerie-marocaine", inStock: true, weight: "200 g", ingredients: "Piments rouges, ail, huile d'olive, épices", halalInfo: "Produit végétal", reviews: reviews(["Farida K."], [5]) },
  { id: "p27", slug: "miel-orange", name: "Miel d'oranger", description: "Miel pur d'oranger du Rif marocain.", origin: "Maroc", price: 14.99, images: [img("photo-1587049352846-4a037e11a0b5")], categoryId: "epicerie-marocaine", inStock: true, weight: "500 g", halalInfo: "Produit végétal", reviews: reviews(["Anas M."], [5]) },
  { id: "p28", slug: "amlou-amandes", name: "Amlou aux amandes", description: "Pâte d'amandes, argan et miel – spécialité du Sud.", origin: "Maroc", price: 16.99, salePrice: 13.99, images: [img("photo-1599599812120-5930a74c0e0a")], categoryId: "epicerie-marocaine", inStock: true, weight: "350 g", ingredients: "Amandes, huile d'argan, miel", halalInfo: "Produit végétal", isPromo: true, isNew: true, reviews: reviews(["Latifa B."], [5]) },
  { id: "p29", slug: "confiture-figues", name: "Confiture de figues", description: "Confiture artisanale de figues du Maroc.", origin: "Maroc", price: 7.49, images: [img("photo-1615485925615-ef5295770a5a")], categoryId: "epicerie-marocaine", inStock: true, weight: "300 g", halalInfo: "Produit végétal", reviews: reviews(["Reda H."], [4]) },
  // Épices marocaines
  { id: "p30", slug: "ras-el-hanout", name: "Ras el hanout", description: "Mélange de 27 épices, recette authentique.", origin: "Maroc", price: 6.99, images: [img("photo-1596040033229-a9821ebd058d")], categoryId: "epices-marocaines", inStock: true, weight: "100 g", halalInfo: "Produit végétal", featured: true, reviews: reviews(["Khadija O."], [5]) },
  { id: "p31", slug: "safran-taliouine", name: "Safran de Taliouine", description: "Safran pur de Taliouine, filaments entiers.", origin: "Maroc", price: 24.99, images: [img("photo-1596040033229-a9821ebd058d")], categoryId: "epices-marocaines", inStock: true, weight: "2 g", halalInfo: "Produit végétal", reviews: reviews(["Hamza E."], [5]) },
  { id: "p32", slug: "cumin-moulu", name: "Cumin moulu", description: "Cumin moulu fraîchement torréfié.", origin: "Maroc", price: 3.99, images: [img("photo-1596040033229-a9821ebd058d")], categoryId: "epices-marocaines", inStock: true, weight: "100 g", halalInfo: "Produit végétal", reviews: reviews(["Nadia F."], [4]) },
  { id: "p33", slug: "paprika-doux", name: "Paprika doux", description: "Paprika doux pour tajines et marinades.", origin: "Maroc", price: 3.49, images: [img("photo-1596040033229-a9821ebd058d")], categoryId: "epices-marocaines", inStock: true, weight: "100 g", halalInfo: "Produit végétal", reviews: reviews(["Issam R."], [5]) },
  { id: "p34", slug: "melange-tajine", name: "Mélange pour tajine", description: "Mélange d'épices prêt à l'emploi pour tajines.", origin: "Maroc", price: 5.99, salePrice: 4.49, images: [img("photo-1596040033229-a9821ebd058d")], categoryId: "epices-marocaines", inStock: true, weight: "80 g", halalInfo: "Produit végétal", isPromo: true, reviews: reviews(["Souad M."], [5]) },
  // Huiles d'olive
  { id: "p35", slug: "huile-olive-extra-vierge", name: "Huile d'olive extra vierge", description: "Huile d'olive extra vierge de Meknès, première pression à froid.", origin: "Maroc", price: 18.99, images: [img("photo-1474979266404-7eaacbcd87c5")], categoryId: "huiles-olive", inStock: true, weight: "750 ml", halalInfo: "Produit végétal", featured: true, reviews: reviews(["Abdelkader S."], [5]) },
  { id: "p36", slug: "huile-olive-infusee", name: "Huile d'olive infusée citron", description: "Huile d'olive infusée au citron confit.", origin: "Maroc", price: 12.99, images: [img("photo-1474979266404-7eaacbcd87c5")], categoryId: "huiles-olive", inStock: true, weight: "250 ml", halalInfo: "Produit végétal", isNew: true, reviews: reviews(["Meriem L."], [4]) },
  // Olives
  { id: "p37", slug: "olives-violettes", name: "Olives violettes de Fès", description: "Olives violettes marinées aux herbes.", origin: "Maroc", price: 8.99, images: [img("photo-1578662996442-48f60103fc96")], categoryId: "olives", inStock: true, weight: "500 g", ingredients: "Olives, herbes, citron, huile d'olive", halalInfo: "Produit végétal", reviews: reviews(["Hicham B."], [5]) },
  { id: "p38", slug: "olives-citron-confit", name: "Olives au citron confit", description: "Olives vertes farcies au citron confit.", origin: "Maroc", price: 9.49, images: [img("photo-1578662996442-48f60103fc96")], categoryId: "olives", inStock: true, weight: "400 g", halalInfo: "Produit végétal", reviews: reviews(["Zakia N."], [5]) },
  { id: "p39", slug: "olives-marinees-epices", name: "Olives marinées aux épices", description: "Olives noires marinées aux épices marocaines.", origin: "Maroc", price: 7.99, salePrice: 5.99, images: [img("photo-1578662996442-48f60103fc96")], categoryId: "olives", inStock: true, weight: "450 g", halalInfo: "Produit végétal", isPromo: true, reviews: reviews(["Driss A."], [4]) },
  // Dattes
  { id: "p40", slug: "dattes-medjool", name: "Dattes Medjool premium", description: "Dattes Medjool extra larges, goût caramel.", origin: "Maroc", price: 15.99, images: [img("photo-1589924691995-400dc9ecc119")], categoryId: "dattes", inStock: true, weight: "500 g", halalInfo: "Produit végétal", featured: true, reviews: reviews(["Aicha K."], [5]) },
  { id: "p41", slug: "dattes-deglet-nour", name: "Dattes Deglet Nour", description: "Dattes Deglet Nour translucides et sucrées.", origin: "Maroc", price: 11.99, images: [img("photo-1589924691995-400dc9ecc119")], categoryId: "dattes", inStock: true, weight: "750 g", halalInfo: "Produit végétal", reviews: reviews(["Mounir T."], [5]) },
  { id: "p42", slug: "dattes-farcies-amandes", name: "Dattes farcies aux amandes", description: "Dattes Medjool farcies aux amandes grillées.", origin: "Maroc", price: 13.99, salePrice: 10.99, images: [img("photo-1589924691995-400dc9ecc119")], categoryId: "dattes", inStock: true, weight: "300 g", halalInfo: "Produit végétal", isPromo: true, reviews: reviews(["Loubna S."], [5]) },
  // Pâtisseries
  { id: "p43", slug: "chebakia-miel", name: "Chebakia au miel", description: "Chebakia traditionnelle enroulée au sésame et miel.", origin: "Maroc", price: 12.99, images: [img("photo-1578985545064-699028b21410")], categoryId: "patisseries", inStock: true, weight: "500 g", ingredients: "Farine, sésame, miel, huile, épices", halalInfo: "Produit végétal", featured: true, reviews: reviews(["Wafa M."], [5]) },
  { id: "p44", slug: "cornes-gazelle", name: "Cornes de gazelle", description: "Pâtisserie fine aux amandes et eau de fleur d'oranger.", origin: "Maroc", price: 14.99, images: [img("photo-1578985545064-699028b21410")], categoryId: "patisseries", inStock: true, weight: "400 g", ingredients: "Amandes, farine, sucre glace, eau de fleur d'oranger", halalInfo: "Produit végétal", isNew: true, reviews: reviews(["Rim H."], [5]) },
  { id: "p45", slug: "makroud-amandes", name: "Makroud aux amandes", description: "Gâteau de semoule frit garni d'amandes et miel.", origin: "Maroc", price: 10.99, images: [img("photo-1578985545064-699028b21410")], categoryId: "patisseries", inStock: true, weight: "350 g", halalInfo: "Produit végétal", reviews: reviews(["Said B."], [4]) },
  { id: "p46", slug: "ghriba-amandes", name: "Ghriba aux amandes", description: "Biscuits marocains fondants aux amandes.", origin: "Maroc", price: 8.99, salePrice: 6.99, images: [img("photo-1578985545064-699028b21410")], categoryId: "patisseries", inStock: true, weight: "300 g", halalInfo: "Produit végétal", isPromo: true, reviews: reviews(["Hanane R."], [5]) },
  // Surgelés
  { id: "p47", slug: "msemen-surgeles", name: "Msemen surgelés", description: "Crêpes feuilletées marocaines, prêtes à cuire.", origin: "Maroc", price: 6.99, images: [img("photo-1626204050102-5fec3177a134")], categoryId: "surgeles", inStock: true, weight: "600 g (6 unités)", ingredients: "Farine, semoule, beurre, eau", halalInfo: "Produit végétal", featured: true, reviews: reviews(["Nabil K."], [5]) },
  { id: "p48", slug: "briouates-fromage", name: "Briouates au fromage", description: "Briouates croustillantes au fromage, surgelées.", origin: "Maroc", price: 9.99, images: [img("photo-1626204050102-5fec3177a134")], categoryId: "surgeles", inStock: true, weight: "400 g", halalInfo: "Produit laitier halal", reviews: reviews(["Ghita L."], [4]) },
  { id: "p49", slug: "batbout-surgeles", name: "Batbout surgelés", description: "Petits pains marocains moelleux à garnir.", origin: "Maroc", price: 5.99, images: [img("photo-1626204050102-5fec3177a134")], categoryId: "surgeles", inStock: true, weight: "500 g (8 unités)", halalInfo: "Produit végétal", isNew: true, reviews: reviews(["Amine Z."], [5]) },
  // Laitiers
  { id: "p50", slug: "fromage-beldi", name: "Fromage Beldi", description: "Fromage frais traditionnel marocain.", origin: "Maroc", price: 7.99, images: [img("photo-1486297678162-eb2a19b0a32d")], categoryId: "laitiers", inStock: true, weight: "250 g", halalInfo: "Produit laitier halal", featured: true, reviews: reviews(["Salima O."], [5]) },
  { id: "p51", slug: "yaourt-nature", name: "Yaourt nature artisanal", description: "Yaourt nature épais, recette traditionnelle.", origin: "Québec, Canada", price: 4.49, images: [img("photo-1486297678162-eb2a19b0a32d")], categoryId: "laitiers", inStock: true, weight: "500 g", halalInfo: "Produit laitier halal", reviews: reviews(["Karima D."], [4]) },
  { id: "p52", slug: "beurre-clarifie", name: "Beurre clarifié (Smen)", description: "Beurre clarifié aromatisé, indispensable en cuisine marocaine.", origin: "Maroc", price: 9.99, salePrice: 7.99, images: [img("photo-1486297678162-eb2a19b0a32d")], categoryId: "laitiers", inStock: true, weight: "200 g", halalInfo: "Produit laitier halal", isPromo: true, reviews: reviews(["Toufik M."], [5]) },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categoryId: string): Product[] {
  const childIds = products
    .filter((p) => p.categoryId === categoryId)
    .map((p) => p.categoryId);
  return products.filter(
    (p) =>
      p.categoryId === categoryId ||
      (categoryId === "viandes-halal" &&
        ["boeuf", "agneau", "poulet", "veau"].includes(p.categoryId))
  );
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getNewProducts(): Product[] {
  return products.filter((p) => p.isNew);
}

export function getPromoProducts(): Product[] {
  return products.filter((p) => p.isPromo);
}

export function getBestSellers(): Product[] {
  return products
    .filter((p) => p.reviews.length > 0)
    .sort((a, b) => b.reviews.length - a.reviews.length)
    .slice(0, 8);
}

export function getSimilarProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, limit);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags?.some((t) => t.toLowerCase().includes(q)) ||
      p.categoryId.includes(q)
  );
}

export function filterProducts(options: {
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  query?: string;
}): Product[] {
  let result = options.query ? searchProducts(options.query) : [...products];

  if (options.categoryId) {
    result = result.filter((p) => {
      if (options.categoryId === "viandes-halal") {
        return ["boeuf", "agneau", "poulet", "veau"].includes(p.categoryId);
      }
      return p.categoryId === options.categoryId;
    });
  }

  if (options.minPrice !== undefined) {
    result = result.filter((p) => (p.salePrice ?? p.price) >= options.minPrice!);
  }

  if (options.maxPrice !== undefined) {
    result = result.filter((p) => (p.salePrice ?? p.price) <= options.maxPrice!);
  }

  if (options.inStock !== undefined) {
    result = result.filter((p) => p.inStock === options.inStock);
  }

  return result;
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice ?? product.price;
}
