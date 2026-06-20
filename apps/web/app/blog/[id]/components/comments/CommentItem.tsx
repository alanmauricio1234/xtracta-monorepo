"use client";

import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import type { Comment } from "../../../../../hooks/services.comments";
import { CommentForm } from "./CommentForm";

interface CommentItemProps {
  comment: Comment;
  user: any;
  onReplySubmit: (parentId: string, content: string) => Promise<boolean>;
  isNested?: boolean; // Para saber si es una respuesta y no aplicarle los mismos estilos que al padre
}

export function CommentItem({ comment, user, onReplySubmit, isNested = false }: CommentItemProps) {
  const [isReplying, setIsReplying] = useState(false);

  const timeAgo = formatDistanceToNow(new Date(comment.created_at), { addSuffix: true, locale: es });
  const avatarUrl = comment.users?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(comment.users?.name || "Usuario")}`;

  const handleReply = async (content: string) => {
    const success = await onReplySubmit(comment.id, content);
    if (success) setIsReplying(false);
    return success;
  };

  return (
    <div className={`relative ${isNested ? 'flex gap-4 bg-[#fafafa] z-10' : ''}`}>
      
      {/* Línea conectora visual para los padres con respuestas */}
      {!isNested && comment.replies && comment.replies.length > 0 && (
        <div className="absolute left-6 top-12 bottom-0 w-px bg-slate-200" />
      )}

      <div className={`flex relative z-10 bg-[#fafafa] ${isNested ? 'gap-4 w-full' : 'gap-6'}`}>
        <div className={`rounded-full border border-slate-200 shrink-0 overflow-hidden shadow-sm bg-white ${isNested ? 'w-10 h-10' : 'w-12 h-12'}`}>
          <img src={avatarUrl} alt={comment.users?.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        
        <div className="grow">
          <div className="flex items-center gap-3 mb-1.5">
            <span className={`font-bold text-slate-900 ${isNested ? 'text-[14px]' : 'text-[15px]'}`}>{comment.users?.name}</span>
            <span className="text-[12px] font-medium text-slate-400">{timeAgo}</span>
          </div>
          <p className={`text-slate-700 leading-relaxed mb-3 ${isNested ? 'text-[14px]' : 'text-[15px]'}`}>{comment.content}</p>
          
          <div className="flex items-center gap-6">
            {!isNested && (
              <button onClick={() => setIsReplying(!isReplying)} className="flex items-center gap-1.5 text-[13px] font-bold text-primary hover:text-blue-700 transition-colors">
                <span className="material-symbols-rounded text-[18px]">reply</span> Responder
              </button>
            )}
            <button className="flex items-center gap-1.5 text-[12px] text-slate-400 hover:text-red-500 transition-colors group">
              <span className="material-symbols-rounded text-[18px] group-hover:fill-current">favorite</span> <span>0</span>
            </button>
          </div>

          {/* Formulario de respuesta condicional */}
          {isReplying && user && (
            <CommentForm 
              user={user} 
              isReply={true} 
              placeholder="Escribe tu respuesta..." 
              submitLabel="Responder" 
              onSubmit={handleReply} 
              onCancel={() => setIsReplying(false)} 
            />
          )}
        </div>
      </div>

      {/* Renderizado recursivo de las respuestas */}
      {!isNested && comment.replies && comment.replies.length > 0 && (
        <div className="ml-16 mt-8 space-y-8">
          {comment.replies.map((reply) => (
             <CommentItem key={reply.id} comment={reply} user={user} onReplySubmit={onReplySubmit} isNested={true} />
          ))}
        </div>
      )}
    </div>
  );
}