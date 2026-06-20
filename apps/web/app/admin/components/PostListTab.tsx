// apps/web/app/admin/components/PostListTab.tsx
"use client";

import { useState, useEffect } from "react";
// 👇 CORRECCIÓN: Usamos tu cliente centralizado del monorepo
import { createClientBrowser } from "@repo/db"; 
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface PostListTabProps {
  currentUser: any;
  onEditPost: (post: any) => void;
  onNewPost: () => void;
}

export function PostListTab({ currentUser, onEditPost, onNewPost }: PostListTabProps) {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      // 👇 Instanciamos el cliente de forma limpia y sin exponer variables aquí
      const supabase = createClientBrowser();

      // Traemos todos los posts, ordenados por fecha de creación
      const { data, error } = await supabase
        .from("posts")
        .select(`
          id, title, is_published, published_at, views, likes,
          authors (id, name),
          categories (name)
        `)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error cargando posts:", error);
      } else if (data) {
        setPosts(data);
      }
      setLoading(false);
    }
    
    fetchPosts();
  }, []);

  // Función para determinar el estado real del post (Borrador, Programado, Publicado)
  const getPostStatus = (post: any) => {
    if (!post.is_published) return { label: "Borrador", color: "bg-slate-100 text-slate-600" };
    
    const publishDate = new Date(post.published_at);
    if (publishDate > new Date()) return { label: "Programado", color: "bg-amber-100 text-amber-700" };
    
    return { label: "Publicado", color: "bg-green-100 text-green-700" };
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-slate-500 gap-4">
        <span className="material-symbols-rounded animate-spin text-4xl text-blue-600">progress_activity</span>
        <p className="font-medium">Cargando base de datos de artículos...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 pb-24">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Base de Datos de Posts</h1>
          <p className="text-slate-500 mt-1 text-sm md:text-base">Gestiona todos los artículos de la plataforma.</p>
        </div>
        <button 
          onClick={onNewPost}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-bold flex items-center justify-center gap-2 transition-colors shadow-sm active:scale-95 shrink-0"
        >
          <span className="material-symbols-rounded text-[20px]">add</span> Nuevo Post
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs uppercase tracking-wider">
              <th className="p-4 font-bold w-2/5">Título</th>
              <th className="p-4 font-bold">Autor</th>
              <th className="p-4 font-bold">Categoría</th>
              <th className="p-4 font-bold">Estado / Fecha</th>
              <th className="p-4 font-bold text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {posts.map((post) => {
              const status = getPostStatus(post);
              // 👇 Verificación estricta de propiedad: Solo el autor puede editar
              const isOwner = post.authors?.id === currentUser?.id;

              return (
                <tr key={post.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="p-4">
                    <p className="font-bold text-slate-900 line-clamp-1">{post.title}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-500 font-medium">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-rounded text-[14px]">visibility</span> {post.views || 0}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-rounded text-[14px]">favorite</span> {post.likes || 0}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 text-sm font-medium text-slate-700">
                    {post.authors?.name || "Desconocido"}
                  </td>
                  <td className="p-4">
                    <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">
                      {post.categories?.name || "Sin categoría"}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col items-start gap-1.5">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide ${status.color}`}>
                        {status.label}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        {format(new Date(post.published_at), "dd MMM, yyyy - HH:mm", { locale: es })}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    {isOwner ? (
                      <button 
                        onClick={() => onEditPost(post)}
                        className="text-blue-600 bg-blue-50/0 hover:bg-blue-50 px-4 py-2 rounded-xl text-sm font-bold transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                      >
                        Editar
                      </button>
                    ) : (
                      <span className="text-slate-400 text-sm font-medium flex items-center justify-end gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg w-max ml-auto">
                        <span className="material-symbols-rounded text-[16px]">lock</span> Solo lectura
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
            
            {posts.length === 0 && (
              <tr>
                <td colSpan={5} className="p-12 text-center text-slate-500">
                  <span className="material-symbols-rounded text-4xl block mb-2 opacity-50">article</span>
                  No hay posts creados todavía.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}