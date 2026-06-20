// apps/web/app/blog/[id]/components/PostHeader.tsx
"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner'; // 👈 IMPORTAMOS SONNER

export function PostHeader({ post }: { post: any }) {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowShareMenu(false);
    // Asumo que tienes Sonner instalado para el toast
    // import { toast } from 'sonner';
    // toast.success("¡Link copiado!"); 
  };

  // 🧠 LA FUNCIÓN MÁGICA REESCRITA PARA CHATGPT
  const handleSummarizeWithChatGPT = () => {
    const currentUrl = window.location.href;
    const postTitle = post.title;

    // 1. Redactamos el prompt exacto
    const promptText = `Hola ChatGPT. Por favor, lee y resúmeme en 3 puntos clave este artículo de Xtracta titulado "${postTitle}" que está en esta URL: ${currentUrl}`;

    // 2. Usamos el parámetro oficial "?q=" de OpenAI para inyectar el texto en la URL
    const chatGPTUrl = `https://chatgpt.com/?q=${encodeURIComponent(promptText)}`;

    // 3. Notificación rápida y apertura instantánea de la pestaña
    toast.info("Abriendo ChatGPT para tu resumen...");
    window.open(chatGPTUrl, '_blank');
  };

  return (
    <header className="mb-8 md:mb-16">
      
      {/* Badges */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center gap-2 mb-6">
        <div className="inline-flex items-center gap-1.5 px-2 py-1 md:px-3 md:py-1.5 bg-blue-50/80 backdrop-blur-xl border border-blue-100 rounded-full">
          <span className="material-symbols-rounded text-[6px] md:text-[12px] text-blue-700" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
          <span className="text-[10px] md:text-xs font-medium text-blue-700 uppercase tracking-[0.12em]">{post.categories?.name}</span>
        </div>
        <div className="inline-flex items-center gap-1.5 px-2 py-1 md:px-3 md:py-1.5 bg-slate-100/80 backdrop-blur-xl border border-slate-200 rounded-full">
          <span className="material-symbols-rounded text-[6px] md:text-[12px] text-slate-800">schedule</span>
          <span className="text-[10px] md:text-xs font-medium text-slate-800 tracking-[0.12em]">{post.read_time}</span>
        </div>
      </motion.div>

      {/* Título */}
      <motion.h1 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="text-3xl md:text-5xl lg:text-6xl font-semibold md:font-bold tracking-tight leading-[1.1] md:leading-tight mb-4 md:mb-8 max-w-6xl text-gray-900"
      >
        {post.title}
      </motion.h1>

      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
      className="text-lg md:text-xl text-gray-600 font-normal  leading-[1.4] mb-4 md:mb-6 tracking-tight">
        {post.summary}
      </motion.p>

      {/* Metadata y Acciones */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
      className="flex flex-wrap items-center justify-between pt-2 pb-8 md:py-8 border-b border-slate-100 gap-4 md:gap-8">
        
        {/* Autor */}
        <div className="flex items-center gap-4">
          <img src={post.authors.avatar || `https://ui-avatars.com/api/?name=${post.authors.name}`} alt={post.authors.name} className="size-10 md:size-14 rounded-full object-cover border border-slate-100 shadow-sm" />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-slate-900">{post.authors.name}</span>
              <span className="material-symbols-rounded text-blue-500 text-[18px]">verified</span>
            </div>
            <p className="text-xs md:text-xs text-slate-500 font-medium">
              @{post.authors.username} • {new Date(post.published_at).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Acciones */}
        <div className="flex items-center gap-1 md:gap-3 relative">
           {/* 👇 EL NUEVO BOTÓN DIRECTO DE CHATGPT 👇 */}
          <button 
            onClick={handleSummarizeWithChatGPT}
            className="flex items-center gap-1.5 md:gap-2.5 px-5 py-2 md:py-2.5 bg-[#0ab98b] hover:bg-[#009b77] text-white rounded-full transition-all active:scale-95 shadow-sm group"
            title="Resumir este artículo con Inteligencia Artificial"
          >
            {/* Seguimos usando auto_awesome con el relleno mágico de Google */}
            <span 
              className="material-symbols-rounded text-base text-white group-hover:animate-pulse"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >auto_awesome</span>
            <span className="text-xs md:text-sm font-medium md:font-bold tracking-tight">
              Resumir con ChatGPT
            </span>
          </button>
          
          <div className="h-8 w-px bg-slate-200 mx-1"></div>

          <button className="size-10 flex items-center justify-center rounded-full border border-slate-200 hover:bg-slate-50 transition-colors">
            <span className="material-symbols-rounded text-sm md:text-[24px] text-slate-600">bookmark</span>
          </button>
          
          <button onClick={() => setShowShareMenu(!showShareMenu)} className="size-10 flex items-center justify-center rounded-full border border-slate-200 hover:bg-slate-50 transition-colors">
            <span className="material-symbols-rounded text-[24px] text-slate-600">share</span>
          </button>

          {/* Menú de compartir básico */}
          {showShareMenu && (
            <div className="absolute top-12 right-0 bg-white border border-slate-100 rounded-xl shadow-xl p-2 w-48 z-20">
              <button onClick={handleCopy} className="w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-50 rounded-lg text-sm font-semibold text-slate-700">
                <span className="material-symbols-rounded text-[18px]">link</span> Copiar Link
              </button>
            </div>
          )}
        </div>

      </motion.div>
    </header>
  );
}