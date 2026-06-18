"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Product } from "@/types";
import { getEffectivePrice } from "@/lib/data/products";
import { getCategoryById } from "@/lib/data/categories";
import { formatPrice, averageRating } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";
import { useWishlistStore } from "@/stores/wishlist-store";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const price = getEffectivePrice(product);
  const rating = averageRating(product.reviews.map((r) => r.rating));
  const category = getCategoryById(product.categoryId);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!product.inStock) return;
    addItem(product);
    toast.success(`${product.name} ajouté au panier`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleItem(product.id);
    toast.success(inWishlist ? "Retiré de la liste de souhaits" : "Ajouté à la liste de souhaits");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Card className="group overflow-hidden border-border/60">
        <Link href={`/produit/${product.slug}`} className="block">
          <div className="relative aspect-square overflow-hidden bg-muted">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute left-3 top-3 flex flex-col gap-1.5">
              {product.isPromo && <Badge variant="promo">Promo</Badge>}
              {product.isNew && <Badge variant="gold">Nouveau</Badge>}
              {!product.inStock && <Badge variant="secondary">Épuisé</Badge>}
            </div>
            <button
              onClick={handleWishlist}
              className="absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow-sm transition-colors hover:bg-gold hover:text-anfa-green dark:bg-background/90"
              aria-label={inWishlist ? "Retirer de la liste de souhaits" : "Ajouter à la liste de souhaits"}
            >
              <Heart
                className={`h-4 w-4 ${inWishlist ? "fill-anfa-red text-anfa-red" : "text-muted-foreground"}`}
              />
            </button>
          </div>
          <CardContent className="p-4">
            {category && (
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gold">
                {category.name}
              </p>
            )}
            <h3 className="mb-1 line-clamp-2 font-semibold text-foreground group-hover:text-anfa-green transition-colors">
              {product.name}
            </h3>
            {product.reviews.length > 0 && (
              <div className="mb-2 flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden="true" />
                <span className="text-xs text-muted-foreground">
                  {rating} ({product.reviews.length})
                </span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold text-anfa-green dark:text-gold">
                  {formatPrice(price)}
                </span>
                {product.salePrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatPrice(product.price)}
                  </span>
                )}
              </div>
              {product.weight && (
                <span className="text-xs text-muted-foreground">{product.weight}</span>
              )}
            </div>
          </CardContent>
        </Link>
        <div className="px-4 pb-4">
          <Button
            className="w-full"
            variant="gold"
            size="sm"
            disabled={!product.inStock}
            onClick={handleAddToCart}
          >
            <ShoppingCart className="h-4 w-4" />
            {product.inStock ? "Ajouter" : "Indisponible"}
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
