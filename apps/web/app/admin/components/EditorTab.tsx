"use client";

import { useState, useEffect, useRef } from "react";
import { createClientBrowser } from "@repo/db";
import { toast } from "sonner";
import { EditorToolbar } from "./editor/EditorToolbar";
import { EditorSidebar } from "./editor/EditorSidebar";

export function EditorTab({ currentUser, postToEdit, onSaved }: { currentUser: any, postToEdit?: any, onSaved: () => void }) {
  const supabase = createClientBrowser();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ESTADO GLOBAL (Orquestador)
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [authorId, setAuthorId] = useState("");
  
  const [scheduleEnabled, setScheduleEnabled] = useState(false);
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");

  const [categories, setCategories] = useState<any[]>([]);
  const [authors, setAuthors] = useState<any[]>([]);

  useEffect(() => {
    async function initEditor() {
      const [catsRes, authsRes] = await Promise.all([
        supabase.from("categories").select("id, name"),
        supabase.from("authors").select("id, name, username"),
      ]);
      if (catsRes.data) setCategories(catsRes.data);
      if (authsRes.data) setAuthors(authsRes.data);

      if (postToEdit) {
        setTitle(postToEdit.title || "");
        setSummary(postToEdit.summary || "");
        setContent(postToEdit.content || "");
        setImageUrl(postToEdit.image_url || "");
        setAuthorId(postToEdit.id_author || postToEdit.authors?.id || "");
        setCategoryId(postToEdit.id_category || postToEdit.categories?.id || "");
        
        const pubDate = new Date(postToEdit.published_at);
        if (pubDate > new Date()) {
          setScheduleEnabled(true);
          // 👇 Extraemos exactamente los primeros 10 caracteres (YYYY-MM-DD)
          setScheduleDate(pubDate.toISOString().substring(0, 10)); 
          // 👇 Extraemos exactamente 5 caracteres a partir de la posición 11 (HH:mm)
          setScheduleTime(pubDate.toISOString().substring(11, 16));
        }
      } else {
        const me = authsRes.data?.find((a) => a.id === currentUser?.id);
        if (me) setAuthorId(me.id.toString());
      }
    }
    initEditor();
  }, [postToEdit, currentUser]);

  const applyFormat = (startTag: string, endTag: string, defaultText: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const textToWrap = content.substring(start, end) || defaultText;
    setContent(content.substring(0, start) + startTag + textToWrap + endTag + content.substring(end));
    setTimeout(() => { textarea.focus(); textarea.setSelectionRange(start + startTag.length, start + startTag.length + textToWrap.length); }, 0);
  };

  const applyListFormat = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = content.substring(start, end);
    const newText = text ? `<ul>\n${text.split('\n').filter(l => l.trim()).map(l => `  <li>${l}</li>`).join('\n')}\n</ul>\n` : "<ul>\n  <li>Elemento</li>\n</ul>\n";
    setContent(content.substring(0, start) + newText + content.substring(end));
  };

  const handleSave = async () => {
    if (!title || !content || !authorId || !categoryId) return toast.error("Faltan campos obligatorios");
    try {
      setIsSubmitting(true);
      const readTime = `${Math.max(1, Math.ceil(content.replace(/<[^>]+>/g, "").trim().split(/\s+/).length / 200))} min`;
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
      const publishDate = scheduleEnabled && scheduleDate && scheduleTime ? `${scheduleDate}T${scheduleTime}:00` : new Date().toISOString();

      const postData = { title, summary, content, image_url: imageUrl, slug, id_category: categoryId, id_author: authorId, is_published: true, read_time: readTime, published_at: publishDate };
      
      const { error } = postToEdit 
        ? await supabase.from("posts").update(postData).eq("id", postToEdit.id)
        : await supabase.from("posts").insert([postData]);
        
      if (error) throw error;
      toast.success(postToEdit ? "¡Actualizado!" : "¡Publicado!");
      onSaved();
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 flex overflow-hidden bg-white w-full h-full">
      {/* ZONA DE EDICIÓN (LIENZO) */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-slate-800">
              {postToEdit ? "Editando Publicación" : "Crear Nueva Publicación"}
            </h2>
            <button 
              disabled={isSubmitting} 
              onClick={handleSave} 
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-white transition-all active:scale-95 disabled:opacity-50 ${postToEdit ? "bg-blue-600 hover:bg-blue-700" : scheduleEnabled ? "bg-amber-500 hover:bg-amber-600" : "bg-green-500 hover:bg-green-600"}`}
            >
              <span className="material-symbols-rounded text-[20px]">
                {postToEdit ? "save" : scheduleEnabled ? "calendar_clock" : "send"}
              </span>
              {isSubmitting ? "Guardando..." : postToEdit ? "Actualizar" : scheduleEnabled ? "Programar" : "Publicar Ahora"}
            </button>
          </div>

          <input placeholder="Título del post…" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full text-[32px] font-bold border-0 p-0 focus:outline-none placeholder:text-slate-300 text-slate-900" />
          <textarea placeholder="Resumen breve o extracto..." value={summary} onChange={(e) => setSummary(e.target.value)} className="w-full min-h-[60px] text-[15px] border-0 p-0 focus:outline-none resize-none placeholder:text-slate-400 text-slate-600" />

          {/* INYECCIÓN DEL COMPONENTE DE HERRAMIENTAS */}
          <EditorToolbar applyFormat={applyFormat} applyListFormat={applyListFormat} />

          <textarea
            ref={textareaRef}
            placeholder="Escribe el contenido HTML aquí..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full min-h-[500px] text-[15px] border-0 p-4 focus:outline-none resize-none font-mono bg-slate-50 rounded-xl text-slate-700 leading-relaxed"
          />
        </div>
      </div>

      {/* INYECCIÓN DEL PANEL LATERAL */}
      <EditorSidebar 
        state={{ authorId, categoryId, imageUrl, scheduleEnabled, scheduleDate, scheduleTime }}
        setters={{ setAuthorId, setCategoryId, setImageUrl, setScheduleEnabled, setScheduleDate, setScheduleTime }}
        lists={{ authors, categories }}
      />
    </div>
  );
}