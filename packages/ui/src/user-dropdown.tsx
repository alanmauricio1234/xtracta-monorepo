"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';

export interface UserDropdownProps {
  user: any;
  userProfile: any;
  isAdmin: boolean;
}

export const UserDropdown = ({ user, userProfile, isAdmin }: UserDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Extraemos la foto de Google o de la DB
  const avatarUrl = userProfile?.avatar_url || user.user_metadata?.avatar_url || user.user_metadata?.picture;
  const userName = userProfile?.name || user.user_metadata?.full_name || user.email?.split('@')[0];
  const userEmail = user.email;

  const toggleMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) setIsOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const menuVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8, y: -10 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.15 } }
  };

  const avatarContent = (
    <div className="relative h-10 w-10 shrink-0 p-0.5 rounded-full shadow-sm bg-gradient-to-tr from-[#01E7FF] via-blue-500 to-[#1819FF]">
      {avatarUrl ? (
        <img src={avatarUrl} alt={userName} className="h-full w-full rounded-full object-cover bg-white" />
      ) : (
        <div className="h-full w-full rounded-full bg-gray-100 flex items-center justify-center">
          <span className="material-symbols-rounded text-gray-400">person</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="relative flex justify-end" ref={dropdownRef}>
      <button onClick={toggleMenu} className={`relative z-10 active:scale-90 transition-all duration-200 ${isOpen ? 'opacity-0' : 'opacity-100'}`}>
        {avatarContent}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden" animate="visible" exit="exit"
            className="absolute right-0 top-0 w-72 bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-slate-100 overflow-hidden z-50 origin-top-right"
          >
            <div className="p-2">
              <div className="flex items-center justify-between p-3 border border-gray-100 rounded-2xl bg-slate-50">
                <div className="flex flex-col min-w-0 pr-2">
                  <span className="text-sm font-bold text-gray-900 truncate">{userName}</span>
                  <span className="text-[12px] text-gray-500 font-medium truncate">{userEmail}</span>
                </div>
                <button onClick={toggleMenu} className="active:scale-90 transition-transform">
                  {avatarContent}
                </button>
              </div>
            </div>

            <div className="px-2 pb-3 space-y-1">
              {isAdmin && (
                <>
                  <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-blue-50 hover:bg-primary hover:text-white text-primary transition-colors text-left group">
                    <span className="material-symbols-rounded">add_circle</span>
                    <span className="text-sm font-semibold">Publicar post</span>
                  </button>
                  <div className="h-px bg-gray-100 my-2 mx-2"></div>
                </>
              )}

              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-50 text-red-500 transition-colors text-left">
                <span className="material-symbols-rounded">logout</span>
                <span className="text-sm font-medium">Cerrar Sesión</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};