import { createBrowserClient, createServerClient, type CookieOptions } from '@supabase/ssr';

// TIPOS: Aquí definiremos la estructura de tu DB más adelante
export type Database = any; // Lo cambiaremos cuando generemos los tipos de Supabase

// 1. CLIENTE PARA EL NAVEGADOR (Para tus botones de Like, Login, etc.)
export const createClientBrowser = () => {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
};

// 2. CLIENTE PARA EL SERVIDOR (Para el SEO y cargar el Blog rápido)
// Nota: Next.js nos pasará las cookies mágicamente aquí
export const createClientServer = (
  cookies: {
    get: (name: string) => string | undefined;
    set: (name: string, value: string, options: CookieOptions) => void;
    remove: (name: string, options: CookieOptions) => void;
  }
) => {
  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookies.get(name);
        },
        set(name: string, value: string, options: CookieOptions) {
          cookies.set(name, value, options);
        },
        remove(name: string, options: CookieOptions) {
          cookies.remove(name, options);
        },
      },
    }
  );
};