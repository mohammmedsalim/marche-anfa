import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Providers } from "@/components/providers/providers";
import { LocalBusinessJsonLd } from "@/components/seo/json-ld";
import { storeInfo } from "@/lib/store-info";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${storeInfo.name} — Épicerie marocaine halal à Montréal`,
    template: `%s | ${storeInfo.name}`,
  },
  description:
    "Épicerie marocaine halal à Saint-Léonard, Montréal. Viandes halal certifiées, épices marocaines, produits frais et livraison locale.",
  keywords: [
    "Marché marocain Montréal",
    "Épicerie halal Montréal",
    "Produits marocains",
    "Viande halal Saint-Léonard",
  ],
  metadataBase: new URL("https://marcheanfa.ca"),
  openGraph: {
    type: "website",
    locale: "fr_CA",
    siteName: storeInfo.name,
    title: `${storeInfo.name} — Épicerie marocaine halal`,
    description: "Produits halal authentiques et épicerie marocaine à Montréal.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <LocalBusinessJsonLd />
        <ThemeProvider>
          <Providers>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
