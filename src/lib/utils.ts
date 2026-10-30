import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getAssetUrl(path: string | null | undefined, fallback: string = '/images/login-hero.jpg'): string {
  if (!path) return fallback;

  // Si le chemin est déjà une URL complète ou un blob/data URL, on le retourne tel quel
  if (path.startsWith('http') || path.startsWith('blob:') || path.startsWith('data:')) return path;

  const baseUrl = process.env.NEXT_PUBLIC_ASSET_URL || '';
  return `${baseUrl}${path}`.replace(/\/+/g, '/').replace(':/', '://');
}

export function formatEventType(eventType: string): string {
  const mapping: Record<string, string> = {
    'TRAIL': 'Trail',
    'COURSE_ROUTE': 'Course route',
    'ENTRAINEMENT': 'Entraînement',
    'VIE_DU_CLUB': 'Vie du club',
    'SORTIE': 'Sortie',
    'AUTRE': 'Autre'
  };

  return mapping[eventType];
}

export function dateFormat(date: Date | string | null | undefined): string {
  if (!date) return "À définir";

  const parsedDate = new Date(date);

  if (isNaN(parsedDate.getTime())) return "À définir";

  return parsedDate.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Paris"
  });
}