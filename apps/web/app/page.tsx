// apps/web/app/page.tsx
import Link from "next/link";
import { Button } from "@repo/ui/button";

export default function HomePage() {
  return (
    <main className="flex min-h-screen bg-bg-default flex-col items-center justify-center p-8 text-center pt-24">
      <div className="max-w-3xl space-y-6">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-slate-900">
          El futuro de la contabilidad en <span className="text-primary">México</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 font-medium">
          Descarga masiva de CFDI, gestión inteligente y el mejor blog de actualización fiscal y financiera.
        </p>
        <div className="flex items-center justify-center gap-4 pt-8">
          <Link href="/blog">
            <Button variant="cta" size="lg">
              Ir al Blog
            </Button>
          </Link>
          <Link href="/herramienta">
            <Button variant="outline" size="lg">
              Nuestras Herramientas
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}