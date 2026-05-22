export interface Dictionary {
  nav: {
    home: string;
    shop: string;
    categories: string;
    promotions: string;
    about: string;
    contact: string;
    cart: string;
    account: string;
    search: string;
    admin: string;
  };
  hero: {
    title: string;
    cta: string;
    subtitle: string;
  };
  home: {
    categories: string;
    bestsellers: string;
    newArrivals: string;
    promotions: string;
    whyUs: string;
    testimonials: string;
    findUs: string;
  };
  product: {
    addToCart: string;
    addToWishlist: string;
    inStock: string;
    outOfStock: string;
    origin: string;
    weight: string;
    ingredients: string;
    halal: string;
    reviews: string;
    similar: string;
  };
  cart: {
    title: string;
    empty: string;
    subtotal: string;
    tax: string;
    shipping: string;
    total: string;
    checkout: string;
    continue: string;
  };
  checkout: {
    title: string;
    delivery: string;
    pickup: string;
    pay: string;
  };
  footer: {
    hours: string;
    address: string;
    phone: string;
    email: string;
    follow: string;
  };
  common: {
    loading: string;
    error: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    viewAll: string;
  };
}

export const fr: Dictionary = {
  nav: {
    home: "Accueil",
    shop: "Boutique",
    categories: "Catégories",
    promotions: "Promotions",
    about: "À propos",
    contact: "Contact",
    cart: "Panier",
    account: "Mon compte",
    search: "Rechercher un produit...",
    admin: "Administration",
  },
  hero: {
    title: "Bienvenue chez Marché Anfa – Votre marché marocain halal à Montréal.",
    cta: "Commander maintenant",
    subtitle: "Produits authentiques, viandes halal certifiées et saveurs du Maroc livrées chez vous.",
  },
  home: {
    categories: "Nos catégories",
    bestsellers: "Meilleures ventes",
    newArrivals: "Nouveautés",
    promotions: "Promotions du moment",
    whyUs: "Pourquoi choisir Marché Anfa ?",
    testimonials: "Ce que disent nos clients",
    findUs: "Nous trouver",
  },
  product: {
    addToCart: "Ajouter au panier",
    addToWishlist: "Ajouter à la liste de souhaits",
    inStock: "En stock",
    outOfStock: "Rupture de stock",
    origin: "Origine",
    weight: "Format",
    ingredients: "Ingrédients",
    halal: "Certification halal",
    reviews: "Avis clients",
    similar: "Produits similaires",
  },
  cart: {
    title: "Votre panier",
    empty: "Votre panier est vide",
    subtotal: "Sous-total",
    tax: "Taxes (TPS/TVQ)",
    shipping: "Livraison",
    total: "Total",
    checkout: "Passer au paiement",
    continue: "Continuer vos achats",
  },
  checkout: {
    title: "Paiement sécurisé",
    delivery: "Livraison à Montréal",
    pickup: "Ramassage en magasin",
    pay: "Payer maintenant",
  },
  footer: {
    hours: "Heures d'ouverture",
    address: "Adresse",
    phone: "Téléphone",
    email: "Courriel",
    follow: "Suivez-nous",
  },
  common: {
    loading: "Chargement...",
    error: "Une erreur est survenue",
    save: "Enregistrer",
    cancel: "Annuler",
    delete: "Supprimer",
    edit: "Modifier",
    viewAll: "Voir tout",
  },
};
