// apps/web/app/admin/layout.tsx
import { createClient } from "../../lib/supabase/server";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

export const metadata = {
  title: "Panel Admin | Xtracta",
  robots: "noindex, nofollow", // 👈 PROTECCIÓN SEO: Le prohíbe explícitamente a Google e IA indexar esta página
};

export default async function AdminLayout({ children }: { children: ReactNode }) {

  
  const supabase = await createClient();
  
  // 1. Verificación básica: ¿Existe token/sesión en las cookies seguras?
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect("/"); // Portazo inmediato al intruso
  }

  // 2. Verificación profunda: ¿Su rol registrado en la base de datos es administrador?
  const { data: profile } = await supabase
    .from("users")
    .select("is_admin")
    .eq("id", user.id)
    .single();

  if (!profile || !profile.is_admin) {
    redirect("/"); // Si no es admin, devuélvelo al inicio de inmediato
  }

  // Si pasa las dos aduanas, el servidor le otorga acceso al panel
  return (
    <div className="bg-[#F5F5F7] min-h-screen text-[#1D1D1F]">
      {children}
    </div>
  );
}