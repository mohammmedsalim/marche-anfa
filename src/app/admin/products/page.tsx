"use client";

import { products } from "@/lib/data/products";
import { getCategoryById } from "@/lib/data/categories";
import { formatPrice } from "@/lib/utils";
import { getEffectivePrice } from "@/lib/data/products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";

export default function AdminProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="icon">
            <Link href="/admin"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-2xl font-bold">Gestion des produits</h1>
        </div>
        <Button variant="gold"><Plus className="h-4 w-4" /> Ajouter</Button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Produit</th>
              <th className="px-4 py-3 text-left font-medium">Catégorie</th>
              <th className="px-4 py-3 text-left font-medium">Prix</th>
              <th className="px-4 py-3 text-left font-medium">Stock</th>
              <th className="px-4 py-3 text-left font-medium">Statut</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const cat = getCategoryById(product.categoryId);
              return (
                <tr key={product.id} className="border-b border-border hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium">{product.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{cat?.name}</td>
                  <td className="px-4 py-3">{formatPrice(getEffectivePrice(product))}</td>
                  <td className="px-4 py-3">
                    <Badge variant={product.inStock ? "default" : "destructive"}>
                      {product.inStock ? "En stock" : "Épuisé"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    {product.isPromo && <Badge variant="promo" className="mr-1">Promo</Badge>}
                    {product.featured && <Badge variant="gold">Vedette</Badge>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
