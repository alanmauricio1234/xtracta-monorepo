// apps/web/app/blog/[id]/components/PostInteractive.tsx
"use client";

import DOMPurify from "isomorphic-dompurify";
import { usePostMetrics } from "../../../../hooks/usePostMetrics";

export function PostInteractive({ post, user }: { post: any; user: any }) {
  const { metrics, isLiked, toggleLike } = usePostMetrics(post.id, user);

  // 👇 LA MISMA MAGIA INTERCEPTORA QUE USAMOS EN LAS CARDS
  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Verificamos si hay un usuario real logueado
    if (!user || !user?.id) {
      // Si no hay sesión, despertamos al GlobalLoginModal
      window.dispatchEvent(new Event('require-login'));
      return;
    }
    
    // Si hay sesión, ejecutamos el like normal a la base de datos
    toggleLike();
  };

  return (
    <div className="w-full">
      {/* EL CONTENIDO */}
      <article
        className="
          prose prose-slate max-w-none w-full
          prose-h2:text-3xl md:prose-h2:text-4xl lg:prose-h2:text-5xl prose-h2:font-bold prose-h2:tracking-tight prose-h2:mt-12 prose-h2:mb-6
          prose-p:text-gray-700 prose-p:text-lg prose-p:leading-relaxed
          prose-strong:text-gray-900 prose-strong:text-lg prose-strong:font-semibold
          prose-a:text-primary prose-a:font-bold hover:prose-a:text-blue-800
          prose-li:text-gray-700 prose-li:text-lg prose-li:leading-relaxed
          prose-blockquote:border-l-4 prose-blockquote:border-slate-200 prose-blockquote:bg-slate-50 prose-blockquote:p-4 prose-blockquote:rounded-lg prose-blockquote:italic
          prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:text-sm
          prose-pre:bg-slate-900 prose-pre:text-white prose-pre:p-4 prose-pre:rounded-lg prose-pre:overflow-x-auto
          prose-img:rounded-3xl prose-img:shadow-xl
        "
        dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }}
      />

      {/* ACCIONES SOCIALES */}
      <div className="mt-16 pt-8 border-t border-slate-100 flex items-center gap-8">
        
        {/* 👇 BOTÓN ACTUALIZADO CON LA NUEVA FUNCIÓN */}
        <button onClick={handleLike} className="flex items-center gap-2 group transition-transform active:scale-95">
          <span className={`material-symbols-rounded text-3xl transition-all ${isLiked ? 'text-red-500 fill-current' : 'text-slate-400 group-hover:text-red-500'}`}
                style={{ fontVariationSettings: isLiked ? "'FILL' 1" : "'FILL' 0" }}>
            favorite
          </span>
          <span className="font-bold text-slate-900">{metrics.likes}</span>
        </button>

        <div className="flex items-center gap-2 text-slate-400">
          <span className="material-symbols-rounded text-3xl">chat_bubble</span>
          <span className="font-bold text-slate-900">{metrics.comments}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span className="material-symbols-rounded text-3xl">visibility</span>
          <span className="font-bold text-slate-900">{metrics.views}</span>
        </div>
      </div>
    </div>
  );
}