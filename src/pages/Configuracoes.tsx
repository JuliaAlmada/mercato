import { Moon, Sun, Store, User, Bell, ShieldCheck } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";
import { Card, CardHeader } from "@/components/ui/Card";
import { FormRow, Input } from "@/components/ui/Field";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={cn(
        "relative h-6 w-11 rounded-full transition-colors",
        checked ? "bg-primary" : "bg-border-strong",
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
          checked ? "translate-x-[22px]" : "translate-x-0.5",
        )}
      />
    </button>
  );
}

export function Configuracoes() {
  const { theme, toggleTheme } = useUIStore();

  return (
    <div className="max-w-3xl space-y-6">
      <Card>
        <CardHeader
          title="Dados da empresa"
          subtitle="Informações exibidas em relatórios e documentos"
        />
        <div className="grid grid-cols-1 gap-4 px-5 py-5 sm:grid-cols-2">
          <FormRow label="Nome da loja">
            <Input defaultValue="Mercato Comércio Ltda" />
          </FormRow>
          <FormRow label="CNPJ">
            <Input defaultValue="12.345.678/0001-90" />
          </FormRow>
          <FormRow label="E-mail de contato">
            <Input defaultValue="contato@mercato.com.br" />
          </FormRow>
          <FormRow label="Telefone">
            <Input defaultValue="(11) 4002-8922" />
          </FormRow>
        </div>
      </Card>

      <Card>
        <CardHeader title="Preferências" subtitle="Ajuste a aparência e alertas" />
        <div className="divide-y divide-border">
          <div className="flex items-center gap-4 px-5 py-4">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface-2 text-muted">
              {theme === "dark" ? (
                <Moon className="h-[18px] w-[18px]" />
              ) : (
                <Sun className="h-[18px] w-[18px]" />
              )}
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium text-text">Tema escuro</p>
              <p className="text-xs text-muted">
                Alterna entre os modos claro e escuro
              </p>
            </div>
            <Toggle checked={theme === "dark"} onChange={toggleTheme} />
          </div>

          <div className="flex items-center gap-4 px-5 py-4">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface-2 text-muted">
              <Bell className="h-[18px] w-[18px]" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium text-text">
                Alertas de estoque baixo
              </p>
              <p className="text-xs text-muted">
                Notificar quando um produto atingir o mínimo
              </p>
            </div>
            <Toggle checked onChange={() => {}} />
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader title="Conta" subtitle="Seu perfil de acesso" />
        <div className="space-y-3 px-5 py-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-primary-soft text-sm font-semibold text-primary">
              JA
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium text-text">Júlia Almada</p>
              <p className="text-xs text-muted">almadajuka2501@gmail.com</p>
            </div>
            <Badge tone="primary">
              <ShieldCheck className="h-3 w-3" /> Administradora
            </Badge>
          </div>
        </div>
      </Card>

      <div className="flex items-center gap-2 text-xs text-subtle">
        <Store className="h-3.5 w-3.5" />
        Mercato · versão 1.0.0 — projeto de demonstração
        <User className="ml-auto h-3.5 w-3.5" />
      </div>
    </div>
  );
}
