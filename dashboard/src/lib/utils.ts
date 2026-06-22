import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)     return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

export function formatDate(d: string | Date): string {
  return format(new Date(d), "MMM d, yyyy");
}

export function formatCoins(n: number): string {
  return `¢ ${formatNumber(n)}`;
}

export function worldColor(world: string): string {
  const map: Record<string, string> = {
    classic: "#E50914",
    boy:     "#00BFFF",
    girl:    "#FFD700",
    femboy:  "#FF69B4",
  };
  return map[world] ?? "#E50914";
}
