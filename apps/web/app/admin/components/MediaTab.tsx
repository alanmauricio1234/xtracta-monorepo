"use client";

import { useState, useEffect, type ChangeEvent } from "react";
import { createClientBrowser } from "@repo/db";
import { toast } from "sonner";

export function MediaTab() {
  const supabase = createClientBrowser();
  
  const [mediaItems, setMediaItems] = useState<{ name: string; url: string }[]>([]);
  const [uploading, setUploading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // 1. CARGAR IMÁGENES DESDE EL BUCKET
  const fetchMedia = async () => {
    try {
      const { data, error } = await supabase.storage
        .from("blog-images")
        .list("img_posts");
      
      if (error) {
        console.error("Error de Supabase:", error);
        toast.error("No se pudieron cargar las imágenes");
        return;
      }

      if (data) {
        const items = data
          .filter((file) => file.name !== ".emptyFolderPlaceholder")
          .map((file) => ({
            name: file.name,
            url: supabase.storage
              .from("blog-images")
              .getPublicUrl(`img_posts/${file.name}`).data.publicUrl,
          }));
        setMediaItems(items);
      }
    } catch (err) {
      console.error("Error inesperado en fetchMedia:", err);
    }
  };

  // Cargar al montar el componente
  useEffect(() => {
    fetchMedia();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 2. SUBIR NUEVA IMAGEN
  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    try {
      if (!e.target.files?.[0]) return;
      setUploading(true);
      
      const file = e.target.files[0];
      // Limpiamos el nombre para evitar errores en URLs
      const cleanFileName = file.name.replace(/[^a-zA-Z0-9.]/g, "_");
      const fileName = `${Date.now()}-${cleanFileName}`;
      
      const { error } = await supabase.storage
        .from("blog-images")
        .upload(`img_posts/${fileName}`, file);
      
      if (error) throw error;
      
      toast.success("Imagen subida a la biblioteca");
      fetchMedia(); // Recargar la lista
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Error al subir imagen"); 
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex-1 p-4 md:p-8 overflow-y-auto w-full h-full">
      <div className="max-w-6xl mx-auto space-y-8 pb-24">
        
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Biblioteca de Medios</h1>
            <p className="text-slate-500 mt-1 text-sm md:text-base">Gestiona las imágenes de tus artículos.</p>
          </div>
          
          <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-bold flex items-center gap-2 transition-all shadow-sm active:scale-95 shrink-0">
            <span className="material-symbols-rounded text-[20px]">
              {uploading ? "cloud_sync" : "cloud_upload"}
            </span>
            {uploading ? "Subiendo..." : "Subir Imagen"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleUpload}
              disabled={uploading}
            />
          </label>
        </div>

        {/* GRID DE IMÁGENES */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-8">
          {mediaItems.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm aspect-square"
            >
              <img
                src={item.url}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* OVERLAY Y BOTÓN DE COPIAR */}
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity backdrop-blur-[2px]">
                <button
                  className="text-slate-900 bg-white hover:scale-110 transition-transform p-3 rounded-full shadow-lg flex items-center justify-center"
                  title="Copiar URL"
                  onClick={() => {
                    navigator.clipboard.writeText(item.url);
                    toast.success("URL copiada al portapapeles");
                    setCopiedIndex(index);
                    setTimeout(() => setCopiedIndex(null), 2000);
                  }}
                >
                  <span className={`material-symbols-rounded text-[20px] ${copiedIndex === index ? "text-green-600" : ""}`}>
                    {copiedIndex === index ? "check" : "content_copy"}
                  </span>
                </button>
              </div>
            </div>
          ))}

          {mediaItems.length === 0 && !uploading && (
            <div className="col-span-full py-20 text-center text-slate-500 border-2 border-dashed border-slate-200 rounded-3xl">
              <span className="material-symbols-rounded text-4xl block mb-2 opacity-50">photo_library</span>
              Tu biblioteca está vacía. Sube tu primera imagen.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}