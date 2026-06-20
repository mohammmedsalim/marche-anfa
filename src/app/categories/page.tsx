import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { mainCategories } from "@/lib/data/categories";

export const metadata: Metadata = {
  title: "Catégories",
  description: "Explorez nos catégories : viandes halal, épices marocaines, fruits et légumes, pâtisseries et plus.",
};

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Catégories</h1>
        <p className="mt-2 text-muted-foreground">
          Parcourez notre gamme complète de produits marocains halal.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {mainCategories.map((category) => (
          <Link
            key={category.id}
            href={`/categories/${category.slug}`}
            className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-lg"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-anfa-green/80 to-transparent" />
            </div>
            <div className="p-5">
              <h2 className="text-xl font-semibold group-hover:text-anfa-green transition-colors">
                {category.name}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
