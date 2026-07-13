import { format, parseISO, subMonths } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { Product, Sale } from "./types";

/** A sale counts as revenue only when it is not cancelled. */
export function isRevenue(sale: Sale): boolean {
  return sale.status !== "Cancelada";
}

export interface Kpis {
  revenue: number;
  revenuePrev: number;
  revenueDelta: number; // %
  orders: number;
  ordersPrev: number;
  ordersDelta: number;
  avgTicket: number;
  avgTicketPrev: number;
  avgTicketDelta: number;
  pendingValue: number;
  pendingCount: number;
}

function delta(current: number, prev: number): number {
  if (prev === 0) return current === 0 ? 0 : 100;
  return ((current - prev) / prev) * 100;
}

/** KPIs for the current calendar month vs the previous one. */
export function computeKpis(sales: Sale[], ref = new Date()): Kpis {
  const thisMonth = format(ref, "yyyy-MM");
  const prevMonth = format(subMonths(ref, 1), "yyyy-MM");

  let revenue = 0,
    revenuePrev = 0,
    orders = 0,
    ordersPrev = 0,
    pendingValue = 0,
    pendingCount = 0;

  for (const s of sales) {
    const key = s.date.slice(0, 7);
    if (s.status === "Pendente") {
      pendingValue += s.total;
      pendingCount += 1;
    }
    if (!isRevenue(s)) continue;
    if (key === thisMonth) {
      revenue += s.total;
      orders += 1;
    } else if (key === prevMonth) {
      revenuePrev += s.total;
      ordersPrev += 1;
    }
  }

  const avgTicket = orders ? revenue / orders : 0;
  const avgTicketPrev = ordersPrev ? revenuePrev / ordersPrev : 0;

  return {
    revenue,
    revenuePrev,
    revenueDelta: delta(revenue, revenuePrev),
    orders,
    ordersPrev,
    ordersDelta: delta(orders, ordersPrev),
    avgTicket,
    avgTicketPrev,
    avgTicketDelta: delta(avgTicket, avgTicketPrev),
    pendingValue,
    pendingCount,
  };
}

export interface MonthlyPoint {
  month: string; // "jul/26"
  key: string; // "2026-07"
  receita: number;
  pedidos: number;
}

/** Revenue + order count for the last `months` months (oldest → newest). */
export function monthlySeries(sales: Sale[], months = 8, ref = new Date()): MonthlyPoint[] {
  const buckets = new Map<string, MonthlyPoint>();
  for (let i = months - 1; i >= 0; i--) {
    const d = subMonths(ref, i);
    const key = format(d, "yyyy-MM");
    buckets.set(key, {
      key,
      month: format(d, "MMM/yy", { locale: ptBR }),
      receita: 0,
      pedidos: 0,
    });
  }
  for (const s of sales) {
    if (!isRevenue(s)) continue;
    const key = s.date.slice(0, 7);
    const bucket = buckets.get(key);
    if (bucket) {
      bucket.receita += s.total;
      bucket.pedidos += 1;
    }
  }
  return [...buckets.values()];
}

export interface CategorySlice {
  name: string;
  value: number;
}

/** Revenue by product category (needs product lookup for category). */
export function revenueByCategory(
  sales: Sale[],
  products: Product[],
): CategorySlice[] {
  const catOf = new Map(products.map((p) => [p.id, p.category]));
  const totals = new Map<string, number>();
  for (const s of sales) {
    if (!isRevenue(s)) continue;
    for (const it of s.items) {
      const cat = catOf.get(it.productId) ?? "Outros";
      totals.set(cat, (totals.get(cat) ?? 0) + it.quantity * it.unitPrice);
    }
  }
  return [...totals.entries()]
    .map(([name, value]) => ({ name, value: Math.round(value) }))
    .sort((a, b) => b.value - a.value);
}

export function revenueByChannel(sales: Sale[]): CategorySlice[] {
  const totals = new Map<string, number>();
  for (const s of sales) {
    if (!isRevenue(s)) continue;
    totals.set(s.channel, (totals.get(s.channel) ?? 0) + s.total);
  }
  return [...totals.entries()]
    .map(([name, value]) => ({ name, value: Math.round(value) }))
    .sort((a, b) => b.value - a.value);
}

export function paymentBreakdown(sales: Sale[]): CategorySlice[] {
  const totals = new Map<string, number>();
  for (const s of sales) {
    if (!isRevenue(s)) continue;
    totals.set(s.paymentMethod, (totals.get(s.paymentMethod) ?? 0) + s.total);
  }
  return [...totals.entries()]
    .map(([name, value]) => ({ name, value: Math.round(value) }))
    .sort((a, b) => b.value - a.value);
}

export interface TopProduct {
  productId: string;
  name: string;
  units: number;
  revenue: number;
}

export function topProducts(sales: Sale[], limit = 5): TopProduct[] {
  const map = new Map<string, TopProduct>();
  for (const s of sales) {
    if (!isRevenue(s)) continue;
    for (const it of s.items) {
      const cur =
        map.get(it.productId) ??
        { productId: it.productId, name: it.name, units: 0, revenue: 0 };
      cur.units += it.quantity;
      cur.revenue += it.quantity * it.unitPrice;
      map.set(it.productId, cur);
    }
  }
  return [...map.values()]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit);
}

export interface SellerPerf {
  seller: string;
  revenue: number;
  orders: number;
}

export function sellerRanking(sales: Sale[]): SellerPerf[] {
  const map = new Map<string, SellerPerf>();
  for (const s of sales) {
    if (!isRevenue(s)) continue;
    const cur = map.get(s.seller) ?? { seller: s.seller, revenue: 0, orders: 0 };
    cur.revenue += s.total;
    cur.orders += 1;
    map.set(s.seller, cur);
  }
  return [...map.values()].sort((a, b) => b.revenue - a.revenue);
}

export function lowStock(products: Product[]): Product[] {
  return products
    .filter((p) => p.active && p.stock <= p.minStock)
    .sort((a, b) => a.stock - b.stock);
}

/** Total lifetime value spent by each customer. */
export function customerSpend(sales: Sale[]): Map<string, { total: number; orders: number }> {
  const map = new Map<string, { total: number; orders: number }>();
  for (const s of sales) {
    if (!isRevenue(s)) continue;
    const cur = map.get(s.customerId) ?? { total: 0, orders: 0 };
    cur.total += s.total;
    cur.orders += 1;
    map.set(s.customerId, cur);
  }
  return map;
}

export function daysBetween(iso: string, ref = new Date()): number {
  return Math.floor((+ref - +parseISO(iso)) / 86_400_000);
}
