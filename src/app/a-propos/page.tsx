import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, Heart, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "À propos",
  description: "Découvrez l'histoire de Marché Anfa, votre épicerie marocaine halal de confiance à Montréal.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-12 grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">À propos de Marché Anfa</h1>
          <div className="mt-4 h-1 w-20 rounded-full bg-gold" />
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Fondé au cœur de Montréal, Marché Anfa est né d&apos;une passion pour la cuisine marocaine
            et le désir d&apos;offrir à la communauté des produits authentiques, frais et certifiés halal.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Notre équipe sélectionne rigoureusement chaque produit — des viandes halal aux épices
            du Rif, en passant par les dattes Medjool et les pâtisseries traditionnelles — pour
            vous garantir une expérience culinaire fidèle aux saveurs du Maroc.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
          <Image
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80"
            alt="Intérieur du Marché Anfa"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-3">
        {[
          { icon: ShieldCheck, title: "Notre engagement halal", text: "Certification rigoureuse de toutes nos viandes par des organismes reconnus au Canada." },
          { icon: Heart, title: "Notre passion", text: "Une équipe qui connaît et aime la gastronomie marocaine, au service de la communauté." },
          { icon: Users, title: "Notre communauté", text: "Plus de 5 000 clients satisfaits à Montréal et environs depuis notre ouverture." },
        ].map((item) => (
          <div key={item.title} className="rounded-xl border border-border p-6 text-center">
            <item.icon className="mx-auto mb-4 h-10 w-10 text-anfa-green dark:text-gold" />
            <h2 className="mb-2 font-semibold text-lg">{item.title}</h2>
            <p className="text-sm text-muted-foreground">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
