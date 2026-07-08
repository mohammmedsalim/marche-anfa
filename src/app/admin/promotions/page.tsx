"use client";

import { getPromoProducts, getEffectivePrice } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";

export default function AdminPromotionsPage() {
  const promos = getPromoProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="icon">
            <Link href="/admin"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-2xl font-bold">Gestion des promotions</h1>
        </div>
        <Button variant="gold"><Plus className="h-4 w-4" /> Nouvelle promo</Button>
      </div>
      <div className="space-y-3">
        {promos.map((p) => (
          <div key={p.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
            <div>
              <p className="font-semibold">{p.name}</p>
              <p className="text-sm text-muted-foreground">
                {formatPrice(p.price)} → {formatPrice(getEffectivePrice(p))}
              </p>
            </div>
            <Button variant="outline" size="sm">Modifier</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
