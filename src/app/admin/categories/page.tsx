"use client";

import { categories } from "@/lib/data/categories";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";

export default function AdminCategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="icon">
            <Link href="/admin"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <h1 className="text-2xl font-bold">Gestion des catégories</h1>
        </div>
        <Button variant="gold"><Plus className="h-4 w-4" /> Ajouter</Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <div key={cat.id} className="rounded-xl border border-border bg-card p-4">
            <h2 className="font-semibold">{cat.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{cat.description}</p>
            {cat.parentId && (
              <p className="mt-2 text-xs text-gold">Sous-catégorie de {cat.parentId}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
