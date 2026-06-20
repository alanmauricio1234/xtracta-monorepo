"use client";

import { useEffect, useState } from "react";
import { motion } from 'framer-motion';

export function TableOfContents({ toc }: { toc: { id: string; title: string }[] }) {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      for (let i = toc.length - 1; i >= 0; i--) {
        const item = toc[i];
        if (!item) continue;
        const element = document.getElementById(item.id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(item.id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [toc]);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 100, behavior: "smooth" });
    }
  };

  if (toc.length === 0) return null;

  return (
    <motion.aside initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
    className="sticky top-28 space-y-8">
      {/* CARD DEL ÍNDICE - Estilo la imagen que enviaste */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <h4 className="text-sm font-bold text-slate-900 mb-6 uppercase tracking-widest flex items-center gap-2">
          <span className="material-symbols-rounded text-blue-700 text-[20px]">menu_book</span>
          Índice del artículo
        </h4>
        <nav className="flex flex-col gap-4">
          {toc.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`flex items-start gap-3 text-left transition-all group ${
                activeSection === item.id ? "text-blue-700" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <span className={`material-symbols-rounded text-[20px] mt-0.5 ${
                activeSection === item.id ? "fill-current" : "text-slate-300"
              }`}>
                {activeSection === item.id ? 'description' : 'article'}
              </span>
              <span className={`text-[15px] leading-snug font-medium ${
                activeSection === item.id ? "font-bold" : ""
              }`}>
                {item.title}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* CARD EXTRA (CTA) - Como el de "Simplifica tu negocio" de tu imagen */}
      <div className="bg-gray-100 border border-gray-200 rounded-2xl p-6 shadow-sm">
        <h5 className="text-xl font-semibold mb-3">¿Eres contador o administrador?</h5>
        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          Xtracta automatiza la descarga de CFDI y organiza tu contabilidad en segundos.
        </p>
        <button className="w-full bg-blue-700 text-white font-bold py-3 rounded-xl hover:bg-blue-50 transition-colors">
          Prueba gratis ahora
        </button>
      </div>
    </motion.aside>
  );
}