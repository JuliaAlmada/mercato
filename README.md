<div align="center">

# 🛒 Mercato

### Plataforma de controle e gestão de vendas

Dashboard de vendas completo com KPIs em tempo real, CRUD de vendas, produtos e clientes,
relatórios analíticos e tema claro/escuro — construído como uma SPA moderna.

![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-5-443E38)
![License](https://img.shields.io/badge/license-MIT-green)

</div>

---

## ✨ Funcionalidades

- **📊 Dashboard** — KPIs de receita, pedidos, ticket médio e valores a receber (com variação
  mês a mês), gráfico de receita dos últimos 8 meses, receita por categoria, produtos mais
  vendidos, vendas recentes e alertas de estoque baixo.
- **🧾 Vendas** — listagem com busca e filtro por situação, registro de nova venda em um fluxo
  completo (cliente → itens → pagamento) que **baixa o estoque automaticamente**, e ações
  rápidas para marcar como paga ou cancelar.
- **📦 Produtos** — catálogo com CRUD completo, cálculo de margem de lucro, controle e reposição
  de estoque, e sinalização de itens esgotados/abaixo do mínimo.
- **👥 Clientes** — base de clientes (PF/PJ) com _lifetime value_ e número de pedidos calculados
  a partir das vendas, ordenados por total comprado.
- **📈 Relatórios** — pedidos por mês, receita por canal e forma de pagamento, e ranking de
  vendedores por desempenho.
- **🌗 Tema claro/escuro** — alternável e persistido, respeitando a preferência do sistema.
- **📱 Responsivo** — layout adaptável de desktop a mobile, com sidebar recolhível.

## 🛠️ Stack

| Camada        | Tecnologia                                             |
| ------------- | ------------------------------------------------------ |
| UI            | React 19 + TypeScript (strict)                         |
| Build         | Vite 6                                                 |
| Estilo        | Tailwind CSS v4 (design tokens via `@theme`)           |
| Estado        | Zustand 5                                              |
| Rotas         | React Router 7                                         |
| Gráficos      | Recharts 3                                             |
| Ícones        | lucide-react                                           |
| Datas/formato | date-fns + `Intl` (pt-BR, R$)                          |

## 🚀 Como rodar

```bash
npm install
npm run dev      # ambiente de desenvolvimento (http://localhost:5173)
npm run build    # type-check + build de produção
npm run preview  # serve o build de produção
```

> Os dados são **mock determinísticos** gerados em memória (`src/lib/data.ts`) — 26 produtos,
> 18 clientes e 220 vendas distribuídas nos últimos 8 meses. Todas as operações de CRUD são
> refletidas em tempo real via Zustand durante a sessão.

## 📂 Estrutura

```
src/
├── components/
│   ├── charts/       # kit de gráficos (paleta, tooltip temático)
│   ├── customers/    # modal de cadastro de cliente
│   ├── layout/       # Sidebar, Topbar, Layout (shell)
│   ├── products/     # modal de produto
│   ├── sales/        # modal de nova venda
│   ├── ui/           # primitivos: Button, Card, Modal, Badge, Field…
│   └── KpiCard.tsx
├── lib/
│   ├── analytics.ts  # agregações puras (KPIs, séries, rankings)
│   ├── data.ts       # dados mock + gerador determinístico
│   ├── format.ts     # moeda, datas, números (pt-BR)
│   └── types.ts      # modelos de domínio
├── pages/            # Dashboard, Vendas, Produtos, Clientes, Relatórios, Configurações
├── store/            # Zustand (dados + preferências de UI)
├── App.tsx           # rotas
└── index.css         # design tokens (claro/escuro) + base
```

## 🎨 Design

O sistema visual é construído sobre **tokens semânticos** (`--surface`, `--muted`, `--primary`…)
declarados em `index.css` e expostos ao Tailwind via `@theme inline`. O tema escuro apenas
redefine os tokens, então todos os componentes se adaptam sem código condicional.

## 🗺️ Roadmap

- [ ] Persistência em `localStorage` / backend real (Supabase)
- [ ] Autenticação e níveis de acesso
- [ ] Exportação de relatórios em PDF/CSV
- [ ] Filtro por período (data inicial/final) nos relatórios
- [ ] Detalhe da venda com nota fiscal

---

<div align="center">
<sub>Projeto de demonstração · construído com foco em arquitetura limpa e boas práticas de front-end.</sub>
</div>
