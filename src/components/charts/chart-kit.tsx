import type { ReactNode } from "react";

/** Categorical palette — tuned to read well on light and dark surfaces. */
export const CHART_COLORS = [
  "#6366f1", // indigo
  "#06b6d4", // cyan
  "#f59e0b", // amber
  "#10b981", // emerald
  "#ec4899", // pink
  "#8b5cf6", // violet
  "#ef4444", // red
];

export function colorAt(i: number): string {
  return CHART_COLORS[i % CHART_COLORS.length];
}

interface TooltipRow {
  label: string;
  value: ReactNode;
  color?: string;
}

/** Shared tooltip shell so every chart matches the theme. */
export function ChartTooltip({
  title,
  rows,
}: {
  title?: string;
  rows: TooltipRow[];
}) {
  return (
    <div className="rounded-lg border border-border bg-surface px-3 py-2 text-xs shadow-lg">
      {title && <p className="mb-1 font-medium text-text">{title}</p>}
      <div className="space-y-1">
        {rows.map((r, i) => (
          <div key={i} className="flex items-center gap-2">
            {r.color && (
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: r.color }}
              />
            )}
            <span className="text-muted">{r.label}</span>
            <span className="ml-auto font-medium text-text">{r.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Common axis/grid styling props. */
export const axisStyle = {
  tick: { fill: "var(--text-muted)", fontSize: 12 },
  axisLine: false as const,
  tickLine: false as const,
};

export const gridStyle = {
  strokeDasharray: "3 3",
  stroke: "var(--border)",
  vertical: false as const,
};
