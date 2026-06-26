"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { products, getEffectivePrice } from "@/lib/data/products";
import { useCartStore } from "@/stores/cart-store";
import { formatPrice, calculateTaxes } from "@/lib/utils";
import { getDictionary } from "@/lib/i18n";

const t = getDictionary("fr");
const SHIPPING_THRESHOLD = 75;
const SHIPPING_COST = 9.99;

export default function CartPage() {
  const { items, updateQuantity, removeItem, getSubtotal } = useCartStore();

  const cartProducts = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { product, quantity: item.quantity } : null;
    })
    .filter(Boolean) as { product: (typeof products)[0]; quantity: number }[];

  const subtotal = getSubtotal(products);
  const shipping = subtotal >= SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_COST;
  const tax = calculateTaxes(subtotal);
  const total = subtotal + tax + shipping;

  if (cartProducts.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold">{t.cart.title}</h1>
        <p className="mt-4 text-muted-foreground">{t.cart.empty}</p>
        <Button asChild className="mt-8" variant="gold">
          <Link href="/boutique">{t.cart.continue}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold">{t.cart.title}</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {cartProducts.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex gap-4 rounded-xl border border-border bg-card p-4"
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <Link href={`/produit/${product.slug}`} className="font-semibold hover:text-anfa-green">
                    {product.name}
                  </Link>
                  <p className="text-sm text-muted-foreground">{product.weight}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-lg border border-border">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      aria-label="Diminuer"
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center text-sm">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      aria-label="Augmenter"
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-anfa-green dark:text-gold">
                      {formatPrice(getEffectivePrice(product) * quantity)}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem(product.id)}
                      aria-label="Supprimer"
                      className="text-anfa-red hover:text-anfa-red"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-card p-6 h-fit sticky top-24">
          <h2 className="mb-4 font-semibold text-lg">Résumé</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt>{t.cart.subtotal}</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>{t.cart.tax}</dt>
              <dd>{formatPrice(tax)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>{t.cart.shipping}</dt>
              <dd>{shipping === 0 ? "Gratuit" : formatPrice(shipping)}</dd>
            </div>
            {subtotal < SHIPPING_THRESHOLD && subtotal > 0 && (
              <p className="text-xs text-muted-foreground">
                Livraison gratuite dès {formatPrice(SHIPPING_THRESHOLD)}
              </p>
            )}
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <dt>{t.cart.total}</dt>
              <dd className="text-anfa-green dark:text-gold">{formatPrice(total)}</dd>
            </div>
          </dl>
          <Button asChild variant="gold" className="mt-6 w-full" size="lg">
            <Link href="/checkout">{t.cart.checkout}</Link>
          </Button>
          <Button asChild variant="ghost" className="mt-2 w-full">
            <Link href="/boutique">{t.cart.continue}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
