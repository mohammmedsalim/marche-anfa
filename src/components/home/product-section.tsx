import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/shop/product-card";
import type { Category, Product } from "@/types";
import { getDictionary } from "@/lib/i18n";

const t = getDictionary("fr");

interface ProductSectionProps {
  title: string;
  products: Product[];
  viewAllHref?: string;
}

export function ProductSection({ title, products, viewAllHref }: ProductSectionProps) {
  if (products.length === 0) return null;

  return (
    <section className="py-12 lg:py-16" aria-labelledby={`section-${title.replace(/\s/g, "-")}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 id={`section-${title.replace(/\s/g, "-")}`} className="text-2xl font-bold sm:text-3xl">
              {title}
            </h2>
            <div className="mt-2 h-1 w-16 rounded-full bg-gold" />
          </div>
          {viewAllHref && (
            <Button asChild variant="ghost" className="hidden sm:flex">
              <Link href={viewAllHref}>
                {t.common.viewAll}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.slice(0, 8).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
        {viewAllHref && (
          <div className="mt-6 text-center sm:hidden">
            <Button asChild variant="outline">
              <Link href={viewAllHref}>{t.common.viewAll}</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

interface CategoryGridProps {
  categories: Category[];
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <section className="py-12 lg:py-16 bg-muted/30" aria-labelledby="categories-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 id="categories-title" className="text-2xl font-bold sm:text-3xl">
            {t.home.categories}
          </h2>
          <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-gold" />
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] shadow-md transition-transform hover:scale-[1.02]"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-anfa-green/90 via-anfa-green/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-semibold text-white text-sm sm:text-base">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
