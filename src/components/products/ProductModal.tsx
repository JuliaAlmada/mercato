import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { FormRow, Input, Select } from "@/components/ui/Field";
import { useDataStore, type ProductInput } from "@/store/useDataStore";
import { CATEGORIES } from "@/lib/data";
import { currency, percent } from "@/lib/format";
import type { Product } from "@/lib/types";

interface Props {
  open: boolean;
  onClose: () => void;
  editing?: Product | null;
}

const empty: ProductInput = {
  sku: "",
  name: "",
  category: CATEGORIES[0],
  price: 0,
  cost: 0,
  stock: 0,
  minStock: 10,
  active: true,
};

export function ProductModal({ open, onClose, editing }: Props) {
  const { addProduct, updateProduct } = useDataStore();
  const [form, setForm] = useState<ProductInput>(empty);

  useEffect(() => {
    if (open) {
      setForm(
        editing
          ? {
              sku: editing.sku,
              name: editing.name,
              category: editing.category,
              price: editing.price,
              cost: editing.cost,
              stock: editing.stock,
              minStock: editing.minStock,
              active: editing.active,
            }
          : empty,
      );
    }
  }, [open, editing]);

  const margin =
    form.price > 0 ? ((form.price - form.cost) / form.price) * 100 : 0;

  function set<K extends keyof ProductInput>(key: K, value: ProductInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function submit() {
    if (!form.name.trim()) return;
    if (editing) updateProduct(editing.id, form);
    else addProduct(form);
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editing ? "Editar produto" : "Novo produto"}
      subtitle={editing ? editing.sku : "Cadastre um item no catálogo"}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={submit} disabled={!form.name.trim()}>
            {editing ? "Salvar alterações" : "Cadastrar produto"}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <FormRow label="Nome do produto">
          <Input
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Ex.: Fone Bluetooth Pulse X"
          />
        </FormRow>

        <div className="grid grid-cols-2 gap-4">
          <FormRow label="SKU">
            <Input
              value={form.sku}
              onChange={(e) => set("sku", e.target.value)}
              placeholder="ELE-1000"
            />
          </FormRow>
          <FormRow label="Categoria">
            <Select
              value={form.category}
              onChange={(e) =>
                set("category", e.target.value as ProductInput["category"])
              }
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </Select>
          </FormRow>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormRow label="Preço de venda (R$)">
            <Input
              type="number"
              min={0}
              step="0.01"
              value={form.price}
              onChange={(e) => set("price", Number(e.target.value))}
            />
          </FormRow>
          <FormRow label="Custo (R$)">
            <Input
              type="number"
              min={0}
              step="0.01"
              value={form.cost}
              onChange={(e) => set("cost", Number(e.target.value))}
            />
          </FormRow>
        </div>

        <div className="rounded-lg bg-surface-2 px-4 py-2.5 text-xs text-muted">
          Margem de lucro:{" "}
          <strong className="text-text">{percent(margin)}</strong> ·{" "}
          {currency(form.price - form.cost)} por unidade
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormRow label="Estoque atual">
            <Input
              type="number"
              min={0}
              value={form.stock}
              onChange={(e) => set("stock", Number(e.target.value))}
            />
          </FormRow>
          <FormRow label="Estoque mínimo">
            <Input
              type="number"
              min={0}
              value={form.minStock}
              onChange={(e) => set("minStock", Number(e.target.value))}
            />
          </FormRow>
        </div>

        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={form.active}
            onChange={(e) => set("active", e.target.checked)}
            className="h-4 w-4 accent-[var(--primary)]"
          />
          <span className="text-sm text-text">Produto ativo (disponível para venda)</span>
        </label>
      </div>
    </Modal>
  );
}
