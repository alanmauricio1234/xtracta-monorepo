"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './button';

interface NavLink {
  name: string;
  path: string;
  status: 'active' | 'soon';
}

interface MobileMenuProps {
  links: NavLink[];
}

export const MobileMenu = ({ links }: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Cerrar al cambiar de ruta
  useEffect(() => setIsOpen(false), [pathname]);

  // Bloquear scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-slate-800 hover:bg-slate-100 rounded-full transition-all flex items-center justify-center"
      >
        <span className="material-symbols-rounded text-2xl">
          {isOpen ? 'close' : 'menu'}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="fixed top-16 left-0 right-0 bg-white shadow-xl z-40 border-b border-slate-100"
            >
              <div className="px-4 py-6 space-y-2">
                {links.map((link) => (
                  <div key={link.name}>
                    {link.status === 'active' ? (
                      <Link
                        href={link.path}
                        className="flex items-center justify-between p-4 rounded-xl text-lg font-medium text-slate-800 hover:bg-slate-50 transition-colors"
                      >
                        {link.name}
                        <span className="material-symbols-rounded text-slate-400">chevron_right</span>
                      </Link>
                    ) : (
                      <div className="flex items-center justify-between p-4 rounded-xl text-lg font-medium text-slate-400">
                        {link.name}
                        <span className="text-xs bg-slate-100 px-2 py-1 rounded-full">Pronto</span>
                      </div>
                    )}
                  </div>
                ))}
                
                <div className="pt-6 mt-4 border-t border-slate-100">
                  <Button variant="cta" className="w-full h-12 text-sm">
                    Regístrate con Google
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};