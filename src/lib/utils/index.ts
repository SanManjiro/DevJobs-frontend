// General utility functions

/**
 * Merge class names (minimal cn without clsx dependency)
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Format a salary range for display
 */
export function formatSalary(min?: number, max?: number, currency = "€"): string {
  if (!min && !max) return "Non communiqué";
  if (min && max) return `${(min / 1000).toFixed(0)}k – ${(max / 1000).toFixed(0)}k ${currency}`;
  if (min) return `À partir de ${(min / 1000).toFixed(0)}k ${currency}`;
  return `Jusqu'à ${(max! / 1000).toFixed(0)}k ${currency}`;
}

/**
 * Format a date as relative string
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Aujourd'hui";
  if (diffDays === 1) return "Hier";
  if (diffDays < 7) return `Il y a ${diffDays} jours`;
  if (diffDays < 30) return `Il y a ${Math.floor(diffDays / 7)} semaine(s)`;
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
}

/**
 * Map backend enum values to readable French labels
 */
export const JOB_TYPE_LABELS: Record<string, string> = {
  full_time: "CDI",
  part_time: "Temps partiel",
  freelance: "Freelance",
  stage: "Stage",
};

export const REMOTE_LABELS: Record<string, string> = {
  remote:  "Remote",
  hybrid:  "Hybride",
  on_site: "Sur site",
};

export const EXPERIENCE_LABELS: Record<string, string> = {
  junior:       "Junior",
  intermediaire: "Intermédiaire",
  senior:       "Senior",
};

export const APPLICATION_STATUS_LABELS: Record<string, string> = {
  pending:  "En attente",
  viewed:   "Vue",
  accepted: "Acceptée",
  rejected: "Refusée",
};
