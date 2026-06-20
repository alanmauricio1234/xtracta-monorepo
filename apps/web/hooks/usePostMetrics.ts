// apps/web/hooks/usePostMetrics.ts
import { useState, useEffect } from "react";
// Importamos el cliente de base de datos que funciona en el navegador
import { createClientBrowser } from "@repo/db"; 

interface PostMetrics {
  views: number;
  likes: number;
  shares: number;
  comments: number;
}

// Ahora recibe al usuario como parámetro (se lo pasa el servidor), ya no usa AuthContext
export function usePostMetrics(postId: string, user: any) {
  const supabase = createClientBrowser();
  
  const [metrics, setMetrics] = useState<PostMetrics>({
    views: 0,
    likes: 0,
    shares: 0,
    comments: 0,
  });
  const [isLiked, setIsLiked] = useState(false);

  // Cargar métricas en vivo y verificar si el usuario ya dio like
  useEffect(() => {
    if (!postId) return;

    async function fetchMetrics() {
      // 1. Traer vistas, likes y shares
      const { data } = await supabase
        .from("posts")
        .select("views, likes, shares")
        .eq("id", postId)
        .single();

      // 2. Contar comentarios exactos
      const { count: commentsCount } = await supabase
        .from("comments")
        .select("*", { count: "exact", head: true })
        .eq("post_id", postId);

      if (data) {
        setMetrics({
          views: data.views || 0,
          likes: data.likes || 0,
          shares: data.shares || 0,
          comments: commentsCount || 0,
        });
      }

      // 3. Si hay usuario logueado, revisar si le dio like a este post
      if (user) {
        const { data: likeData } = await supabase
          .from("post_likes")
          .select("post_id")
          .eq("post_id", postId)
          .eq("user_id", user.id)
          .maybeSingle();

        if (likeData) setIsLiked(true);
      }
    }

    fetchMetrics();
    
    // Sumar 1 a las vistas cada vez que alguien entra
    incrementMetric("views");
  }, [postId, user]); // Se ejecuta cuando el ID del post o el usuario cambian


  // Función para llamar a tu función de base de datos (RPC)
  const incrementMetric = async (metric: "views" | "likes" | "shares") => {
    try {
      const { data, error } = await supabase.rpc("increment_metrics", {
        target_post_id: postId,
        metric_name: metric,
      });
      
      if (!error && data) {
        setMetrics((prev) => ({ ...prev, [metric]: data }));
      }
    } catch (error) {
      console.error(`Error incrementing ${metric}:`, error);
    }
  };

  // La magia del Like instantáneo
  const toggleLike = async (): Promise<boolean> => {
    if (!user) return false; // Bloquear si no está logueado

    try {
      if (isLiked) {
        // Quitar Like
        await supabase.from("post_likes").delete().eq("user_id", user.id).eq("post_id", postId);
        setMetrics((prev) => ({ ...prev, likes: Math.max(0, prev.likes - 1) }));
        setIsLiked(false);
      } else {
        // Dar Like
        await supabase.from("post_likes").insert({ user_id: user.id, post_id: postId });
        setMetrics((prev) => ({ ...prev, likes: prev.likes + 1 }));
        setIsLiked(true);
      }
      return true;
    } catch (error) {
      return false;
    }
  };

  const handleShare = async () => {
    await incrementMetric("shares");
  };

  return {
    metrics,
    isLiked,
    toggleLike,
    handleShare,
    isLoggedIn: !!user,
  };
}