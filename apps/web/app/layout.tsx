// apps/web/app/layout.tsx
import type { Metadata } from "next";
import { Inter, MuseoModerno } from "next/font/google";
import "./globals.css";
import { Toaster } from 'sonner';

import { Navbar } from "@repo/ui/navbar";
import { Footer } from "@repo/ui/footer";
import { SiteLayout } from "../components/SiteLayout";
import { createClient } from "../lib/supabase/server"; // Importamos tu nuevo cliente de servidor
import { GlobalLoginModal } from '../components/GlobalLoginModal';

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const museoModerno = MuseoModerno({ subsets: ["latin"], variable: '--font-museo' });

export const metadata: Metadata = {
  // 🧠 MAGIA SEO: Usamos un template
  title: {
    default: "Xtracta | Soluciones Contables y Fiscales", // Lo que sale en la página principal
    template: "%s | Xtracta", // El %s se reemplaza automáticamente por el título de tus posts
  },
  description: "Descarga masiva de CFDI, gestión inteligente y actualización fiscal y financiera.",
  
  // Metadatos base para que los links se vean bien en WhatsApp/Twitter si comparten la página principal
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://xtracta.com", // Cambia esto por tu dominio real luego
    siteName: "Xtracta",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // MAGIA SERVER-FIRST: Obtenemos el usuario en el servidor ANTES de pintar el HTML
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let isAdmin = false;
  let userProfile = null;

  // Si hay usuario, traemos sus datos extra (como su avatar y si es admin)
  if (user) {
    const { data } = await supabase
      .from('users')
      .select('avatar_url, name, is_admin')
      .eq('id', user.id)
      .single();
    
    if (data) {
      isAdmin = !!data.is_admin;
      userProfile = data;
    }
  }

return (
    <html lang="es">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />
      </head>
      <body className={`${inter.className} ${inter.variable} ${museoModerno.variable} text-slate-900 antialiased`}>
        
        {/* 1. Alertas del sistema */}
        <Toaster position="bottom-right" richColors />
        
        {/* 2. El controlador que decide si renderiza la Navbar/Footer o deja la App limpia */}
        <SiteLayout user={user} userProfile={userProfile} isAdmin={isAdmin}>
          {children}
        </SiteLayout>

        {/* 3. El interceptor global para obligar a loguearse si dan likes/comentan */}
        <GlobalLoginModal /> 

      </body>
    </html>
  );
}