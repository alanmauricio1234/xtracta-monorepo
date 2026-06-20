"use client";

import { useState, useEffect } from "react";
import { createClientBrowser } from "@repo/db";

export function AnalyticsTab() {
  const supabase = createClientBrowser();
  const [loading, setLoading] = useState(true);
  
  // Estados para nuestras métricas
  const [metrics, setMetrics] = useState({
    totalViews: 0,
    totalLikes: 0,
    totalShares: 0,
    totalPosts: 0,
    healthScore: 0,
  });
  
  const [topPosts, setTopPosts] = useState<any[]>([]);

  useEffect(() => {
    async function fetchAnalytics() {
      // Traemos solo los posts publicados para las métricas
      const { data: posts, error } = await supabase
        .from("posts")
        .select("title, views, likes, shares, authors(name)")
        .eq("is_published", true)
        .order("views", { ascending: false });

      if (error || !posts) {
        console.error("Error cargando analíticas");
        setLoading(false);
        return;
      }

      // 1. Calculamos Totales
      const totalViews = posts.reduce((acc, post) => acc + (post.views || 0), 0);
      const totalLikes = posts.reduce((acc, post) => acc + (post.likes || 0), 0);
      const totalShares = posts.reduce((acc, post) => acc + (post.shares || 0), 0);
      const totalPosts = posts.length;

      // 2. Extraemos el Top 5
      setTopPosts(posts.slice(0, 5));

      // 3. Algoritmo de "Health Score" (0 a 100)
      // Fórmula de ejemplo: Engagement Rate (Likes + Shares) / Vistas * Multiplicador
      let health = 0;
      if (totalViews > 0) {
        const engagementRate = ((totalLikes + totalShares) / totalViews) * 100;
        // Asumimos que un 5% de engagement es un blog "Perfecto" (100 puntos)
        health = Math.min(Math.round((engagementRate / 5) * 100), 100);
      } else if (totalPosts > 0) {
        health = 50; // Base si hay posts pero no vistas aún
      }

      setMetrics({ totalViews, totalLikes, totalShares, totalPosts, healthScore: health });
      setLoading(false);
    }

    fetchAnalytics();
  }, []);

  // Formateador visual (ej. 1500 -> 1.5K)
  const formatNum = (num: number) => {
    return new Intl.NumberFormat('en-US', { notation: "compact", maximumFractionDigits: 1 }).format(num);
  };

  if (loading) {
    return <div className="flex items-center justify-center h-full text-slate-500 font-medium">Calculando métricas...</div>;
  }

  return (
    <div className="flex-1 p-4 md:p-8 overflow-y-auto w-full h-full pb-24">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* HEADER */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Rendimiento del Blog</h1>
          <p className="text-slate-500 mt-1 text-sm md:text-base">Métricas globales y comportamiento de lectura.</p>
        </div>

        {/* 4 TARJETAS PRINCIPALES */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 mb-2">
              <span className="material-symbols-rounded text-[20px]">visibility</span>
              <span className="text-xs font-bold uppercase tracking-wider">Vistas Totales</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">{formatNum(metrics.totalViews)}</p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 mb-2">
              <span className="material-symbols-rounded text-[20px]">favorite</span>
              <span className="text-xs font-bold uppercase tracking-wider">Interacciones</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">{formatNum(metrics.totalLikes)}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 mb-2">
              <span className="material-symbols-rounded text-[20px]">share</span>
              <span className="text-xs font-bold uppercase tracking-wider">Compartidos</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">{formatNum(metrics.totalShares)}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 text-slate-500 mb-2">
              <span className="material-symbols-rounded text-[20px]">article</span>
              <span className="text-xs font-bold uppercase tracking-wider">Artículos Activos</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">{formatNum(metrics.totalPosts)}</p>
          </div>
        </div>

        {/* HEALTH SCORE Y TOP POSTS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* COLUMNA IZQUIERDA: HEALTH SCORE */}
          <div className="lg:col-span-1 bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl shadow-sm text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-slate-400 mb-4">
                <span className="material-symbols-rounded text-[20px]">monitor_heart</span>
                <span className="text-xs font-bold uppercase tracking-wider">Health Score</span>
              </div>
              <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                Esta métrica evalúa el nivel de <strong>engagement</strong> de tu audiencia en relación al tráfico total del blog.
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-32 h-32 rounded-full border-8 border-blue-500/30 relative mb-2">
                <span className="text-4xl font-bold">{metrics.healthScore}</span>
                <span className="text-sm text-slate-400 absolute bottom-4">/100</span>
                {/* Arco de progreso decorativo */}
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="46" fill="transparent" stroke="#3b82f6" strokeWidth="8" strokeDasharray={`${(metrics.healthScore / 100) * 289} 289`} strokeLinecap="round" />
                </svg>
              </div>
              <p className="text-blue-400 font-bold mt-2">
                {metrics.healthScore >= 80 ? "¡Excelente retención!" : metrics.healthScore >= 50 ? "Rendimiento estable" : "Necesita mejorar"}
              </p>
            </div>
          </div>

          {/* COLUMNA DERECHA: TOP ARTÍCULOS */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-900">Artículos más populares (Top 5)</h3>
              <span className="material-symbols-rounded text-slate-400 text-[20px]">local_fire_department</span>
            </div>
            
            <div className="space-y-4">
              {topPosts.map((post, index) => (
                <div key={index} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors border border-transparent hover:border-slate-100">
                  <div className="flex items-center gap-4 overflow-hidden">
                    <span className="text-lg font-bold text-slate-300 w-5">{index + 1}</span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-bold text-slate-900 text-sm truncate">{post.title}</span>
                      <span className="text-xs text-slate-500 font-medium">{post.authors?.name || "Anónimo"}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 shrink-0">
                    <div className="flex flex-col items-end">
                      <span className="text-xs text-slate-500 font-bold tracking-wider uppercase mb-0.5">Vistas</span>
                      <span className="text-sm font-bold text-slate-900">{formatNum(post.views || 0)}</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-xs text-slate-500 font-bold tracking-wider uppercase mb-0.5">Likes</span>
                      <span className="text-sm font-bold text-slate-900">{formatNum(post.likes || 0)}</span>
                    </div>
                  </div>
                </div>
              ))}
              
              {topPosts.length === 0 && (
                <div className="text-center text-slate-500 py-8 text-sm">Aún no hay artículos publicados.</div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}