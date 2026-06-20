// apps/web/app/blog/[id]/components/CommentsSection.tsx
"use client";

import { useState, useEffect } from "react";
import { createClientBrowser } from "@repo/db"; // 👈 Importamos para el Login
import { commentsService, type Comment } from "../../../../hooks/services.comments";
import { CommentForm } from "./comments/CommentForm";
import { CommentItem } from "./comments/CommentItem";

interface CommentsSectionProps {
  postId: string;
  user: any;
}

export function CommentsSection({ postId, user }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingAuth, setLoadingAuth] = useState(false); // 👈 Estado para el botón de Google

  useEffect(() => {
    let isMounted = true;
    commentsService.getCommentsByPost(postId).then(data => {
      if (isMounted) {
        setComments(data);
        setLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, [postId]);

  const handleCreateComment = async (content: string): Promise<boolean> => {
    const comment = await commentsService.createComment(postId, user.id, content, null);
    if (comment) {
      setComments([comment, ...comments]);
      return true;
    }
    return false;
  };

  const handleCreateReply = async (parentId: string, content: string): Promise<boolean> => {
    const reply = await commentsService.createComment(postId, user.id, content, parentId);
    if (reply) {
      setComments(comments.map((c) => c.id === parentId ? { ...c, replies: [...(c.replies || []), reply] } : c));
      return true;
    }
    return false;
  };

  // 👇 LÓGICA DE INICIO DE SESIÓN DIRECTA
  const handleGoogleSignIn = async () => {
    setLoadingAuth(true);
    try {
      const supabase = createClientBrowser();
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
    } catch (error) {
      console.error(error);
      setLoadingAuth(false);
    }
  };

  if (loading) {
    return (
      <section className="mt-16 bg-[#fafafa] rounded-4xl p-8 md:p-12 border border-slate-100 flex justify-center py-16">
        <span className="material-symbols-rounded animate-spin text-4xl text-slate-300">progress_activity</span>
      </section>
    );
  }

  return (
    <section className="mt-16 bg-[#fafafa] rounded-3xl p-4 sm:p-8 md:p-12 border border-slate-100">
      <h3 className="text-2xl font-bold mb-10 text-slate-900">Conversación ({comments.length})</h3>

      {user ? (
        <CommentForm user={user} onSubmit={handleCreateComment} />
      ) : (
        /* 👇 TU DISEÑO DE MODAL, AHORA COMO UNA TARJETA INLINE HERMOSA 👇 */
        <div className="mb-16 relative mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 border border-slate-100  text-center">
          
          {/* Títulos */}
          <div className="mb-8 mt-2">
            <h2 className="text-2xl font-bold text-slate-900 mb-2 leading-tight">
              Inicia sesión <br /> para dar Like y Comentar
            </h2>
            <p className="text-slate-500 font-medium">
              Únete a la comunidad de <span className="text-slate-900 text-xl" style={{ fontFamily: 'var(--font-museo)' }}>Xtracta</span>
            </p>
          </div>

          {/* Botón de Google */}
          <button
            onClick={handleGoogleSignIn}
            disabled={loadingAuth}
            className="w-full flex items-center justify-center gap-3 bg-slate-50 border-2 border-slate-100 rounded-full py-3.5 px-6 font-bold text-slate-700 hover:bg-white hover:border-slate-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            {loadingAuth ? 'Iniciando sesión...' : 'Continuar con Google'}
          </button>

          <p className="text-[11px] max-w-sm mx-auto text-slate-400 font-medium text-center pt-4 mt-6 px-4">
            Al continuar, aceptas nuestros <a href="#" className="underline hover:no-underline text-blue-500">Términos de Servicio</a> y <a href="#" className="underline hover:no-underline text-blue-500">Política de Privacidad</a>
          </p>
        </div>
      )}

      <div className="space-y-12">
        {comments.length === 0 ? (
          <div className="text-center py-12">
            <span className="material-symbols-rounded text-5xl text-slate-200 mx-auto mb-3 block">chat_bubble</span>
            <p className="text-slate-500 font-medium">Sé el primero en comentar</p>
          </div>
        ) : (
          comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} user={user} onReplySubmit={handleCreateReply} />
          ))
        )}
      </div>
    </section>
  );
}