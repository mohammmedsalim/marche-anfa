import Link from "next/link";
import { Mail, MapPin, Phone, Share2 } from "lucide-react";
import { Logo } from "./logo";
import { Separator } from "@/components/ui/separator";
import { getDictionary } from "@/lib/i18n";
import { storeInfo } from "@/lib/store-info";

const t = getDictionary("fr");

const footerLinks = {
  boutique: [
    { href: "/boutique", label: "Tous les produits" },
    { href: "/categories/viandes-halal", label: "Viandes halal" },
    { href: "/categories/epices-marocaines", label: "Épices marocaines" },
    { href: "/promotions", label: "Promotions" },
  ],
  info: [
    { href: "/a-propos", label: "À propos" },
    { href: "/contact", label: "Contact" },
    { href: "/compte", label: "Mon compte" },
    { href: "/compte?tab=orders", label: "Suivi de commande" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-anfa-green text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo showText />
            <p className="text-sm text-white/80 leading-relaxed">
              Votre épicerie marocaine halal de confiance à Montréal. Produits authentiques,
              viandes certifiées et saveurs du Maghreb.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/10 p-2 transition-colors hover:bg-gold hover:text-anfa-green"
                aria-label="Facebook"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white/10 p-2 transition-colors hover:bg-gold hover:text-anfa-green"
                aria-label="Instagram"
              >
                <Share2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-gold">Boutique</h3>
            <ul className="space-y-2">
              {footerLinks.boutique.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/80 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-gold">Informations</h3>
            <ul className="space-y-2">
              {footerLinks.info.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/80 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-gold">Contact</h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <span>{storeInfo.address.line}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href="tel:+15145550123" className="hover:text-gold transition-colors">
                  (514) 555-0123
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href="mailto:info@marcheanfa.ca" className="hover:text-gold transition-colors">
                  info@marcheanfa.ca
                </a>
              </li>
            </ul>
            <div className="mt-4 rounded-lg bg-white/10 p-4">
              <h4 className="font-medium text-gold text-sm mb-2">{t.footer.hours}</h4>
              <p className="text-xs text-white/80 leading-relaxed">
                Lun – Ven : {storeInfo.hours.weekday}<br />
                Sam : {storeInfo.hours.saturday}<br />
                Dim : {storeInfo.hours.sunday}
              </p>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/20" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Marché Anfa. Tous droits réservés.</p>
          <p>Épicerie halal · Produits marocains · Montréal, Québec</p>
        </div>
      </div>
    </footer>
  );
}
