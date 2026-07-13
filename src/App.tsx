import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Dashboard } from "@/pages/Dashboard";
import { Vendas } from "@/pages/Vendas";
import { Produtos } from "@/pages/Produtos";
import { Clientes } from "@/pages/Clientes";
import { Relatorios } from "@/pages/Relatorios";
import { Configuracoes } from "@/pages/Configuracoes";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "vendas", element: <Vendas /> },
      { path: "produtos", element: <Produtos /> },
      { path: "clientes", element: <Clientes /> },
      { path: "relatorios", element: <Relatorios /> },
      { path: "configuracoes", element: <Configuracoes /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
