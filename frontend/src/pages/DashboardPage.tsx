import { AlertCircle, ArrowRight, CalendarClock, Inbox, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import { assets, recordings, runs } from "../data/mock";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";

export function DashboardPage() {
  const attentionCount = recordings.filter(item => !["READY", "IGNORED"].includes(item.state)).length + runs.filter(item => item.state === "WAITING_FOR_INPUT").length;
  return (
    <>
      <PageHeader eyebrow="Panorama" title="Todo sigue en movimiento." description="El estudio esta escuchando tus cuentas, procesando grabaciones y respetando tus reglas de publicacion." />
      <section className="dashboard-grid">
        <article className="hero-status">
          <p className="eyebrow">Estado del estudio</p>
          <h2>Tu proximo video se publicara mañana a las 09:00.</h2>
          <p>Clase 01 · Fundamentos de SQL paso todas las verificaciones y esta programada como privada en tu canal.</p>
          <div className="automation-line"><i aria-hidden="true" />Automatizacion activa · Diplomado SQL 2025</div>
        </article>
        <div className="metric-stack">
          <Link className="metric-card" to="/recibidos"><span><Inbox size={15} />Recibidos nuevos</span><b>{recordings.length}</b><small>Abrir bandeja <ArrowRight size={12} /></small></Link>
          <Link className="metric-card" to="/flujos"><span><Workflow size={15} />Flujos en curso</span><b>03</b><small>Ver produccion <ArrowRight size={12} /></small></Link>
        </div>
      </section>
      {attentionCount > 0 && <section className="attention-summary"><div><AlertCircle size={18} /><span><b>{attentionCount} decisiones necesitan tu atencion</b><small>Fotos, clasificacion o permisos que impiden continuar.</small></span></div><Link className="button warning" to="/recibidos">Resolver ahora</Link></section>}
      <section className="panel recent-panel">
        <header className="panel-header"><h2>Lo mas reciente</h2><Link to="/flujos">Ver todos</Link></header>
        <article className="recent-item"><img src={assets.sqlThumb} width="72" height="41" alt="Portada de Fundamentos de SQL" /><span><b>Clase 01 · Fundamentos de SQL</b><small><CalendarClock size={12} />Programado para mañana, 09:00</small></span><StatusBadge state="SCHEDULED" /></article>
        <article className="recent-item"><img src={assets.sqlTwoThumb} width="72" height="41" alt="Portada de Consultas SQL" /><span><b>Clase 02 · Consultas y filtros SQL</b><small><Workflow size={12} />Ensamblando video final</small></span><StatusBadge state="PROCESSING" /></article>
      </section>
    </>
  );
}
