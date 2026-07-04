import type { Metadata } from "next";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  Tags,
  Users,
  Percent,
  ShoppingBag,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { products } from "@/lib/data/products";
import { categories } from "@/lib/data/categories";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Administration",
  robots: { index: false },
};

const adminLinks = [
  { href: "/admin/products", icon: Package, label: "Produits", count: products.length },
  { href: "/admin/categories", icon: Tags, label: "Catégories", count: categories.length },
  { href: "/admin/orders", icon: ShoppingBag, label: "Commandes", count: 24 },
  { href: "/admin/users", icon: Users, label: "Utilisateurs", count: 156 },
  { href: "/admin/promotions", icon: Percent, label: "Promotions", count: 8 },
];

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-3">
        <LayoutDashboard className="h-8 w-8 text-anfa-green dark:text-gold" />
        <div>
          <h1 className="text-3xl font-bold">Tableau de bord</h1>
          <p className="text-muted-foreground">Gestion Marché Anfa</p>
        </div>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Revenus (mois)", value: formatPrice(12450) },
          { label: "Commandes", value: "24" },
          { label: "Produits", value: String(products.length) },
          { label: "Clients", value: "156" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-anfa-green dark:text-gold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {adminLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            <Card className="transition-shadow hover:shadow-lg">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-anfa-green/10">
                  <link.icon className="h-6 w-6 text-anfa-green dark:text-gold" />
                </div>
                <div>
                  <p className="font-semibold">{link.label}</p>
                  <p className="text-sm text-muted-foreground">{link.count} entrées</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
