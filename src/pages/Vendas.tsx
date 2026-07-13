import { useMemo, useState } from "react";
import { Plus, Search, ShoppingCart, Check, X } from "lucide-react";
import { useDataStore } from "@/store/useDataStore";
import { currency, dateShort } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Select } from "@/components/ui/Field";
import { NewSaleModal } from "@/components/sales/NewSaleModal";
import type { SaleStatus } from "@/lib/types";

const STATUSES: (SaleStatus | "Todas")[] = [
  "Todas",
  "Paga",
  "Pendente",
  "Cancelada",
];

export function Vendas() {
  const { sales, setSaleStatus } = useDataStore();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("Todas");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sales.filter((s) => {
      const matchesQuery =
        !q ||
        s.customerName.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.seller.toLowerCase().includes(q);
      const matchesStatus = status === "Todas" || s.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [sales, query, status]);

  const totalFiltered = filtered
    .filter((s) => s.status !== "Cancelada")
    .reduce((sum, s) => sum + s.total, 0);

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por cliente, código ou vendedor…"
            className="h-10 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-sm text-text placeholder:text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
          />
        </div>
        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value as (typeof STATUSES)[number])}
          className="sm:w-44"
        >
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </Select>
        <Button onClick={() => setOpen(true)}>
          <Plus className="h-4 w-4" /> Nova venda
        </Button>
      </div>

      {/* Summary */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
        <span className="text-muted">
          <strong className="text-text">{filtered.length}</strong> vendas
        </span>
        <span className="text-muted">
          Total (exceto canceladas):{" "}
          <strong className="text-text">{currency(totalFiltered)}</strong>
        </span>
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            icon={ShoppingCart}
            title="Nenhuma venda encontrada"
            description="Ajuste os filtros ou registre uma nova venda."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-subtle">
                  <th className="px-5 py-3 font-medium">Código</th>
                  <th className="px-5 py-3 font-medium">Cliente</th>
                  <th className="px-5 py-3 font-medium">Data</th>
                  <th className="px-5 py-3 font-medium">Canal</th>
                  <th className="px-5 py-3 font-medium">Pagamento</th>
                  <th className="px-5 py-3 text-right font-medium">Total</th>
                  <th className="px-5 py-3 font-medium">Situação</th>
                  <th className="px-5 py-3 text-right font-medium">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.slice(0, 60).map((s) => (
                  <tr
                    key={s.id}
                    className="transition-colors hover:bg-surface-hover"
                  >
                    <td className="px-5 py-3 font-medium text-text">{s.code}</td>
                    <td className="px-5 py-3">
                      <p className="font-medium text-text">{s.customerName}</p>
                      <p className="text-xs text-muted">{s.seller}</p>
                    </td>
                    <td className="px-5 py-3 text-muted">{dateShort(s.date)}</td>
                    <td className="px-5 py-3 text-muted">{s.channel}</td>
                    <td className="px-5 py-3 text-muted">{s.paymentMethod}</td>
                    <td className="px-5 py-3 text-right font-medium text-text">
                      {currency(s.total)}
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge status={s.status} />
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-1">
                        {s.status !== "Paga" && (
                          <button
                            onClick={() => setSaleStatus(s.id, "Paga")}
                            title="Marcar como paga"
                            className="rounded-md p-1.5 text-muted hover:bg-success-soft hover:text-success"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                        )}
                        {s.status !== "Cancelada" && (
                          <button
                            onClick={() => setSaleStatus(s.id, "Cancelada")}
                            title="Cancelar venda"
                            className="rounded-md p-1.5 text-muted hover:bg-danger-soft hover:text-danger"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length > 60 && (
              <p className="border-t border-border px-5 py-3 text-center text-xs text-muted">
                Mostrando 60 de {filtered.length} vendas
              </p>
            )}
          </div>
        )}
      </Card>

      <NewSaleModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
