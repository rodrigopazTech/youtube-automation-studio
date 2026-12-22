import { CalendarDays, Cable, Inbox, LayoutDashboard, Settings2, UsersRound, Workflow } from "lucide-react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { assets, recordings } from "../data/mock";

const studioItems = [
  { to: "/", label: "Inicio", icon: LayoutDashboard, end: true },
  { to: "/recibidos", label: "Recibidos", icon: Inbox, badge: String(recordings.length) },
  { to: "/flujos", label: "Flujos", icon: Workflow },
  { to: "/equipo", label: "Equipo y cursos", icon: UsersRound },
  { to: "/calendario", label: "Calendario", icon: CalendarDays },
];

const accountItems = [
  { to: "/vinculacion", label: "Vinculacion", icon: Cable },
  { to: "/preferencias", label: "Preferencias", icon: Settings2 },
];

function NavItem({ item }: { item: typeof studioItems[number] }) {
  const Icon = item.icon;
  return (
    <NavLink to={item.to} end={item.end} className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
      <Icon size={16} aria-hidden="true" />
      <span>{item.label}</span>
      {item.badge && <span className="nav-badge">{item.badge}</span>}
    </NavLink>
  );
}

export function AppShell() {
  const location = useLocation();
  const segment = location.pathname.split("/").filter(Boolean).at(-1) ?? "inicio";

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink className="brand" to="/"><span className="brand-mark">▶</span><strong>origen</strong><small>studio</small></NavLink>
        <p className="nav-label">Estudio</p>
        <nav aria-label="Estudio">{studioItems.map(item => <NavItem item={item} key={item.to} />)}</nav>
        <p className="nav-label account-label">Cuenta</p>
        <nav aria-label="Cuenta">{accountItems.map(item => <NavItem item={item} key={item.to} />)}</nav>
        <div className="sidebar-user">
          <img src={assets.rodrigoPhoto} width="30" height="30" alt="Rodrigo Paz" />
          <span>Rodrigo Paz<small>1 canal conectado</small></span>
        </div>
      </aside>
      <main className="main-content" id="main-content">
        <div className="topbar">
          <span><b>ORIGEN STUDIO</b> / {segment.toUpperCase()}</span>
          <span className="system-health"><i aria-hidden="true" />Sistema operativo</span>
        </div>
        <Outlet />
      </main>
    </div>
  );
}
