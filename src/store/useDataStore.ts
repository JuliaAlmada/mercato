import { create } from "zustand";
import {
  customers as seedCustomers,
  products as seedProducts,
  sales as seedSales,
} from "@/lib/data";
import type {
  Customer,
  Product,
  Sale,
  SaleItem,
  SaleStatus,
} from "@/lib/types";

export interface NewSaleInput {
  customerId: string;
  items: SaleItem[];
  paymentMethod: Sale["paymentMethod"];
  channel: Sale["channel"];
  seller: string;
  status: SaleStatus;
}

export type ProductInput = Omit<Product, "id" | "createdAt">;

interface DataState {
  products: Product[];
  customers: Customer[];
  sales: Sale[];

  // Sales
  addSale: (input: NewSaleInput) => void;
  setSaleStatus: (id: string, status: SaleStatus) => void;

  // Products
  addProduct: (input: ProductInput) => void;
  updateProduct: (id: string, input: ProductInput) => void;
  deleteProduct: (id: string) => void;
  restock: (id: string, amount: number) => void;

  // Customers
  addCustomer: (input: Omit<Customer, "id" | "createdAt">) => void;
}

function nextCode(sales: Sale[]): string {
  const max = sales.reduce((m, s) => {
    const n = Number(s.code.replace(/\D/g, ""));
    return Number.isFinite(n) && n > m ? n : m;
  }, 0);
  return `VND-${String(max + 1).padStart(4, "0")}`;
}

function uid(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

export const useDataStore = create<DataState>((set) => ({
  products: seedProducts,
  customers: seedCustomers,
  sales: seedSales,

  addSale: (input) =>
    set((state) => {
      const customer = state.customers.find((c) => c.id === input.customerId);
      const total = input.items.reduce(
        (s, it) => s + it.quantity * it.unitPrice,
        0,
      );
      const sale: Sale = {
        id: uid("sale"),
        code: nextCode(state.sales),
        date: new Date().toISOString(),
        customerId: input.customerId,
        customerName: customer?.name ?? "Cliente avulso",
        items: input.items,
        total: Math.round(total * 100) / 100,
        status: input.status,
        paymentMethod: input.paymentMethod,
        channel: input.channel,
        seller: input.seller,
      };
      // Decrement stock for paid/pending sales.
      const products =
        input.status === "Cancelada"
          ? state.products
          : state.products.map((p) => {
              const item = input.items.find((it) => it.productId === p.id);
              return item
                ? { ...p, stock: Math.max(0, p.stock - item.quantity) }
                : p;
            });
      return { sales: [sale, ...state.sales], products };
    }),

  setSaleStatus: (id, status) =>
    set((state) => ({
      sales: state.sales.map((s) => (s.id === id ? { ...s, status } : s)),
    })),

  addProduct: (input) =>
    set((state) => ({
      products: [
        {
          ...input,
          id: uid("prod"),
          createdAt: new Date().toISOString(),
        },
        ...state.products,
      ],
    })),

  updateProduct: (id, input) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, ...input } : p,
      ),
    })),

  deleteProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    })),

  restock: (id, amount) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, stock: p.stock + amount } : p,
      ),
    })),

  addCustomer: (input) =>
    set((state) => ({
      customers: [
        { ...input, id: uid("cust"), createdAt: new Date().toISOString() },
        ...state.customers,
      ],
    })),
}));
