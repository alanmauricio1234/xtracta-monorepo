// apps/web/app/blog/components/CategoryBar.tsx
"use client"; // 👈 CRÍTICO: Framer Motion necesita ejecutarse en el cliente

import Link from 'next/link';
import { motion } from 'framer-motion';

// 👇 LA SOLUCIÓN: Le enseñamos a Framer Motion a animar el componente Link
const MotionLink = motion(Link);

interface CategoryBarProps {
  categories: { id: number | string; name: string }[];
  selectedCategory: string;
  isLoggedIn: boolean;
}

export function CategoryBar({ categories, selectedCategory, isLoggedIn }: CategoryBarProps) {
  const baseCategories: Array<{ id: number | string; name: string }> = [{ id: 0, name: 'Todas' }];
  if (isLoggedIn) baseCategories.push({ id: 'favs', name: 'Likes' });
  const allCategories = [...baseCategories, ...categories];

  return (
    <div className="w-full relative mt-8">
      <div className="flex items-center justify-start gap-2 md:gap-4 overflow-x-auto py-4 no-scrollbar">
        {allCategories.map((cat, index) => {
          const isActive = cat.name === selectedCategory;
          const isFavorites = cat.name === 'Likes';
          
          // Generamos la URL estática para cada categoría
          const href = cat.name === 'Todas' ? '/blog' : `/blog?categoria=${cat.name}`;

          return (
            <MotionLink // 👈 Usamos nuestro nuevo componente aquí
              key={cat.id}
              href={href}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`
                flex items-center gap-1.5 text-sm md:text-base font-semibold whitespace-nowrap px-6 py-2 rounded-full 
                transition-all duration-300 ease-out shrink-0
                ${isActive
                  ? 'bg-primary text-white shadow-md'
                  : 'text-primary border border-primary hover:bg-primary hover:text-white'
                }
              `}
            >
              {/* ÍCONOS DE GOOGLE EXCLUSIVAMENTE */}
              {isFavorites && <span className="material-symbols-rounded text-[18px]">favorite</span>}
              {cat.name}
            </MotionLink>
          );
        })}
      </div>
    </div>
  );
}