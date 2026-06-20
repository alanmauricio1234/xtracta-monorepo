"use client";

export function EditorSidebar({ state, setters, lists }: any) {
  return (
    <div className="w-80 bg-slate-50 border-l border-slate-200 overflow-y-auto p-6 space-y-6 shrink-0">
      <section>
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Autor</label>
        <select value={state.authorId} onChange={(e) => setters.setAuthorId(e.target.value)} className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm bg-white outline-none">
          <option value="">Seleccionar autor...</option>
          {lists.authors.map((a: any) => (<option key={a.id} value={a.id}>{a.name}</option>))}
        </select>
      </section>

      <section>
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Categoría</label>
        <select value={state.categoryId} onChange={(e) => setters.setCategoryId(e.target.value)} className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm bg-white outline-none">
          <option value="">Seleccionar...</option>
          {lists.categories.map((c: any) => (<option key={c.id} value={c.id}>{c.name}</option>))}
        </select>
      </section>

      <section>
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Imagen Destacada</label>
        <input placeholder="URL de la imagen..." value={state.imageUrl} onChange={(e) => setters.setImageUrl(e.target.value)} className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm bg-white outline-none" />
        {state.imageUrl && <img src={state.imageUrl} alt="Preview" className="mt-3 w-full h-32 object-cover rounded-lg shadow-sm border border-slate-200" />}
      </section>

      <section className="border-t border-slate-200 pt-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-bold text-slate-700">Programar publicación</span>
          <button 
            type="button" 
            onClick={() => setters.setScheduleEnabled(!state.scheduleEnabled)} 
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors ${state.scheduleEnabled ? "bg-blue-500" : "bg-slate-300"}`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${state.scheduleEnabled ? "translate-x-4" : "translate-x-1"}`} />
          </button>
        </div>
        
        {state.scheduleEnabled && (
          <div className="space-y-3">
            <input type="date" value={state.scheduleDate} onChange={(e) => setters.setScheduleDate(e.target.value)} className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm outline-none" />
            <input type="time" value={state.scheduleTime} onChange={(e) => setters.setScheduleTime(e.target.value)} className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm outline-none" />
          </div>
        )}
      </section>
    </div>
  );
}