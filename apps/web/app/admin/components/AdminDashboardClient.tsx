// apps/web/app/admin/components/AdminDashboardClient.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { PostListTab } from "./PostListTab";
import { EditorTab } from "./EditorTab";
import { MediaTab } from "./MediaTab";
import { AnalyticsTab } from "./AnalyticsTab";

export type TabType = "posts" | "editor" | "media" | "analytics";

export function AdminDashboardClient({ user }: { user: any }) {
  const [activeTab, setActiveTab] = useState<TabType>("posts");
  const [postToEdit, setPostToEdit] = useState<any>(null);

  const handleEditPost = (post: any) => {
    setPostToEdit(post);
    setActiveTab("editor");
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* CONTROLADOR DE NAVEGACIÓN SUPERIOR */}
      <div className="h-14 border-b border-black/5 bg-white/70 backdrop-blur-xl flex items-center justify-between px-6 shrink-0 shadow-xs z-10">
        <div className="flex items-center gap-6">
          <Link href="/blog" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors font-semibold text-sm">
            <span className="material-symbols-rounded text-[20px]">arrow_back</span> Regresar al Blog
          </Link>
          
          <div className="flex bg-slate-100 p-1 rounded-xl gap-1">
            <button
              onClick={() => { setActiveTab("posts"); setPostToEdit(null); }}
              className={`flex items-center gap-1.5 px-4 py-1.5 text-[12px] font-bold rounded-md transition-all ${activeTab === "posts" ? "bg-white shadow-xs text-slate-900" : "text-slate-500 hover:text-slate-700"}`}
            >
              <span className="material-symbols-rounded text-[16px]">view_list</span> Mis Posts
            </button>
            <button
              onClick={() => setActiveTab("editor")}
              className={`flex items-center gap-1.5 px-4 py-1.5 text-[12px] font-bold rounded-md transition-all ${activeTab === "editor" ? "bg-white shadow-xs text-slate-900" : "text-slate-500 hover:text-slate-700"}`}
            >
              <span className="material-symbols-rounded text-[16px]">edit_document</span> {postToEdit ? "Modificando Post" : "Editor"}
            </button>
            <button
              onClick={() => setActiveTab("media")}
              className={`flex items-center gap-1.5 px-4 py-1.5 text-[12px] font-bold rounded-md transition-all ${activeTab === "media" ? "bg-white shadow-xs text-slate-900" : "text-slate-500 hover:text-slate-700"}`}
            >
              <span className="material-symbols-rounded text-[16px]">photo_library</span> Biblioteca
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`flex items-center gap-1.5 px-4 py-1.5 text-[12px] font-bold rounded-md transition-all ${activeTab === "analytics" ? "bg-white shadow-xs text-slate-900" : "text-slate-500 hover:text-slate-700"}`}
            >
              <span className="material-symbols-rounded text-[16px]">bar_chart</span> Analíticas
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
          {user?.email?.split('@')[0]} (Admin)
        </div>
      </div>

      {/* ÁREA DE TRABAJO */}
      <div className="flex-1 overflow-hidden bg-[#F5F5F7] relative">
        <AnimatePresence mode="wait">
          {activeTab === "posts" && (
            <motion.div key="posts" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full overflow-y-auto">
              <PostListTab currentUser={user} onEditPost={handleEditPost} onNewPost={() => setActiveTab("editor")} />
            </motion.div>
          )}
          
          {activeTab === "editor" && (
            <motion.div key="editor" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex overflow-hidden">
              <EditorTab 
                currentUser={user} 
                postToEdit={postToEdit} 
                onSaved={() => {
                  setActiveTab("posts"); // Volvemos a la lista tras guardar
                  setPostToEdit(null);   // Limpiamos la memoria
                }} 
              />
            </motion.div>
          )}

          {activeTab === "media" && (
            <motion.div key="media" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex overflow-hidden">
              <MediaTab />
            </motion.div>
          )}

          {activeTab === "analytics" && (
            <motion.div key="analytics" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex overflow-hidden">
              <AnalyticsTab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}