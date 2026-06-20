"use client";

import { useState } from "react";
import { toast } from "sonner";

interface CommentFormProps {
  user: any;
  placeholder?: string;
  submitLabel?: string;
  isReply?: boolean;
  onSubmit: (content: string) => Promise<boolean>;
  onCancel?: () => void;
}

export function CommentForm({ 
  user, 
  placeholder = "Añade tu perspectiva...", 
  submitLabel = "Publicar", 
  isReply = false, 
  onSubmit, 
  onCancel 
}: CommentFormProps) {
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim() || content.length > 1000) {
      toast.error("El comentario debe tener entre 1 y 1000 caracteres.");
      return;
    }
    setIsSubmitting(true);
    const success = await onSubmit(content);
    if (success) setContent(""); // Limpiamos si fue exitoso
    setIsSubmitting(false);
  };

  return (
    <div className={`flex gap-4 ${isReply ? 'mt-4' : 'mb-16'}`}>
      <div className={`rounded-full border border-slate-200 shrink-0 overflow-hidden shadow-sm flex items-center justify-center bg-white ${isReply ? 'w-10 h-10' : 'w-12 h-12'}`}>
        {user?.user_metadata?.avatar_url ? (
          <img src={user.user_metadata.avatar_url} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        ) : (
          <span className="material-symbols-rounded text-slate-300">person</span>
        )}
      </div>
      <div className="grow">
        <textarea
          className={`w-full p-4 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400/50 transition-all outline-none resize-none placeholder:text-slate-400 bg-white border border-slate-200 ${isReply ? 'rounded-xl text-[14px]' : 'rounded-2xl text-[15px] shadow-inner'}`}
          placeholder={placeholder}
          rows={isReply ? 2 : 3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={isSubmitting}
          maxLength={1000}
        />
        <div className={`flex items-center mt-3 ${isReply ? 'gap-2 justify-start' : 'justify-between'}`}>
          {!isReply && <p className="text-[11px] text-slate-400 font-medium">Por favor, mantén un tono profesional.</p>}
          <div className="flex gap-2">
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !content.trim()}
              className={`font-bold transition-all disabled:opacity-50 text-white ${isReply ? 'bg-primary hover:bg-blue-700 px-4 py-1.5 rounded-full text-[13px]' : 'bg-slate-900 hover:bg-black px-7 py-2.5 rounded-full text-[14px]'}`}
            >
              {isSubmitting ? "Enviando..." : submitLabel}
            </button>
            {isReply && onCancel && (
              <button onClick={onCancel} className="text-slate-500 hover:bg-slate-100 px-4 py-1.5 rounded-full text-[13px] font-bold transition-colors">
                Cancelar
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}