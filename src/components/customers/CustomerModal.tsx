import { useEffect, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { FormRow, Input, Select } from "@/components/ui/Field";
import { useDataStore } from "@/store/useDataStore";
import type { Customer, CustomerType } from "@/lib/types";

const UF = [
  "AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB",
  "PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO",
];

type Form = Omit<Customer, "id" | "createdAt">;

const empty: Form = {
  name: "",
  type: "Pessoa Física",
  document: "",
  email: "",
  phone: "",
  city: "",
  state: "SP",
};

export function CustomerModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { addCustomer } = useDataStore();
  const [form, setForm] = useState<Form>(empty);

  useEffect(() => {
    if (open) setForm(empty);
  }, [open]);

  function set<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function submit() {
    if (!form.name.trim()) return;
    addCustomer(form);
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Novo cliente"
      subtitle="Cadastre um cliente na base"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={submit} disabled={!form.name.trim()}>
            Cadastrar cliente
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <FormRow label="Nome / Razão social">
          <Input
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Ex.: Mariana Oliveira"
          />
        </FormRow>

        <div className="grid grid-cols-2 gap-4">
          <FormRow label="Tipo">
            <Select
              value={form.type}
              onChange={(e) => set("type", e.target.value as CustomerType)}
            >
              <option>Pessoa Física</option>
              <option>Pessoa Jurídica</option>
            </Select>
          </FormRow>
          <FormRow label={form.type === "Pessoa Física" ? "CPF" : "CNPJ"}>
            <Input
              value={form.document}
              onChange={(e) => set("document", e.target.value)}
              placeholder={
                form.type === "Pessoa Física"
                  ? "000.000.000-00"
                  : "00.000.000/0001-00"
              }
            />
          </FormRow>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormRow label="E-mail">
            <Input
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="cliente@email.com"
            />
          </FormRow>
          <FormRow label="Telefone">
            <Input
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="(11) 90000-0000"
            />
          </FormRow>
        </div>

        <div className="grid grid-cols-[1fr_auto] gap-4">
          <FormRow label="Cidade">
            <Input
              value={form.city}
              onChange={(e) => set("city", e.target.value)}
              placeholder="São Paulo"
            />
          </FormRow>
          <FormRow label="UF">
            <Select
              value={form.state}
              onChange={(e) => set("state", e.target.value)}
              className="w-24"
            >
              {UF.map((u) => (
                <option key={u}>{u}</option>
              ))}
            </Select>
          </FormRow>
        </div>
      </div>
    </Modal>
  );
}
