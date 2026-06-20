"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { Navbar } from "@repo/ui/navbar";
import { Footer } from "@repo/ui/footer";

interface SiteLayoutProps {
  children: ReactNode;
  user: any;
  userProfile: any;
  isAdmin: boolean;
}

export function SiteLayout({ children, user, userProfile, isAdmin }: SiteLayoutProps) {
  const pathname = usePathname();
  
  // Detectamos si estamos en la zona de administración
  const isAdminRoute = pathname.startsWith("/admin");

  // Si es la ruta del admin, devolvemos SOLO el contenido (App aislada)
  if (isAdminRoute) {
    return <>{children}</>;
  }

  // Si es cualquier otra página, le ponemos su Navbar y Footer normal
  return (
    <>
      <Navbar user={user} userProfile={userProfile} isAdmin={isAdmin} />
      <div className="min-h-screen flex flex-col">
        <div className="flex-grow">
          {children}
        </div>
        <Footer />
      </div>
    </>
  );
}