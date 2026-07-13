import { useMemo } from "react";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useDataStore } from "@/store/useDataStore";
import {
  monthlySeries,
  paymentBreakdown,
  revenueByChannel,
  sellerRanking,
} from "@/lib/analytics";
import { currency, currencyCompact, number } from "@/lib/format";
import { Card, CardHeader } from "@/components/ui/Card";
import {
  axisStyle,
  ChartTooltip,
  colorAt,
  gridStyle,
} from "@/components/charts/chart-kit";
import { CartesianGrid } from "recharts";

const REF = new Date(2026, 6, 13);

function HBar({
  data,
  title,
  subtitle,
}: {
  data: { name: string; value: number }[];
  title: string;
  subtitle: string;
}) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <Card>
      <CardHeader title={title} subtitle={subtitle} />
      <div className="space-y-3 px-5 py-5">
        {data.map((d, i) => (
          <div key={d.name}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-muted">{d.name}</span>
              <span className="font-medium text-text">{currency(d.value)}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-surface-2">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${(d.value / max) * 100}%`,
                  backgroundColor: colorAt(i),
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function Relatorios() {
  const { sales } = useDataStore();

  const series = useMemo(() => monthlySeries(sales, 8, REF), [sales]);
  const channels = useMemo(() => revenueByChannel(sales), [sales]);
  const payments = useMemo(() => paymentBreakdown(sales), [sales]);
  const sellers = useMemo(() => sellerRanking(sales), [sales]);
  const maxSellerRevenue = Math.max(1, ...sellers.map((s) => s.revenue));

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader
          title="Pedidos por mês"
          subtitle="Volume de vendas (exceto canceladas) nos últimos 8 meses"
        />
        <div className="h-72 px-2 py-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={series} margin={{ top: 8, right: 16, left: 8 }}>
              <CartesianGrid {...gridStyle} />
              <XAxis dataKey="month" {...axisStyle} />
              <YAxis {...axisStyle} width={36} allowDecimals={false} />
              <Tooltip
                cursor={{ fill: "var(--surface-2)" }}
                content={({ active, payload }) =>
                  active && payload?.length ? (
                    <ChartTooltip
                      title={payload[0].payload.month}
                      rows={[
                        {
                          label: "Pedidos",
                          value: number(payload[0].payload.pedidos),
                          color: colorAt(0),
                        },
                        {
                          label: "Receita",
                          value: currency(payload[0].payload.receita),
                        },
                      ]}
                    />
                  ) : null
                }
              />
              <Bar dataKey="pedidos" radius={[6, 6, 0, 0]} maxBarSize={44}>
                {series.map((_, i) => (
                  <Cell key={i} fill={colorAt(0)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <HBar
          data={channels}
          title="Receita por canal"
          subtitle="Onde suas vendas acontecem"
        />
        <HBar
          data={payments}
          title="Receita por forma de pagamento"
          subtitle="Como seus clientes pagam"
        />
      </div>

      <Card className="overflow-hidden">
        <CardHeader
          title="Ranking de vendedores"
          subtitle="Desempenho por receita gerada"
        />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-subtle">
                <th className="px-5 py-3 font-medium">#</th>
                <th className="px-5 py-3 font-medium">Vendedor(a)</th>
                <th className="px-5 py-3 font-medium">Desempenho</th>
                <th className="px-5 py-3 text-right font-medium">Pedidos</th>
                <th className="px-5 py-3 text-right font-medium">Receita</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sellers.map((s, i) => (
                <tr key={s.seller} className="hover:bg-surface-hover">
                  <td className="px-5 py-3 font-semibold text-muted">{i + 1}</td>
                  <td className="px-5 py-3 font-medium text-text">{s.seller}</td>
                  <td className="px-5 py-3">
                    <div className="h-2 w-40 overflow-hidden rounded-full bg-surface-2">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(s.revenue / maxSellerRevenue) * 100}%`,
                          backgroundColor: colorAt(i),
                        }}
                      />
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right text-muted">
                    {number(s.orders)}
                  </td>
                  <td className="px-5 py-3 text-right font-medium text-text">
                    {currencyCompact(s.revenue)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
