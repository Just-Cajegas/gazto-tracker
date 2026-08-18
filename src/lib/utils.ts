import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function formatCurrency(amount: number): string {
  return amount.toLocaleString("en-PH");
}

export function getProgressColor(pct: number): string {
  if (pct < 50) return "bg-green-500";
  if (pct < 80) return "bg-amber-500";
  return "bg-red-500";
}

export function getProgressTextColor(pct: number): string {
  if (pct < 50) return "text-green-700";
  if (pct < 80) return "text-amber-700";
  return "text-red-700";
}
