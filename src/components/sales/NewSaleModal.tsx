import { useMemo, useState } from "react";
import { Plus, Trash2, ShoppingBag } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { FormRow, Select } from "@/components/ui/Field";
import { EmptyState } from "@/components/ui/EmptyState";
import { useDataStore } from "@/store/useDataStore";
import { CHANNELS, PAYMENT_METHODS, SELLERS } from "@/lib/data";
import { currency } from "@/lib/format";
import type { SaleItem, SaleStatus } from "@/lib/types";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function NewSaleModal({ open, onClose }: Props) {
  const { customers, products, addSale } = useDataStore();
  const activeProducts = useMemo(
    () => products.filter((p) => p.active),
    [products],
  );

  const [customerId, setCustomerId] = useState("");
  const [items, setItems] = useState<SaleItem[]>([]);
  const [productId, setProductId] = useState("");
  const [qty, setQty] = useState(1);
  const [payment, setPayment] = useState(PAYMENT_METHODS[0]);
  const [channel, setChannel] = useState(CHANNELS[0]);
  const [seller, setSeller] = useState(SELLERS[0]);
  const [status, setStatus] = useState<SaleStatus>("Paga");

  const total = items.reduce((s, it) => s + it.quantity * it.unitPrice, 0);

  function reset() {
    setCustomerId("");
    setItems([]);
    setProductId("");
    setQty(1);
    setStatus("Paga");
  }

  function addItem() {
    const product = activeProducts.find((p) => p.id === productId);
    if (!product || qty < 1) return;
    setItems((prev) => {
      const existing = prev.find((it) => it.productId === product.id);
      if (existing) {
        return prev.map((it) =>
          it.productId === product.id
            ? { ...it, quantity: it.quantity + qty }
            : it,
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          quantity: qty,
          unitPrice: product.price,
        },
      ];
    });
    setProductId("");
    setQty(1);
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((it) => it.productId !== id));
  }

  function submit() {
    if (!customerId || items.length === 0) return;
    addSale({ customerId, items, paymentMethod: payment, channel, seller, status });
    reset();
    onClose();
  }

  const canSubmit = customerId && items.length > 0;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Nova venda"
      subtitle="Registre um novo pedido no sistema"
      size="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={submit} disabled={!canSubmit}>
            Registrar venda · {currency(total)}
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <FormRow label="Cliente">
          <Select value={customerId} onChange={(e) => setCustomerId(e.target.value)}>
            <option value="">Selecione um cliente…</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} · {c.city}/{c.state}
              </option>
            ))}
          </Select>
        </FormRow>

        {/* Item picker */}
        <div>
          <p className="mb-1.5 text-xs font-medium text-muted">Itens</p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Select
              className="flex-1"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
            >
              <option value="">Adicionar produto…</option>
              {activeProducts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {currency(p.price)}
                </option>
              ))}
            </Select>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
              className="h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-[var(--ring)] sm:w-20"
            />
            <Button variant="secondary" onClick={addItem} disabled={!productId}>
              <Plus className="h-4 w-4" /> Adicionar
            </Button>
          </div>

          <div className="mt-3 rounded-xl border border-border">
            {items.length === 0 ? (
              <EmptyState
                icon={ShoppingBag}
                title="Nenhum item adicionado"
                description="Selecione um produto e a quantidade acima."
              />
            ) : (
              <ul className="divide-y divide-border">
                {items.map((it) => (
                  <li
                    key={it.productId}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-text">{it.name}</p>
                      <p className="text-xs text-muted">
                        {it.quantity} × {currency(it.unitPrice)}
                      </p>
                    </div>
                    <span className="font-medium text-text">
                      {currency(it.quantity * it.unitPrice)}
                    </span>
                    <button
                      onClick={() => removeItem(it.productId)}
                      className="rounded-md p-1.5 text-muted hover:bg-danger-soft hover:text-danger"
                      aria-label="Remover item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
                <li className="flex items-center justify-between px-4 py-2.5 text-sm font-semibold">
                  <span className="text-muted">Total</span>
                  <span className="text-text">{currency(total)}</span>
                </li>
              </ul>
            )}
          </div>
        </div>

        {/* Meta */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormRow label="Forma de pagamento">
            <Select
              value={payment}
              onChange={(e) => setPayment(e.target.value as typeof payment)}
            >
              {PAYMENT_METHODS.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </Select>
          </FormRow>
          <FormRow label="Canal de venda">
            <Select
              value={channel}
              onChange={(e) => setChannel(e.target.value as typeof channel)}
            >
              {CHANNELS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </Select>
          </FormRow>
          <FormRow label="Vendedor(a)">
            <Select value={seller} onChange={(e) => setSeller(e.target.value)}>
              {SELLERS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </Select>
          </FormRow>
          <FormRow label="Situação">
            <Select
              value={status}
              onChange={(e) => setStatus(e.target.value as SaleStatus)}
            >
              <option value="Paga">Paga</option>
              <option value="Pendente">Pendente</option>
            </Select>
          </FormRow>
        </div>
      </div>
    </Modal>
  );
}
