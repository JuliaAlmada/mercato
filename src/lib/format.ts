import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";

/** Format a number as Brazilian Real. */
export function currency(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

/** Compact currency for chart axes and tight KPI tiles (e.g. R$ 12,4 mil). */
export function currencyCompact(value: number): string {
  if (Math.abs(value) >= 1_000_000) {
    return `R$ ${(value / 1_000_000).toLocaleString("pt-BR", {
      maximumFractionDigits: 1,
    })} mi`;
  }
  if (Math.abs(value) >= 1_000) {
    return `R$ ${(value / 1_000).toLocaleString("pt-BR", {
      maximumFractionDigits: 1,
    })} mil`;
  }
  return `R$ ${value.toLocaleString("pt-BR")}`;
}

/** Plain number with pt-BR grouping. */
export function number(value: number): string {
  return value.toLocaleString("pt-BR");
}

export function percent(value: number, digits = 1): string {
  return `${value.toLocaleString("pt-BR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}%`;
}

/** "12 de jul. de 2026" */
export function dateLong(iso: string): string {
  return format(parseISO(iso), "dd 'de' MMM. 'de' yyyy", { locale: ptBR });
}

/** "12/07/2026" */
export function dateShort(iso: string): string {
  return format(parseISO(iso), "dd/MM/yyyy", { locale: ptBR });
}

/** "jul/26" */
export function monthLabel(iso: string): string {
  return format(parseISO(iso), "MMM/yy", { locale: ptBR });
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
