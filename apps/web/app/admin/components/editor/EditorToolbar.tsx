"use client";

interface EditorToolbarProps {
  applyFormat: (start: string, end: string, defaultText: string) => void;
  applyListFormat: () => void;
}

export function EditorToolbar({ applyFormat, applyListFormat }: EditorToolbarProps) {
  const btnClass = "p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-200 rounded-lg transition-colors flex items-center justify-center";
  
  return (
    <div className="flex flex-wrap items-center gap-1 p-2 bg-slate-50 border border-slate-200 rounded-xl">
      <button onClick={() => applyFormat("<strong>", "</strong>", "Negrita")} className={btnClass} title="Negrita">
        <span className="material-symbols-rounded text-[18px]">format_bold</span>
      </button>
      <button onClick={() => applyFormat("<em>", "</em>", "Cursiva")} className={btnClass} title="Cursiva">
        <span className="material-symbols-rounded text-[18px]">format_italic</span>
      </button>
      <button onClick={() => applyFormat("<u>", "</u>", "Subrayado")} className={btnClass} title="Subrayado">
        <span className="material-symbols-rounded text-[18px]">format_underlined</span>
      </button>
      
      <div className="w-px h-6 bg-slate-300 mx-2" />
      
      <button onClick={() => applyFormat("<h2>", "</h2>", "Subtítulo (Sección)")} className={`${btnClass} font-bold text-xs`} title="H2">H2</button>
      <button onClick={() => applyFormat("<h3>", "</h3>", "Subtítulo menor")} className={`${btnClass} font-bold text-xs`} title="H3">H3</button>
      <button onClick={() => applyFormat("<p>", "</p>", "Párrafo")} className={`${btnClass} font-bold text-xs`} title="Párrafo">P</button>
      
      <div className="w-px h-6 bg-slate-300 mx-2" />
      
      <button onClick={applyListFormat} className={btnClass} title="Lista">
        <span className="material-symbols-rounded text-[18px]">format_list_bulleted</span>
      </button>
      <button onClick={() => applyFormat('<a href="URL" class="text-blue-600 underline">', "</a>", "Enlace")} className={btnClass} title="Enlace">
        <span className="material-symbols-rounded text-[18px]">link</span>
      </button>
      <button onClick={() => applyFormat('<img src="URL" alt="" class="w-full rounded-xl my-4" />', "", "")} className={btnClass} title="Imagen">
        <span className="material-symbols-rounded text-[18px]">image</span>
      </button>
    </div>
  );
}