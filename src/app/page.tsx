import {
  HeroSection,
  MapSection,
  TestimonialsSection,
  WhyUsSection,
} from "@/components/home/sections";
import { CategoryGrid, ProductSection } from "@/components/home/product-section";
import { mainCategories } from "@/lib/data/categories";
import {
  getFeaturedProducts,
  getNewProducts,
  getPromoProducts,
} from "@/lib/data/products";
import { getDictionary } from "@/lib/i18n";

const t = getDictionary("fr");

export default function HomePage() {
  const featured = getFeaturedProducts();
  const promos = getPromoProducts();
  const newProducts = getNewProducts();

  return (
    <>
      <HeroSection />
      <CategoryGrid categories={mainCategories} />
      <ProductSection
        title={t.home.bestsellers}
        products={featured}
        viewAllHref="/boutique"
      />
      <ProductSection
        title={t.home.promotions}
        products={promos}
        viewAllHref="/promotions"
      />
      <ProductSection
        title={t.home.newArrivals}
        products={newProducts}
        viewAllHref="/boutique?sort=new"
      />
      <WhyUsSection />
      <TestimonialsSection />
      <MapSection />
    </>
  );
}
