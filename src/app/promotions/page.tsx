import type { Metadata } from "next";
import { ProductCard } from "@/components/shop/product-card";
import { getPromoProducts } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Promotions",
  description: "Profitez de nos promotions sur les produits marocains halal à Montréal.",
};

export default function PromotionsPage() {
  const promos = getPromoProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-xl bg-gradient-to-r from-anfa-red to-anfa-green p-8 text-white">
        <h1 className="text-3xl font-bold">Promotions</h1>
        <p className="mt-2 text-white/90">
          Économisez sur une sélection de produits marocains halal de qualité.
        </p>
      </div>

      {promos.length === 0 ? (
        <p className="text-muted-foreground">Aucune promotion en cours. Revenez bientôt!</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {promos.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
