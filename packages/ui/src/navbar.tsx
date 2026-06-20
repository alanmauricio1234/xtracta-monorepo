"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';
import { motion, AnimatePresence } from 'framer-motion';
import { LogoXtracta } from './logo';
import { Button } from './button';
import { UserDropdown } from './user-dropdown';

export interface NavbarProps {
  user: any;
  userProfile: any;
  isAdmin: boolean;
}

const NAV_LINKS = [
  { name: 'Blog', path: '/blog', status: 'active' },
  { name: 'Herramientas', path: '/herramientas', status: 'soon' },
  { name: 'Catálogos', path: '#', status: 'soon' },
  { name: 'Nosotros', path: '#', status: 'soon' },
] as const;

export const Navbar = ({ user, userProfile, isAdmin }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Función REAL de inicio de sesión
  const handleLogin = async () => {
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  // Detectar scroll para el efecto de cristal (glassmorphism)
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bloqueo de scroll cuando el menú móvil está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    // Cleanup
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  // Cerrar menú automáticamente al cambiar de página
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent backdrop-blur-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 lg:px-0">
          <div className="flex items-center justify-between h-16">
            
            {/* 1. LOGO DINÁMICO */}
            <Link href="/" className="flex items-center gap-2 shrink-0 z-50">
              <LogoXtracta className="h-7 w-7" />
              {/* Se oculta en pantallas pequeñas (móvil), se muestra de md en adelante */}
              <span className="hidden md:block text-3xl font-light tracking-tighter text-gray-800" style={{ fontFamily: 'var(--font-museo)' }}>
                Xtracta
              </span>
            </Link>

            {/* 2. NAVEGACIÓN DESKTOP */}
            <div className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.path || (pathname.startsWith('/blog') && link.path === '/blog');
                return link.status === 'active' ? (
                  <Link key={link.name} href={link.path} className={`px-4 py-1.5 text-sm font-medium transition-all duration-300 rounded-full 
                  ${isActive 
                      ? 'bg-blue-50 text-primary' 
                      : 'text-slate-6600 hover:text-primary hover:bg-slate-100'}`}>
                    {link.name}
                  </Link>
                ) : (
                  <div key={link.name} className="px-4 py-1.5 text-sm font-medium text-slate-300 cursor-not-allowed flex items-center">
                    {link.name}
                    <span className="ml-1 text-[9px] bg-slate-50 px-1.5 py-0.3 rounded-full uppercase tracking-tighter">Pronto</span>
                  </div>
                );
              })}
            </div>

            {/* 3. BOTONES DE ACCIÓN Y MENÚ HAMBURGUESA */}
            <div className="flex items-center gap-3 lg:gap-4 z-50">
              {/* Botón Auth (Siempre visible, en móvil se adapta el tamaño) */}
              {user ? (
                <UserDropdown user={user} userProfile={userProfile} isAdmin={isAdmin} />
              ) : (
                <Button 
                  variant="cta" 
                  onClick={handleLogin}
                  
                >
                  {/* SVG de Google ultra-ligero */}
                  <svg className="w-5 h-5  rounded-full " viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  <span className="hidden lg:inline">Regístrate</span>
                  <span className="lg:hidden">Entrar</span>
                </Button>
              )}

              {/* Botón Hamburguesa (Solo Móvil) */}
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 -mr-2 text-slate-800 hover:bg-slate-100 rounded-full transition-all duration-300 flex items-center justify-center"
                aria-label="Toggle menu"
              >
                <span className="material-symbols-rounded text-2xl transition-transform duration-300">
                  {isOpen ? 'close' : 'menu'}
                </span>
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* ==================== MENÚ MÓVIL ANIMADO ==================== */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop oscuro con blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Panel del menú que cae desde arriba */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="lg:hidden fixed top-16 left-0 right-0 bg-white/95 backdrop-blur-xl z-40 border-b border-slate-100 shadow-xl rounded-b-3xl"
            >
              <div className="px-4 py-6">
                <nav className="space-y-2">
                  {NAV_LINKS.map((link, index) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      {link.status === 'active' ? (
                        <Link
                          href={link.path}
                          className={`flex items-center justify-between px-4 py-3.5 rounded-3xl text-base transition-all duration-300 ${
                            pathname.startsWith(link.path) ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-700 hover:bg-slate-50 font-medium'
                          }`}
                        >
                          <span>{link.name}</span>
                          <span className="material-symbols-rounded text-slate-400 text-xl">chevron_right</span>
                        </Link>
                      ) : (
                        <div className="flex items-center justify-between px-4 py-3.5 rounded-2xl text-base text-slate-400 opacity-60">
                          <span className="font-medium">{link.name}</span>
                          <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded-full font-bold tracking-wide">PRONTO</span>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};