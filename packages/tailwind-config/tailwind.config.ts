import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Omit<Config, "content"> = {
  theme: {
    extend: {
      colors: {
        primary: "#173DED",
        secondary: "#3793EF",
        'bg-default': "#EBEFF2",
        
        // Colores extraídos de tu componente Button:
        'azul-default': '#0017E4', // Asumo que es el mismo primary, cámbialo si es distinto
        'azul-hover': '#0013BA',   // Un azul un poco más oscuro
        'azul-light': '#E5E8FF',   // Un azul muy clarito para el fondo del outline
        'text-main': '#1F2937',    // Gris oscuro/casi negro
        'text-muted': '#6B7280',   // Gris medio
      },
      // También inyectamos font-inter para tu variante CTA
      fontFamily: {
        inter: ['var(--font-inter)', 'sans-serif'],
      }
    },
  },
  plugins: [
    typography, // 👈 AQUÍ ACTIVAMOS LA MAGIA DEL PROSE
  ],
};
export default config;