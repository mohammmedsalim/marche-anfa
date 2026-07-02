"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { signIn, useSession } from "next-auth/react";
import { Heart, Package, User, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ProductCard } from "@/components/shop/product-card";
import { products } from "@/lib/data/products";
import { useWishlistStore } from "@/stores/wishlist-store";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";

const demoOrders = [
  { id: "MA-20250701", date: "2025-07-01", total: 67.45, status: "DELIVERED", items: 4 },
  { id: "MA-20250615", date: "2025-06-15", total: 124.99, status: "DELIVERED", items: 7 },
];

const statusLabels: Record<string, string> = {
  PENDING: "En attente",
  CONFIRMED: "Confirmée",
  PREPARING: "En préparation",
  READY: "Prête",
  DELIVERED: "Livrée",
  CANCELLED: "Annulée",
};

function AccountContent() {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") ?? "account";
  const orderId = searchParams.get("order");
  const { data: session } = useSession();
  const wishlistIds = useWishlistStore((s) => s.items);
  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const email = form.get("email") as string;
    const password = form.get("password") as string;

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);
    if (result?.error) {
      toast.error("Courriel ou mot de passe incorrect");
    } else {
      toast.success(isLogin ? "Connexion réussie!" : "Compte créé avec succès!");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold">Mon compte</h1>

      <div className="flex flex-col gap-8 lg:flex-row">
        <nav className="lg:w-56 shrink-0" aria-label="Navigation du compte">
          <ul className="space-y-1 rounded-xl border border-border bg-card p-2">
            {[
              { id: "account", icon: User, label: "Profil" },
              { id: "orders", icon: Package, label: "Mes commandes" },
              { id: "wishlist", icon: Heart, label: "Liste de souhaits" },
            ].map((item) => (
              <li key={item.id}>
                <Link
                  href={`/compte?tab=${item.id}`}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    tab === item.id
                      ? "bg-anfa-green/10 text-anfa-green"
                      : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex-1">
          {tab === "account" && (
            <div className="max-w-md rounded-xl border border-border bg-card p-6">
              {session?.user ? (
                <div className="space-y-4">
                  <p className="text-lg font-semibold">Bonjour, {session.user.name}</p>
                  <p className="text-sm text-muted-foreground">{session.user.email}</p>
                  {session.user.role === "ADMIN" && (
                    <Button asChild variant="outline" className="w-full">
                      <Link href="/admin">
                        <Shield className="h-4 w-4" />
                        Accéder à l&apos;administration
                      </Link>
                    </Button>
                  )}
                </div>
              ) : (
                <>
                  <div className="mb-6 flex gap-2">
                    <Button
                      variant={isLogin ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setIsLogin(true)}
                    >
                      Connexion
                    </Button>
                    <Button
                      variant={!isLogin ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setIsLogin(false)}
                    >
                      Créer un compte
                    </Button>
                  </div>
                  <form onSubmit={handleAuth} className="space-y-4">
                    {!isLogin && (
                      <div>
                        <Label htmlFor="name">Nom complet</Label>
                        <Input id="name" name="name" required className="mt-2" />
                      </div>
                    )}
                    <div>
                      <Label htmlFor="auth-email">Courriel</Label>
                      <Input id="auth-email" name="email" type="email" required className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="auth-password">Mot de passe</Label>
                      <Input id="auth-password" name="password" type="password" required className="mt-2" minLength={8} />
                    </div>
                    <Button type="submit" variant="gold" className="w-full" disabled={loading}>
                      {loading ? "Traitement..." : isLogin ? "Se connecter" : "Créer mon compte"}
                    </Button>
                  </form>
                  <p className="mt-4 text-xs text-muted-foreground">
                    Compte démo admin : admin@marcheanfa.ca / admin123
                  </p>
                </>
              )}
            </div>
          )}

          {tab === "orders" && (
            <div className="space-y-4">
              {orderId && (
                <div className="rounded-xl border border-gold bg-gold/10 p-4 mb-4">
                  <p className="font-medium">Commande confirmée!</p>
                  <p className="text-sm text-muted-foreground">
                    Numéro de suivi : <strong>{orderId}</strong>
                  </p>
                </div>
              )}
              {demoOrders.map((order) => (
                <article key={order.id} className="rounded-xl border border-border bg-card p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold">{order.id}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(order.date).toLocaleDateString("fr-CA")} · {order.items} articles
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-anfa-green dark:text-gold">
                        {formatPrice(order.total)}
                      </p>
                      <span className="inline-block rounded-full bg-green-100 px-3 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-400">
                        {statusLabels[order.status]}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {tab === "wishlist" && (
            <div>
              {wishlistProducts.length === 0 ? (
                <p className="text-muted-foreground">Votre liste de souhaits est vide.</p>
              ) : (
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
                  {wishlistProducts.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Chargement...</div>}>
      <AccountContent />
    </Suspense>
  );
}
