import type {
  Customer,
  PaymentMethod,
  Product,
  ProductCategory,
  Sale,
  SaleChannel,
  SaleStatus,
} from "./types";

export const CATEGORIES: ProductCategory[] = [
  "Eletrônicos",
  "Vestuário",
  "Casa & Decoração",
  "Beleza & Saúde",
  "Esporte & Lazer",
  "Alimentos & Bebidas",
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  "PIX",
  "Cartão de Crédito",
  "Cartão de Débito",
  "Boleto",
  "Dinheiro",
];

export const CHANNELS: SaleChannel[] = [
  "Loja Física",
  "E-commerce",
  "Marketplace",
  "WhatsApp",
];

export const SELLERS = [
  "Ana Beatriz",
  "Carlos Henrique",
  "Fernanda Lima",
  "Rodrigo Alves",
  "Juliana Castro",
];

/* ------------------------------------------------------------------ *
 * Deterministic PRNG so every reload shows the same demo data.
 * ------------------------------------------------------------------ */
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(20260713);

function pick<T>(arr: T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}
function pad(n: number, len = 4) {
  return String(n).padStart(len, "0");
}

/* ------------------------------------------------------------------ *
 * Products
 * ------------------------------------------------------------------ */
const productSeed: Array<[string, ProductCategory, number, number, number]> = [
  // name, category, price, cost, stock
  ["Fone Bluetooth Pulse X", "Eletrônicos", 289.9, 142.0, 68, ],
  ["Smartwatch Vitta 2", "Eletrônicos", 649.0, 340.0, 24],
  ["Carregador Turbo 65W", "Eletrônicos", 129.9, 48.0, 5],
  ["Caixa de Som Portátil Boom", "Eletrônicos", 349.0, 180.0, 31],
  ["Webcam Full HD Nitro", "Eletrônicos", 219.9, 110.0, 42],
  ["Camiseta Básica Algodão Pima", "Vestuário", 79.9, 28.0, 210],
  ["Calça Jeans Slim Denim Co.", "Vestuário", 189.9, 76.0, 88],
  ["Jaqueta Corta-Vento Trilha", "Vestuário", 259.9, 118.0, 3],
  ["Tênis Urbano Street Flex", "Vestuário", 329.9, 155.0, 54],
  ["Meia Esportiva (kit 3)", "Vestuário", 49.9, 16.0, 320],
  ["Luminária de Mesa Articulada", "Casa & Decoração", 159.9, 70.0, 47],
  ["Jogo de Panelas Antiaderente", "Casa & Decoração", 399.0, 205.0, 19],
  ["Kit Organizadores Modulares", "Casa & Decoração", 119.9, 44.0, 76],
  ["Difusor de Aromas Zen", "Casa & Decoração", 89.9, 33.0, 8],
  ["Manta Xadrez Aconchego", "Casa & Decoração", 139.9, 58.0, 63],
  ["Sérum Facial Vitamina C", "Beleza & Saúde", 119.9, 41.0, 95],
  ["Kit Skincare Rotina Diária", "Beleza & Saúde", 229.9, 98.0, 37],
  ["Perfume Amber Noir 100ml", "Beleza & Saúde", 349.9, 160.0, 22],
  ["Escova Secadora 3 em 1", "Beleza & Saúde", 279.0, 130.0, 4],
  ["Whey Protein Baunilha 900g", "Esporte & Lazer", 189.9, 92.0, 58],
  ["Kit Faixas de Resistência", "Esporte & Lazer", 99.9, 34.0, 110],
  ["Garrafa Térmica Inox 1L", "Esporte & Lazer", 89.9, 32.0, 84],
  ["Tapete de Yoga Antiderrapante", "Esporte & Lazer", 129.9, 49.0, 41],
  ["Café Especial Torra Média 500g", "Alimentos & Bebidas", 54.9, 22.0, 140],
  ["Azeite Extra Virgem 500ml", "Alimentos & Bebidas", 69.9, 34.0, 66],
  ["Chocolate 70% Cacau (kit 4)", "Alimentos & Bebidas", 79.9, 31.0, 90],
];

export const products: Product[] = productSeed.map((p, i) => {
  const [name, category, price, cost, stock] = p;
  return {
    id: `prod-${pad(i + 1, 3)}`,
    sku: `${category.slice(0, 3).toUpperCase()}-${pad(1000 + i * 7)}`,
    name,
    category,
    price,
    cost,
    stock,
    minStock: 10,
    active: true,
    createdAt: new Date(2025, 8 + (i % 4), 3 + (i % 20)).toISOString(),
  };
});

/* ------------------------------------------------------------------ *
 * Customers
 * ------------------------------------------------------------------ */
