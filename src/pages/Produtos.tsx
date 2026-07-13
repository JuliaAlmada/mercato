import { useMemo, useState } from "react";
import { Plus, Search, Package, Pencil, PackagePlus, Trash2 } from "lucide-react";
import { useDataStore } from "@/store/useDataStore";
import { CATEGORIES } from "@/lib/data";
import { currency, number, percent } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Field";
import { ProductModal } from "@/components/products/ProductModal";
import type { Product } from "@/lib/types";

function stockBadge(p: Product) {
  if (p.stock === 0) return <Badge tone="danger">Esgotado</Badge>;
  if (p.stock <= p.minStock) return <Badge tone="warning">Baixo</Badge>;
  return <Badge tone="success">Em estoque</Badge>;
}

export function Produtos() {
  const { products, deleteProduct, restock } = useDataStore();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      const matchesCat = category === "Todas" || p.category === category;
      return matchesQuery && matchesCat;
    });
  }, [products, query, category]);

  const inventoryValue = products.reduce((s, p) => s + p.stock * p.cost, 0);

  function openNew() {
    setEditing(null);
    setOpen(true);
  }
  function openEdit(p: Product) {
    setEditing(p);
    setOpen(true);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nome ou SKU…"
            className="h-10 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-sm text-text placeholder:text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
          />
        </div>
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="sm:w-52"
        >
          <option>Todas</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </Select>
        <Button onClick={openNew}>
          <Plus className="h-4 w-4" /> Novo produto
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
        <span className="text-muted">
          <strong className="text-text">{number(products.length)}</strong> produtos
        </span>
        <span className="text-muted">
          Valor em estoque (custo):{" "}
          <strong className="text-text">{currency(inventoryValue)}</strong>
        </span>
      </div>

      <Card className="overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            icon={Package}
            title="Nenhum produto encontrado"
            description="Ajuste a busca ou cadastre um novo produto."
            action={
              <Button onClick={openNew}>
                <Plus className="h-4 w-4" /> Novo produto
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-subtle">
                  <th className="px-5 py-3 font-medium">Produto</th>
                  <th className="px-5 py-3 font-medium">Categoria</th>
                  <th className="px-5 py-3 text-right font-medium">Preço</th>
                  <th className="px-5 py-3 text-right font-medium">Margem</th>
                  <th className="px-5 py-3 text-right font-medium">Estoque</th>
                  <th className="px-5 py-3 font-medium">Situação</th>
                  <th className="px-5 py-3 text-right font-medium">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((p) => {
                  const margin =
                    p.price > 0 ? ((p.price - p.cost) / p.price) * 100 : 0;
                  return (
                    <tr
                      key={p.id}
                      className="transition-colors hover:bg-surface-hover"
                    >
                      <td className="px-5 py-3">
                        <p className="font-medium text-text">{p.name}</p>
                        <p className="text-xs text-muted">{p.sku}</p>
                      </td>
                      <td className="px-5 py-3 text-muted">{p.category}</td>
                      <td className="px-5 py-3 text-right font-medium text-text">
                        {currency(p.price)}
                      </td>
                      <td className="px-5 py-3 text-right text-muted">
                        {percent(margin)}
                      </td>
                      <td className="px-5 py-3 text-right font-medium text-text">
                        {number(p.stock)}
                      </td>
                      <td className="px-5 py-3">{stockBadge(p)}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => restock(p.id, 20)}
                            title="Repor +20"
                            className="rounded-md p-1.5 text-muted hover:bg-primary-soft hover:text-primary"
                          >
                            <PackagePlus className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => openEdit(p)}
                            title="Editar"
                            className="rounded-md p-1.5 text-muted hover:bg-surface-2 hover:text-text"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => deleteProduct(p.id)}
                            title="Excluir"
                            className="rounded-md p-1.5 text-muted hover:bg-danger-soft hover:text-danger"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <ProductModal
        open={open}
        onClose={() => setOpen(false)}
        editing={editing}
      />
    </div>
  );
}
