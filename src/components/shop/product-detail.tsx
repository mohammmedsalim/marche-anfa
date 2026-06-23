"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Heart, Minus, Plus, ShoppingCart, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/shop/product-card";
import { ReviewsList, StarRating } from "@/components/shop/star-rating";
import {
  getProductBySlug,
  getSimilarProducts,
  getEffectivePrice,
  products,
} from "@/lib/data/products";
import { getCategoryById } from "@/lib/data/categories";
import { formatPrice, averageRating } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";
import { useWishlistStore } from "@/stores/wishlist-store";
import { getDictionary } from "@/lib/i18n";

const t = getDictionary("fr");

interface ProductDetailProps {
  slug: string;
}

export function ProductDetail({ slug }: ProductDetailProps) {
  const product = getProductBySlug(slug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();

  if (!product) notFound();

  const price = getEffectivePrice(product);
  const category = getCategoryById(product.categoryId);
  const similar = getSimilarProducts(product);
  const rating = averageRating(product.reviews.map((r) => r.rating));
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!product.inStock) return;
    addItem(product, quantity);
    toast.success(`${quantity} × ${product.name} ajouté au panier`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm text-muted-foreground" aria-label="Fil d'Ariane">
        <Link href="/boutique" className="hover:text-anfa-green">Boutique</Link>
        {category && (
          <>
            <span className="mx-2">/</span>
            <Link href={`/categories/${category.slug}`} className="hover:text-anfa-green">
              {category.name}
            </Link>
          </>
        )}
        <span className="mx-2">/</span>
        <span>{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-muted">
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <div className="absolute left-4 top-4 flex flex-col gap-2">
              {product.isPromo && <Badge variant="promo">Promo</Badge>}
              {product.isNew && <Badge variant="gold">Nouveau</Badge>}
            </div>
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setSelectedImage(i)}
                  className={`relative h-20 w-20 overflow-hidden rounded-lg border-2 transition-colors ${
                    selectedImage === i ? "border-gold" : "border-border"
                  }`}
                  aria-label={`Image ${i + 1}`}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          {category && (
            <p className="mb-2 text-sm font-medium uppercase tracking-wide text-gold">
              {category.name}
            </p>
          )}
          <h1 className="text-3xl font-bold">{product.name}</h1>

          {product.reviews.length > 0 && (
            <div className="mt-3 flex items-center gap-2">
              <StarRating rating={rating} />
              <span className="text-sm text-muted-foreground">
                ({product.reviews.length} avis)
              </span>
            </div>
          )}

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-anfa-green dark:text-gold">
              {formatPrice(price)}
            </span>
            {product.salePrice && (
              <span className="text-lg text-muted-foreground line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          <p className="mt-4 text-muted-foreground leading-relaxed">{product.description}</p>

          <dl className="mt-6 space-y-3 rounded-xl border border-border bg-muted/30 p-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">{t.product.origin}</dt>
              <dd className="font-medium">{product.origin}</dd>
            </div>
            {product.weight && (
              <div className="flex justify-between">
                <dt className="text-muted-foreground">{t.product.weight}</dt>
                <dd className="font-medium">{product.weight}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Disponibilité</dt>
              <dd className={product.inStock ? "font-medium text-green-600" : "font-medium text-anfa-red"}>
                {product.inStock ? t.product.inStock : t.product.outOfStock}
              </dd>
            </div>
            {product.ingredients && (
              <div>
                <dt className="text-muted-foreground mb-1">{t.product.ingredients}</dt>
                <dd>{product.ingredients}</dd>
              </div>
            )}
            <div className="flex items-start gap-2 pt-2 border-t border-border">
              <ShieldCheck className="h-4 w-4 mt-0.5 text-anfa-green dark:text-gold shrink-0" />
              <div>
                <dt className="font-medium">{t.product.halal}</dt>
                <dd className="text-muted-foreground">{product.halalInfo}</dd>
              </div>
            </div>
          </dl>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center rounded-lg border border-border">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Diminuer la quantité"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center font-medium" aria-live="polite">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Augmenter la quantité"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              variant="gold"
              size="lg"
              className="flex-1"
              disabled={!product.inStock}
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-5 w-5" />
              {t.product.addToCart}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                toggleItem(product.id);
                toast.success(inWishlist ? "Retiré de la liste de souhaits" : "Ajouté à la liste de souhaits");
              }}
              aria-label={t.product.addToWishlist}
            >
              <Heart className={`h-5 w-5 ${inWishlist ? "fill-anfa-red text-anfa-red" : ""}`} />
            </Button>
          </div>
        </div>
      </div>

      {product.reviews.length > 0 && (
        <section className="mt-16" aria-labelledby="reviews-title">
          <h2 id="reviews-title" className="mb-6 text-2xl font-bold">
            {t.product.reviews}
          </h2>
          <ReviewsList reviews={product.reviews} />
        </section>
      )}

      {similar.length > 0 && (
        <section className="mt-16" aria-labelledby="similar-title">
          <h2 id="similar-title" className="mb-6 text-2xl font-bold">
            {t.product.similar}
          </h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {similar.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export function getAllProductSlugs() {
  return products.map((p) => p.slug);
}
