import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

const titles: Record<string, string> = {
  "/": "Dashboard",
  "/vendas": "Vendas",
  "/produtos": "Produtos",
  "/clientes": "Clientes",
  "/relatorios": "Relatórios",
  "/configuracoes": "Configurações",
};

export function Layout() {
  const { pathname } = useLocation();
  const title = titles[pathname] ?? "Mercato";

  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar title={title} />
        <main key={pathname} className="animate-fade-in flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
