"use client";

import { Button } from "./button";

// MOCK temporal. Luego pasaremos los datos reales de Supabase por props.
const MOCK_USER = null; 

export const UserMenu = () => {
  const signInWithGoogle = () => console.log("Abriendo modal de Supabase");
  const signOut = () => console.log("Cerrando sesión");

  if (MOCK_USER) {
    return (
      <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full cursor-pointer hover:bg-slate-200 transition-colors">
        <span className="text-sm font-medium text-slate-700">Usuario Activo</span>
        <span className="material-symbols-rounded text-slate-500" onClick={signOut}>logout</span>
      </div>
    );
  }

  return (
    <Button variant="cta" onClick={signInWithGoogle} className="hidden sm:inline-flex">
      Regístrate
    </Button>
  );
};