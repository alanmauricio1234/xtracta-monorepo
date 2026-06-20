// apps/web/app/blog/components/BlogHeader.tsx
"use client";

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useTransition } from 'react';
import { motion } from 'framer-motion';

export function BlogHeader({ defaultSearch }: { defaultSearch: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const handleSearch = (term: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (term) {
      params.set('buscar', term);
    } else {
      params.delete('buscar');
    }
    // Reemplazamos la URL sin recargar la página bruscamente
    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`);
    });
  };

  return (
    <div className="text-center pb-0 md:pb-6 space-y-4">
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-light tracking-tight text-gray-900" style={{ fontFamily: 'var(--font-museo)' }}>
        Xtracta<span className="text-primary text-4xl md:text-5xl font-normal"> blog</span>
      </motion.h1>
      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="max-w-xs md:max-w-full text-base md:text-xl text-slate-500 font-normal tracking-tight">
        El futuro de la contabilidad en México empieza aquí.
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="max-w-2xl mx-auto px-6 md:px-0 pt-2 md:pt-6 relative">
        <div className="relative flex items-center group">
          {/* ÍCONO DE GOOGLE */}
          <span className="material-symbols-rounded absolute left-4 text-slate-400 group-focus-within:text-primary transition-colors">
            search
          </span>
          <input 
            type="text"
            defaultValue={defaultSearch}
            placeholder="¿Qué quieres aprender hoy?..."
            onChange={(e) => {
              // Un pequeño debounce para no saturar el servidor
              setTimeout(() => handleSearch(e.target.value), 300);
            }}
            className="w-full bg-slate-100 focus:bg-white text-slate-900 rounded-full py-3 md:py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-100 border border-transparent focus:border-blue-200 transition-all font-normal md:font-medium"
          />
          {isPending && <span className="material-symbols-rounded absolute right-4 text-primary animate-spin">refresh</span>}
        </div>
      </motion.div>
    </div>
  );
}