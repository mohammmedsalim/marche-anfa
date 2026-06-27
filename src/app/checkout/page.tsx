"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CreditCard, Store, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { products, getEffectivePrice } from "@/lib/data/products";
import { useCartStore } from "@/stores/cart-store";
import { formatPrice, calculateTaxes } from "@/lib/utils";
import { getDictionary } from "@/lib/i18n";
import { storeInfo } from "@/lib/store-info";
import { toast } from "sonner";
import type { DeliveryMethod } from "@/types";

const t = getDictionary("fr");
const SHIPPING_THRESHOLD = 75;
const SHIPPING_COST = 9.99;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, clearCart } = useCartStore();
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("DELIVERY");
  const [loading, setLoading] = useState(false);

  const subtotal = getSubtotal(products);
  const shipping =
    deliveryMethod === "PICKUP"
      ? 0
      : subtotal >= SHIPPING_THRESHOLD || subtotal === 0
        ? 0
        : SHIPPING_COST;
  const tax = calculateTaxes(subtotal);
  const total = subtotal + tax + shipping;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <p className="text-muted-foreground">Votre panier est vide.</p>
        <Button asChild className="mt-4" variant="gold">
          <Link href="/boutique">Retour à la boutique</Link>
        </Button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
          deliveryMethod,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else if (data.demo) {
        clearCart();
        toast.success("Commande confirmée! Numéro: " + data.orderId);
        router.push(`/compte?tab=orders&order=${data.orderId}`);
      } else {
        toast.error(data.error ?? "Erreur lors du paiement");
      }
    } catch {
      toast.error("Erreur de connexion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold">{t.checkout.title}</h1>

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <section className="rounded-xl border border-border bg-card p-6">
            <h2 className="mb-4 font-semibold">Coordonnées</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="firstName">Prénom</Label>
                <Input id="firstName" required className="mt-2" />
              </div>
              <div>
                <Label htmlFor="lastName">Nom</Label>
                <Input id="lastName" required className="mt-2" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="email">Courriel</Label>
                <Input id="email" type="email" required className="mt-2" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="phone">Téléphone</Label>
                <Input id="phone" type="tel" required className="mt-2" />
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-border bg-card p-6">
            <h2 className="mb-4 font-semibold">Mode de livraison</h2>
            <div className="space-y-3">
              {[
                { value: "DELIVERY" as const, icon: Truck, label: t.checkout.delivery, desc: "Livraison sous 24-48h à Montréal" },
                { value: "PICKUP" as const, icon: Store, label: t.checkout.pickup, desc: "Ramassage gratuit en magasin" },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-start gap-4 rounded-lg border p-4 transition-colors ${
                    deliveryMethod === option.value
                      ? "border-gold bg-gold/5"
                      : "border-border hover:border-gold/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    value={option.value}
                    checked={deliveryMethod === option.value}
                    onChange={() => setDeliveryMethod(option.value)}
                    className="mt-1 accent-anfa-green"
                  />
                  <option.icon className="h-5 w-5 text-anfa-green dark:text-gold shrink-0" />
                  <div>
                    <p className="font-medium">{option.label}</p>
                    <p className="text-sm text-muted-foreground">{option.desc}</p>
                  </div>
                </label>
              ))}
            </div>

            {deliveryMethod === "DELIVERY" && (
              <div className="mt-4 space-y-4">
                <div>
                  <Label htmlFor="address">Adresse</Label>
                  <Input id="address" required className="mt-2" placeholder={storeInfo.address.street} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">Ville</Label>
                    <Input id="city" defaultValue="Montréal" required className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="postal">Code postal</Label>
                    <Input id="postal" required className="mt-2" placeholder={storeInfo.address.postalCode} />
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>

        <div>
          <div className="sticky top-24 rounded-xl border border-border bg-card p-6">
            <h2 className="mb-4 font-semibold">Votre commande</h2>
            <ul className="mb-4 space-y-2 text-sm">
              {items.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <li key={item.productId} className="flex justify-between">
                    <span>{item.quantity}× {product.name}</span>
                    <span>{formatPrice(getEffectivePrice(product) * item.quantity)}</span>
                  </li>
                );
              })}
            </ul>
            <Separator className="my-4" />
            <dl className="space-y-2 text-sm">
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
              <Separator className="my-2" />
              <div className="flex justify-between font-bold text-lg">
                <dt>{t.cart.total}</dt>
                <dd className="text-anfa-green dark:text-gold">{formatPrice(total)}</dd>
              </div>
            </dl>

            <Button type="submit" variant="gold" size="lg" className="mt-6 w-full" disabled={loading}>
              <CreditCard className="h-5 w-5" />
              {loading ? "Traitement..." : t.checkout.pay}
            </Button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Paiement sécurisé par Stripe 🔒
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
