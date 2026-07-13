export type ProductCategory =
  | "Eletrônicos"
  | "Vestuário"
  | "Casa & Decoração"
  | "Beleza & Saúde"
  | "Esporte & Lazer"
  | "Alimentos & Bebidas";

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  active: boolean;
  createdAt: string; // ISO date
}

export type CustomerType = "Pessoa Física" | "Pessoa Jurídica";

export interface Customer {
  id: string;
  name: string;
  type: CustomerType;
  document: string; // CPF/CNPJ
  email: string;
  phone: string;
  city: string;
  state: string;
  createdAt: string;
}

export type SaleStatus = "Paga" | "Pendente" | "Cancelada";
export type PaymentMethod =
  | "PIX"
  | "Cartão de Crédito"
  | "Cartão de Débito"
  | "Boleto"
  | "Dinheiro";
export type SaleChannel = "Loja Física" | "E-commerce" | "Marketplace" | "WhatsApp";

export interface SaleItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

export interface Sale {
  id: string;
  code: string; // e.g. VND-0042
  date: string; // ISO date
  customerId: string;
  customerName: string;
  items: SaleItem[];
  total: number;
  status: SaleStatus;
  paymentMethod: PaymentMethod;
  channel: SaleChannel;
  seller: string;
}
