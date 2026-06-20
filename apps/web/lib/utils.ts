// apps/web/lib/utils.ts

// 1. Formateador de números (convierte 1500 en 1.5K)
export function formatCompactNumber(number: number): string {
  if (!number) return "0";
  return new Intl.NumberFormat('en-US', {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(number);
}

// 2. Calculadora de tiempo relativo (Hace 2 h, Hace 3 d)
export const getRelativeTime = (dateString: string) => {
  const now = new Date();
  const published = new Date(dateString);
  const diffInMs = now.getTime() - published.getTime();
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInMinutes < 60) return "Hace un momento";
  if (diffInHours < 24) return `Hace ${diffInHours} h`;
  if (diffInDays < 7) return `Hace ${diffInDays} d`;
  
  return published.toLocaleDateString('es-MX', { 
    day: 'numeric', 
    month: 'short', 
    year: 'numeric' 
  });
};