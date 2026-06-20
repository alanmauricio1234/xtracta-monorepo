// apps/web/app/blog/components/SocialCards.tsx
"use client"; // 👈 FUNDAMENTAL: Ahora son interactivas

import Link from 'next/link';
import { usePostMetrics } from '../../../hooks/usePostMetrics';
import { formatCompactNumber, getRelativeTime } from '../../../lib/utils';
import { motion } from 'framer-motion';

// ==================== COMPONENTE VERIFICADO (INSTAGRAM STYLE) ====================
  const InstagramVerified = () => (
    <svg 
      viewBox="0 0 40 40" 
      className="size-4 fill-blue-600 shrink-0" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.581 9.18-9.18Z" 
        fillRule="evenodd"
      />
    </svg>
  );

// ==================== CARD GRANDE (FEATURED) ====================
export function SocialFeaturedCard({ post, user }: { post: any, user: any }) {
  const { metrics, isLiked, toggleLike } = usePostMetrics(post.id, user);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault(); // Evitamos que salte a otra página
    e.stopPropagation();
    if (!user || !user?.id) {
      window.dispatchEvent(new CustomEvent('require-login')); // 👈 MAGIA: Llamamos al Modal
      return;
    }
    toggleLike();
  };

  return (
    <motion.article initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
      className="col-span-1 md:col-span-2 lg:col-span-3 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col p-4 lg:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50 group">
      
      {/* HEADER: AUTOR */}
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-4">
          <img src={post.authors.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.authors.name)}`} alt={post.authors.name} className="size-12 rounded-full object-cover border border-slate-100" />
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="font-bold text-slate-900">{post.authors.name}</h4>
              <InstagramVerified />
            </div>
            <p className="text-sm text-slate-500 font-medium">@{post.authors.username} • {getRelativeTime(post.published_at)}</p>
          </div>
        </div>
        <button className="text-slate-400 hover:text-blue-600"><span className="material-symbols-rounded">more_horiz</span></button>
      </div>

      {/* BODY */}
      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 items-start mb-6">
        <Link href={`/blog/${post.id}`} className="w-full">
          <div className="w-full aspect-video rounded-2xl overflow-hidden bg-slate-100 relative">
            {post.image_url && <img src={post.image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />}
          </div>
        </Link>
        <div className="flex flex-col space-y-4">
          <Link href={`/blog/${post.id}`}>
            <h2 className="text-2xl lg:text-4xl font-bold tracking-tight leading-[1.1] group-hover:text-primary transition-colors">{post.title}</h2>
          </Link>
          <p className="text-slate-600 md:text-xl line-clamp-3 leading-relaxed">{post.summary}</p>
          <span className="text-blue-600 text-sm font-semibold bg-blue-50/50 px-3 py-1 rounded-md w-max">
            #{post.categories?.name.replace(/\s+/g, '')}
          </span>
        </div>
      </div>

      {/* FOOTER: MÉTRICAS FORMATEADAS (1.5K) */}
      <div className="mt-auto pt-4 border-t border-slate-100 flex justify-between items-center">
        <div className="flex gap-4 md:gap-6">
          <button onClick={handleLike} className={`flex gap-1.5 items-center transition-colors group/btn ${isLiked ? 'text-red-500' : 'text-slate-500 hover:text-red-500'}`}>
            <span className="material-symbols-rounded text-[20px]" style={{ fontVariationSettings: isLiked ? "'FILL' 1" : "'FILL' 0" }}>favorite</span> 
            <span className="text-sm font-bold">{formatCompactNumber(metrics.likes)}</span>
          </button>
          <button className="flex gap-1.5 items-center text-slate-500 hover:text-blue-600">
            <span className="material-symbols-rounded text-[20px]">chat_bubble</span> 
            <span className="text-sm font-bold">{formatCompactNumber(metrics.comments)}</span>
          </button>
          <button className="flex gap-1.5 items-center text-slate-500 hover:text-blue-600">
            <span className="material-symbols-rounded text-[20px]">share</span> 
            <span className="text-sm font-bold">{formatCompactNumber(post.shares || 0)}</span>
          </button>
        </div>
        <div className="flex gap-1.5 items-center text-slate-500">
          <span className="material-symbols-rounded text-[20px]">visibility</span> 
          <span className="text-sm font-bold hidden sm:inline">{formatCompactNumber(post.views || 0)} Vistas</span>
          <span className="text-sm font-bold sm:hidden">{formatCompactNumber(post.views || 0)}</span>
        </div>
      </div>
    </motion.article>
  );
}

// ==================== CARD PEQUEÑA ====================
export function SocialPostCard({ post, user }: { post: any, user: any }) {
  const { metrics, isLiked, toggleLike } = usePostMetrics(post.id, user);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      window.dispatchEvent(new CustomEvent('require-login'));
      return;
    }
    toggleLike();
  };

  return (
    <article className="bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col p-4 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50 group">
      
      <div className="flex items-center gap-3 mb-4 justify-between">
        <div className="flex items-center gap-3">
          <img src={post.authors.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.authors.name)}`} alt={post.authors.name} className="size-10 rounded-full object-cover border border-slate-100" />
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <h4 className="font-bold text-sm text-slate-900 leading-none">{post.authors.name}</h4>
              <InstagramVerified />
            </div>
            <p className="pt-1 text-xs text-slate-500 font-medium">@{post.authors.username} • {getRelativeTime(post.published_at)}</p>
          </div>
        </div>
        <button className="text-slate-400 hover:text-blue-600"><span className="material-symbols-rounded">more_horiz</span></button>
      </div>

      <Link href={`/blog/${post.id}`} className="block mb-4 grow">
        <h3 className="text-xl font-bold leading-[1.1] mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
        <p className="text-slate-600 line-clamp-2 mb-3 text-sm">{post.summary}</p>
        <span className="text-blue-600 text-xs font-semibold bg-blue-50/50 px-2 py-0.5 rounded-md w-max inline-block mb-3">
          #{post.categories?.name.replace(/\s+/g, '')}
        </span>
        {post.image_url && (
          <div className="w-full aspect-video rounded-xl overflow-hidden border border-slate-50">
            <img src={post.image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
        )}
      </Link>

      {/* FOOTER PEQUEÑO */}
      <div className="mt-auto pt-3 border-t border-slate-100 flex justify-between items-center">
        <div className="flex gap-4">
          <button onClick={handleLike} className={`flex gap-1.5 items-center transition-colors ${isLiked ? 'text-red-500' : 'text-slate-500 hover:text-red-500'}`}>
            <span className="material-symbols-rounded text-[18px]" style={{ fontVariationSettings: isLiked ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
            <span className="text-xs font-bold">{formatCompactNumber(metrics.likes)}</span>
          </button>
          <div className="flex gap-1.5 items-center text-slate-500">
            <span className="material-symbols-rounded text-[18px]">chat_bubble</span>
            <span className="text-xs font-bold">{formatCompactNumber(metrics.comments)}</span>
          </div>
          <div className="flex gap-1.5 items-center text-slate-500">
            <span className="material-symbols-rounded text-[18px]">share</span>
            <span className="text-xs font-bold">{formatCompactNumber(metrics.shares)}</span>
          </div>
        </div>
        <div className="flex gap-1.5 items-center text-slate-500">
          <span className="material-symbols-rounded text-[18px]">visibility</span>
          <span className="text-xs font-bold">{formatCompactNumber(post.views || 0)}</span>
        </div>
      </div>
    </article>
  );
}