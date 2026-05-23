import type { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "viandes-halal",
    slug: "viandes-halal",
    name: "Viandes Halal",
    description: "Viandes fraîches certifiées halal – bœuf, agneau, poulet et veau.",
    image: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=800&q=80",
  },
  {
    id: "boeuf",
    slug: "boeuf",
    name: "Bœuf",
    description: "Coupes de bœuf halal de première qualité.",
    image: "https://images.unsplash.com/photo-1588347818037-65478f7f1b7c?w=800&q=80",
    parentId: "viandes-halal",
  },
  {
    id: "agneau",
    slug: "agneau",
    name: "Agneau",
    description: "Agneau tendre et savoureux, idéal pour vos tajines.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80",
    parentId: "viandes-halal",
  },
  {
    id: "poulet",
    slug: "poulet",
    name: "Poulet",
    description: "Poulet halal frais, entier ou découpé.",
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d4a9d8?w=800&q=80",
    parentId: "viandes-halal",
  },
  {
    id: "veau",
    slug: "veau",
    name: "Veau",
    description: "Veau halal délicat pour vos plats traditionnels.",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?w=800&q=80",
    parentId: "viandes-halal",
  },
  {
    id: "fruits-legumes",
    slug: "fruits-legumes",
    name: "Fruits et légumes",
    description: "Produits frais sélectionnés chaque jour.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80",
  },
  {
    id: "jus-boissons",
    slug: "jus-boissons",
    name: "Jus et boissons",
    description: "Jus frais, thés marocains et boissons traditionnelles.",
    image: "https://images.unsplash.com/photo-1622597467836-fbc1d4d0ef11?w=800&q=80",
  },
  {
    id: "epicerie-marocaine",
    slug: "epicerie-marocaine",
    name: "Épicerie marocaine",
    description: "Produits d'épicerie authentiques du Maroc.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80",
  },
  {
    id: "epices-marocaines",
    slug: "epices-marocaines",
    name: "Épices marocaines",
    description: "Ras el hanout, safran, cumin et mélanges traditionnels.",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80",
  },
  {
    id: "huiles-olive",
    slug: "huiles-olive",
    name: "Huiles d'olive",
    description: "Huiles d'olive extra vierge du Maroc.",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&q=80",
  },
  {
    id: "olives",
    slug: "olives",
    name: "Olives",
    description: "Olives marocaines marinées et assaisonnées.",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80",
  },
  {
    id: "dattes",
    slug: "dattes",
    name: "Dattes",
    description: "Dattes Medjool et Deglet Nour de qualité supérieure.",
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=800&q=80",
  },
  {
    id: "patisseries",
    slug: "patisseries",
    name: "Pâtisseries marocaines",
    description: "Chebakia, cornes de gazelle, makroud et douceurs traditionnelles.",
    image: "https://images.unsplash.com/photo-1578985545064-699028b21410?w=800&q=80",
  },
  {
    id: "surgeles",
    slug: "surgeles",
    name: "Produits surgelés",
    description: "Msemen, batbout, briouates et produits congelés marocains.",
    image: "https://images.unsplash.com/photo-1626204050102-5fec3177a134?w=800&q=80",
  },
  {
    id: "laitiers",
    slug: "laitiers",
    name: "Produits laitiers",
    description: "Fromages, yaourts et produits laitiers frais.",
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=800&q=80",
  },
];

export const mainCategories = categories.filter((c) => !c.parentId);

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getSubcategories(parentId: string): Category[] {
  return categories.filter((c) => c.parentId === parentId);
}
