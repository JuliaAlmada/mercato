import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { SaleStatus } from "@/lib/types";

type Tone = "neutral" | "success" | "danger" | "warning" | "info" | "primary";

const tones: Record<Tone, string> = {
  neutral: "bg-surface-2 text-muted",
  success: "bg-success-soft text-success",
  danger: "bg-danger-soft text-danger",
  warning: "bg-warning-soft text-warning",
  info: "bg-info-soft text-info",
  primary: "bg-primary-soft text-primary",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

const statusTone: Record<SaleStatus, Tone> = {
  Paga: "success",
  Pendente: "warning",
  Cancelada: "danger",
};

export function StatusBadge({ status }: { status: SaleStatus }) {
  return (
    <Badge tone={statusTone[status]}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </Badge>
  );
}
