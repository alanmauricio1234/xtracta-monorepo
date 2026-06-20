// apps/web/app/blog/[id]/components/AnimatedImage.tsx
"use client"; // 👈 MAGIA: Le decimos a Next.js que esto solo corre en el navegador

import { motion } from "framer-motion";

interface AnimatedImageProps {
  src: string;
  alt: string;
}

export function AnimatedImage({ src, alt }: AnimatedImageProps) {
  return (
    <motion.img 
      src={src} 
      alt={alt} 
      className="w-full aspect-video object-cover rounded-[40px] shadow-2xl border border-slate-100" 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ delay: 0.2 }}
    />
  );
}