const customerSeed: Array<[string, "Pessoa Física" | "Pessoa Jurídica", string, string]> = [
  ["Mariana Oliveira", "Pessoa Física", "São Paulo", "SP"],
  ["Bruno Carvalho", "Pessoa Física", "Campinas", "SP"],
  ["Padaria Pão Dourado ME", "Pessoa Jurídica", "Rio de Janeiro", "RJ"],
  ["Camila Ribeiro", "Pessoa Física", "Belo Horizonte", "MG"],
  ["Studio Bem-Estar Ltda", "Pessoa Jurídica", "Curitiba", "PR"],
  ["Diego Fernandes", "Pessoa Física", "Porto Alegre", "RS"],
  ["Larissa Souza", "Pessoa Física", "Salvador", "BA"],
  ["Mercado Vila Nova Ltda", "Pessoa Jurídica", "Fortaleza", "CE"],
  ["Rafael Monteiro", "Pessoa Física", "Recife", "PE"],
  ["Beatriz Almeida", "Pessoa Física", "Florianópolis", "SC"],
  ["TechParts Distribuidora", "Pessoa Jurídica", "São Paulo", "SP"],
  ["Gustavo Pereira", "Pessoa Física", "Goiânia", "GO"],
  ["Patrícia Nunes", "Pessoa Física", "Manaus", "AM"],
  ["Café & Cia Comércio", "Pessoa Jurídica", "Vitória", "ES"],
  ["Thiago Barbosa", "Pessoa Física", "Natal", "RN"],
  ["Amanda Rocha", "Pessoa Física", "João Pessoa", "PB"],
  ["Boutique Encanto Ltda", "Pessoa Jurídica", "Brasília", "DF"],
  ["Leonardo Dias", "Pessoa Física", "Belém", "PA"],
];

function fakeDoc(type: "Pessoa Física" | "Pessoa Jurídica"): string {
  const d = (n: number) => Math.floor(rand() * n);
  if (type === "Pessoa Física") {
    return `${d(999)}.${d(999)}.${d(999)}-${String(d(99)).padStart(2, "0")}`;
  }
  return `${d(99)}.${d(999)}.${d(999)}/0001-${String(d(99)).padStart(2, "0")}`;
}

export const customers: Customer[] = customerSeed.map((c, i) => {
  const [name, type, city, state] = c;
  const slug = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z]+/g, ".")
    .replace(/^\.|\.$/g, "")
    .slice(0, 20);
  return {
    id: `cust-${pad(i + 1, 3)}`,
    name,
    type,
    document: fakeDoc(type),
    email: `${slug}@email.com`,
    phone: `(${11 + (i % 80)}) 9${pad(1000 + i * 137, 4)}-${pad(2000 + i * 51, 4)}`,
    city,
    state,
    createdAt: new Date(2025, 5 + (i % 6), 2 + (i % 24)).toISOString(),
  };
});

/* ------------------------------------------------------------------ *
 * Sales — generated across the last 8 months
 * ------------------------------------------------------------------ */
function generateSales(count: number): Sale[] {
  const sales: Sale[] = [];
  const now = new Date(2026, 6, 13); // 2026-07-13
  const statusRoll = (): SaleStatus => {
    const r = rand();
    if (r < 0.78) return "Paga";
    if (r < 0.93) return "Pendente";
    return "Cancelada";
  };

  for (let i = 0; i < count; i++) {
    // Weighted towards recent months for a healthy upward trend.
    const monthsBack = Math.floor(Math.pow(rand(), 1.6) * 8);
    const d = new Date(now);
    d.setMonth(d.getMonth() - monthsBack);
    d.setDate(1 + Math.floor(rand() * 27));

    const customer = pick(customers);
    const itemCount = 1 + Math.floor(rand() * 3);
    const chosen = new Set<string>();
    const items = [];
    for (let j = 0; j < itemCount; j++) {
      const product = pick(products);
      if (chosen.has(product.id)) continue;
      chosen.add(product.id);
      const quantity = 1 + Math.floor(rand() * 4);
      items.push({
        productId: product.id,
        name: product.name,
        quantity,
        unitPrice: product.price,
      });
    }
    const total = items.reduce((s, it) => s + it.quantity * it.unitPrice, 0);

    sales.push({
      id: `sale-${pad(i + 1, 4)}`,
      code: `VND-${pad(i + 1)}`,
      date: d.toISOString(),
      customerId: customer.id,
      customerName: customer.name,
      items,
      total: Math.round(total * 100) / 100,
      status: statusRoll(),
      paymentMethod: pick(PAYMENT_METHODS),
      channel: pick(CHANNELS),
      seller: pick(SELLERS),
    });
  }

  // Most-recent first.
  return sales.sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export const sales: Sale[] = generateSales(220);
