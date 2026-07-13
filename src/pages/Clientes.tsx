import { useMemo, useState } from "react";
import { Plus, Search, Users, Building2, User } from "lucide-react";
import { useDataStore } from "@/store/useDataStore";
import { customerSpend } from "@/lib/analytics";
import { currency, dateShort, initials, number } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { CustomerModal } from "@/components/customers/CustomerModal";

export function Clientes() {
  const { customers, sales } = useDataStore();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const spend = useMemo(() => customerSpend(sales), [sales]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers
      .map((c) => ({
        ...c,
        spend: spend.get(c.id)?.total ?? 0,
        orders: spend.get(c.id)?.orders ?? 0,
      }))
      .filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q),
      )
      .sort((a, b) => b.spend - a.spend);
  }, [customers, spend, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nome, e-mail ou cidade…"
            className="h-10 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-sm text-text placeholder:text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
          />
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="h-4 w-4" /> Novo cliente
        </Button>
      </div>

      <span className="block text-sm text-muted">
        <strong className="text-text">{number(customers.length)}</strong> clientes
        cadastrados
      </span>

      {rows.length === 0 ? (
        <Card>
          <EmptyState
            icon={Users}
            title="Nenhum cliente encontrado"
            description="Ajuste a busca ou cadastre um novo cliente."
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((c) => (
            <Card key={c.id} className="p-5">
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-sm font-semibold text-primary">
                  {initials(c.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-text">{c.name}</p>
                  <p className="truncate text-xs text-muted">{c.email}</p>
                </div>
                <Badge tone="neutral">
                  {c.type === "Pessoa Jurídica" ? (
                    <Building2 className="h-3 w-3" />
                  ) : (
                    <User className="h-3 w-3" />
                  )}
                  {c.type === "Pessoa Jurídica" ? "PJ" : "PF"}
                </Badge>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4">
                <div>
                  <p className="text-xs text-muted">Total comprado</p>
                  <p className="text-sm font-semibold text-text">
                    {currency(c.spend)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted">Pedidos</p>
                  <p className="text-sm font-semibold text-text">
                    {number(c.orders)}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-muted">
                <span>
                  {c.city}/{c.state}
                </span>
                <span>Desde {dateShort(c.createdAt)}</span>
              </div>
            </Card>
          ))}
        </div>
      )}

      <CustomerModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
