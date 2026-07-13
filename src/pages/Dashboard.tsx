import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  DollarSign,
  ShoppingCart,
  Receipt,
  Clock,
  ArrowRight,
  TriangleAlert,
  Package,
} from "lucide-react";
import { useDataStore } from "@/store/useDataStore";
import {
  computeKpis,
  lowStock,
  monthlySeries,
  revenueByCategory,
  topProducts,
} from "@/lib/analytics";
import { currency, currencyCompact, number } from "@/lib/format";
import { KpiCard } from "@/components/KpiCard";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatusBadge, Badge } from "@/components/ui/Badge";
import {
  axisStyle,
  ChartTooltip,
  colorAt,
} from "@/components/charts/chart-kit";

const REF = new Date(2026, 6, 13);

export function Dashboard() {
  const { sales, products } = useDataStore();

  const kpis = useMemo(() => computeKpis(sales, REF), [sales]);
  const series = useMemo(() => monthlySeries(sales, 8, REF), [sales]);
  const byCategory = useMemo(
    () => revenueByCategory(sales, products),
    [sales, products],
  );
  const top = useMemo(() => topProducts(sales, 5), [sales]);
  const recent = useMemo(() => sales.slice(0, 6), [sales]);
  const alerts = useMemo(() => lowStock(products).slice(0, 4), [products]);
  const totalCategory = byCategory.reduce((s, c) => s + c.value, 0);

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Receita do mês"
          value={currency(kpis.revenue)}
          delta={kpis.revenueDelta}
          icon={DollarSign}
          hint="vs. mês anterior"
        />
        <KpiCard
          label="Pedidos"
          value={number(kpis.orders)}
          delta={kpis.ordersDelta}
          icon={ShoppingCart}
          hint="vs. mês anterior"
        />
        <KpiCard
          label="Ticket médio"
          value={currency(kpis.avgTicket)}
          delta={kpis.avgTicketDelta}
          icon={Receipt}
          hint="vs. mês anterior"
        />
        <KpiCard
          label="A receber"
          value={currency(kpis.pendingValue)}
          icon={Clock}
          hint={`${kpis.pendingCount} pedidos pendentes`}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Receita nos últimos 8 meses"
            subtitle="Vendas pagas e pendentes por mês"
          />
          <div className="h-72 px-2 py-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={series} margin={{ top: 8, right: 16, left: 8 }}>
                <defs>
                  <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={colorAt(0)} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={colorAt(0)} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" {...axisStyle} />
                <YAxis
                  {...axisStyle}
                  width={54}
                  tickFormatter={(v: number) => currencyCompact(v)}
                />
                <Tooltip
                  cursor={{ stroke: "var(--border-strong)" }}
                  content={({ active, payload }) =>
                    active && payload?.length ? (
                      <ChartTooltip
                        title={payload[0].payload.month}
                        rows={[
                          {
                            label: "Receita",
                            value: currency(payload[0].payload.receita),
                            color: colorAt(0),
                          },
                          {
                            label: "Pedidos",
                            value: number(payload[0].payload.pedidos),
                          },
                        ]}
                      />
                    ) : null
                  }
                />
                <Area
                  type="monotone"
                  dataKey="receita"
                  stroke={colorAt(0)}
                  strokeWidth={2.5}
                  fill="url(#revFill)"
                  dot={{ r: 0 }}
                  activeDot={{ r: 5 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Receita por categoria" />
          <div className="flex h-72 flex-col items-center justify-center px-4">
            <ResponsiveContainer width="100%" height="60%">
              <PieChart>
                <Pie
                  data={byCategory}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={44}
                  outerRadius={70}
                  paddingAngle={2}
                  stroke="none"
                >
                  {byCategory.map((_, i) => (
                    <Cell key={i} fill={colorAt(i)} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) =>
                    active && payload?.length ? (
                      <ChartTooltip
                        rows={[
                          {
                            label: payload[0].name as string,
                            value: currency(payload[0].value as number),
                            color: payload[0].payload.fill,
                          },
                        ]}
                      />
                    ) : null
                  }
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 grid w-full grid-cols-1 gap-1.5">
              {byCategory.slice(0, 4).map((c, i) => (
                <div key={c.name} className="flex items-center gap-2 text-xs">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: colorAt(i) }}
                  />
                  <span className="truncate text-muted">{c.name}</span>
                  <span className="ml-auto font-medium text-text">
                    {totalCategory
                      ? Math.round((c.value / totalCategory) * 100)
                      : 0}
                    %
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent sales */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Vendas recentes"
            action={
              <Link
                to="/vendas"
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                Ver todas <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <div className="divide-y divide-border">
            {recent.map((s) => (
              <div
                key={s.id}
                className="flex items-center gap-4 px-5 py-3 text-sm"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-text">
                    {s.customerName}
                  </p>
                  <p className="text-xs text-muted">
                    {s.code} · {s.channel}
                  </p>
                </div>
                <StatusBadge status={s.status} />
                <span className="w-24 text-right font-medium text-text">
                  {currency(s.total)}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Top products + low stock */}
        <div className="space-y-6">
          <Card>
            <CardHeader title="Produtos mais vendidos" />
            <div className="space-y-3 px-5 py-4">
              {top.map((p, i) => (
                <div key={p.productId} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-surface-2 text-xs font-semibold text-muted">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-text">
                      {p.name}
                    </p>
                    <p className="text-xs text-muted">{number(p.units)} un.</p>
                  </div>
                  <span className="text-sm font-medium text-text">
                    {currencyCompact(p.revenue)}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Estoque baixo"
              action={
                alerts.length > 0 ? (
                  <Badge tone="warning">
                    <TriangleAlert className="h-3 w-3" />
                    {alerts.length}
                  </Badge>
                ) : undefined
              }
            />
            <div className="px-5 py-4">
              {alerts.length === 0 ? (
                <p className="py-2 text-sm text-muted">
                  Tudo certo — nenhum produto abaixo do mínimo. 🎉
                </p>
              ) : (
                <div className="space-y-3">
                  {alerts.map((p) => (
                    <div key={p.id} className="flex items-center gap-3">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-warning-soft text-warning">
                        <Package className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-text">
                          {p.name}
                        </p>
                        <p className="text-xs text-muted">{p.sku}</p>
                      </div>
                      <span className="text-sm font-semibold text-warning">
                        {p.stock} un.
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
