"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Award, Leaf, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n";
import { storeInfo } from "@/lib/store-info";

const t = getDictionary("fr");

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-anfa-green" aria-labelledby="hero-title">
      <div className="absolute inset-0 opacity-20">
        <Image
          src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1920&q=80"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-anfa-green via-anfa-green/95 to-anfa-green/70" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="mb-4 inline-block rounded-full bg-gold/20 px-4 py-1.5 text-sm font-medium text-gold">
            Montréal · Halal · Authentique
          </span>
          <h1 id="hero-title" className="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {t.hero.title}
          </h1>
          <p className="mb-8 text-lg text-white/85 leading-relaxed">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="gold" size="lg">
              <Link href="/boutique">
                {t.hero.cta}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-anfa-green">
              <Link href="/categories">Explorer les catégories</Link>
            </Button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-anfa-red via-gold to-anfa-red" />
    </section>
  );
}

const features = [
  {
    icon: ShieldCheck,
    title: "Certifié Halal",
    description: "Toutes nos viandes sont certifiées halal par des organismes reconnus.",
  },
  {
    icon: Leaf,
    title: "Produits Frais",
    description: "Fruits, légumes et viandes sélectionnés quotidiennement pour garantir la fraîcheur.",
  },
  {
    icon: Truck,
    title: "Livraison Montréal",
    description: "Livraison rapide partout à Montréal ou ramassage gratuit en magasin.",
  },
  {
    icon: Award,
    title: "Qualité Authentique",
    description: "Produits importés directement du Maroc et du Maghreb, saveurs garanties.",
  },
];

export function WhyUsSection() {
  return (
    <section className="py-16 lg:py-24" aria-labelledby="why-us-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 id="why-us-title" className="text-3xl font-bold text-foreground sm:text-4xl">
            {t.home.whyUs}
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gold" />
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6 text-center transition-shadow hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-anfa-green/10">
                <feature.icon className="h-7 w-7 text-anfa-green dark:text-gold" />
              </div>
              <h3 className="mb-2 font-semibold text-lg">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: "Karim Benali",
    text: "La meilleure épicerie marocaine de Montréal! Les viandes halal sont toujours fraîches et les épices authentiques.",
    rating: 5,
  },
  {
    name: "Fatima El Amrani",
    text: "J'adore leurs dattes Medjool et le couscous. Livraison rapide et service impeccable.",
    rating: 5,
  },
  {
    name: "Ahmed Moussaoui",
    text: "Enfin un marché qui propose de vrais produits marocains. Le ras el hanout est exceptionnel!",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-muted/50 py-16 lg:py-24" aria-labelledby="testimonials-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 id="testimonials-title" className="text-3xl font-bold sm:text-4xl">
            {t.home.testimonials}
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gold" />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <motion.blockquote
              key={item.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="mb-3 flex gap-1 text-gold" aria-label={`${item.rating} étoiles`}>
                {Array.from({ length: item.rating }).map((_, j) => (
                  <span key={j}>★</span>
                ))}
              </div>
              <p className="mb-4 text-muted-foreground italic leading-relaxed">&ldquo;{item.text}&rdquo;</p>
              <footer className="font-semibold text-anfa-green dark:text-gold">— {item.name}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MapSection() {
  return (
    <section className="py-16 lg:py-24" aria-labelledby="map-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 id="map-title" className="text-3xl font-bold sm:text-4xl">
            {t.home.findUs}
          </h2>
          <p className="mt-2 text-muted-foreground">
            {storeInfo.address.line}
          </p>
        </div>
        <div className="overflow-hidden rounded-xl border border-border shadow-lg">
          <iframe
            title="Emplacement Marché Anfa sur Google Maps"
            src={storeInfo.mapEmbedUrl}
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
}
