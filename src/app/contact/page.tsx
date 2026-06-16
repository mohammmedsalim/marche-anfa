"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { storeInfo } from "@/lib/store-info";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    toast.success("Message envoyé! Nous vous répondrons sous 24 heures.");
    setLoading(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Contact</h1>
        <p className="mt-2 text-muted-foreground">
          Une question? Écrivez-nous ou visitez-nous en magasin.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          {[
            { icon: MapPin, label: "Adresse", value: storeInfo.address.line },
            { icon: Phone, label: "Téléphone", value: "(514) 555-0123", href: "tel:+15145550123" },
            { icon: Mail, label: "Courriel", value: "info@marcheanfa.ca", href: "mailto:info@marcheanfa.ca" },
            { icon: Clock, label: "Heures", value: storeInfo.hoursSummary },
          ].map((item) => (
            <div key={item.label} className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-anfa-green/10">
                <item.icon className="h-5 w-5 text-anfa-green dark:text-gold" />
              </div>
              <div>
                <p className="font-medium">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="text-muted-foreground hover:text-anfa-green transition-colors">
                    {item.value}
                  </a>
                ) : (
                  <p className="text-muted-foreground">{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card p-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">Nom</Label>
              <Input id="name" name="name" required className="mt-2" />
            </div>
            <div>
              <Label htmlFor="email">Courriel</Label>
              <Input id="email" name="email" type="email" required className="mt-2" />
            </div>
          </div>
          <div>
            <Label htmlFor="subject">Sujet</Label>
            <Input id="subject" name="subject" required className="mt-2" />
          </div>
          <div>
            <Label htmlFor="message">Message</Label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="mt-2 flex w-full rounded-lg border border-border bg-background px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Envoi..." : "Envoyer le message"}
          </Button>
        </form>
      </div>
    </div>
  );
}
