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
function parseDate(input: Date | string): Date {
  if (input instanceof Date) return input;

  let s = input.trim();

  // "2026-07-20 13:31:36.944" -> ISO 8601
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(s)) {
    s = s.replace(" ", "T");
    s = s.replace(/(\.\d{3})\d+/, "$1"); // keep max 3 fractional digits
    if (!/(Z|[+-]\d{2}:?\d{2})$/.test(s)) s += "Z"; // no timezone -> assume UTC
  }

  return new Date(s);
}

export function dateFormat(date: Date | string | null | undefined): string {
  if (!date) return "À définir";

  const parsedDate = parseDate(date);
  if (isNaN(parsedDate.getTime())) return "À définir";

  return parsedDate.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Paris",
  });
}
export const formatGender = (gender: string | null | undefined) => {
  if (!gender) return "Non renseigné";
  switch (gender) {
    case "MALE": return "Homme";
    case "FEMALE": return "Femme";
    default: return gender;
  }
};

export const formatRole = (role: string | null | undefined) => {
  if (!role) return "Non renseigné";
  switch (role) {
    case "USER": return "Utilisateur";
    case "ADMIN": return "Administrateur";
    default: return role;
  }
};

export const formatStatus = (status: string | null | undefined) => {
  switch (status) {
    case "ACTIVE": return "Actif";
    case "iNACTIVE": return "Inactif";
    default: return status;
  }
};