import type { Config } from "tailwindcss";
// Importamos tu diseño corporativo centralizado
import sharedConfig from "@repo/tailwind-config";

const config: Pick<Config, "content" | "presets"> = {
  // Le decimos dónde están los archivos que usan las clases
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  // Inyectamos todos los colores desde tu paquete central
  presets: [sharedConfig],
};

export default config;