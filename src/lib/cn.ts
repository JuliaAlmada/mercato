export type ClassValue = string | number | false | null | undefined;

/** Tiny classnames joiner (no external dep). */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
