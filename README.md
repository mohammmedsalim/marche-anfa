# Marché Anfa — Site e-commerce

Plateforme e-commerce moderne pour **Marché Anfa**, épicerie marocaine halal située à **Saint-Léonard, Montréal** (8892 Boul Langelier, QC H1P 3C8).

## Stack technique

- **Next.js 16** · React 19 · TypeScript
- **Tailwind CSS 4** · Shadcn UI · Framer Motion
- **Zustand** (panier, wishlist)
- **NextAuth 5** · **Stripe** · **Prisma 7** · **Cloudinary**
- i18n FR / EN / AR · SEO (sitemap, robots, JSON-LD)

## Fonctionnalités

- Catalogue de 52 produits, 12 catégories
- Panier, wishlist, filtres boutique
- Checkout avec taxes TPS/TVQ, livraison Montréal ou ramassage
- Authentification et espace admin
- Mode sombre, responsive, animations fluides

## Démarrage

```bash
npm install
cp .env.example .env
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

### Compte démo admin

- Email : `admin@marcheanfa.ca`
- Mot de passe : `admin123`

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build production |
| `npm run db:seed` | Peupler la base de données |
| `npm run lint` | Vérification ESLint |

## Structure

```
src/
├── app/           # Pages et routes API
├── components/    # UI, layout, shop, home
├── lib/           # Données, i18n, utils, Stripe
└── stores/        # Zustand (panier, wishlist)
```

## Auteur

**SALIM MOHAMMED** — Projet de fin d'études / stage  
GitHub : [mohammmedsalim](https://github.com/mohammmedsalim)

## Licence

Projet privé — usage éducatif et démonstration.
