import Link from "next/link";
import { LayoutDashboard } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/admin" className="flex items-center gap-2 font-semibold text-anfa-green dark:text-gold">
            <LayoutDashboard className="h-5 w-5" />
            Administration Marché Anfa
          </Link>
          <Link href="/" className="text-sm text-muted-foreground hover:text-anfa-green">
            Retour au site
          </Link>
        </div>
      </div>
      {children}
    </div>
  );
}
