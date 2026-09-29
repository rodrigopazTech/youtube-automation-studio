import { AlertTriangle, CheckCircle2, ExternalLink, Plus, RefreshCw, Unplug, Video } from "lucide-react";
import { useState } from "react";
import { ConfirmAction } from "../components/ConfirmAction";
import { PageHeader } from "../components/PageHeader";
import { connections as initialConnections } from "../data/mock";

export function ConnectionsPage() {
  const [items, setItems] = useState(initialConnections);
  return (
    <><PageHeader eyebrow="Accesos" title="Vinculacion." description="Varias cuentas pueden entregar grabaciones. Un solo canal conserva la identidad de publicacion." />
      <div className="connections-layout"><section className="panel connection-list"><header className="panel-header"><span><h2>Cuentas de recepcion</h2><small>Gmail y Drive que estamos escuchando</small></span><button className="button primary"><Plus size={13} />Vincular cuenta</button></header>{items.map(connection => <article key={connection.id}>{connection.photo ? <img src={connection.photo} width="38" height="38" alt="" /> : <span className="avatar-placeholder">G</span>}<span><b>{connection.email}</b><small>{connection.services} · Ultimo sync: {connection.lastSync}</small></span><span className={`connection-health ${connection.status === "ACTIVE" ? "success" : "warning"}`}>{connection.status === "ACTIVE" ? <CheckCircle2 size={13} /> : <AlertTriangle size={13} />}{connection.status === "ACTIVE" ? "Activa" : "Revisar permisos"}</span>{connection.status !== "ACTIVE" && <button className="button warning compact"><RefreshCw size={12} />Revisar</button>}<ConfirmAction trigger={<button className="icon-button" aria-label={`Desvincular ${connection.email}`}><Unplug size={15} /></button>} title="¿Desvincular esta cuenta?" description="Dejaremos de detectar grabaciones nuevas. Los archivos y flujos existentes no se eliminaran." confirmLabel="Desvincular" onConfirm={() => setItems(current => current.filter(item => item.id !== connection.id))} /></article>)}</section>
      <section className="panel youtube-connection"><div className="youtube-mark"><Video size={22} /></div><h2>Rodrigo Paz Tech</h2><p>Canal de publicacion unico</p><dl><div><dt>Cuenta</dt><dd>creator@example.com</dd></div><div><dt>Privacidad inicial</dt><dd>Privado antes del estreno</dd></div><div><dt>Estado</dt><dd className="success-text">Conectado</dd></div></dl><a className="button secondary" href="https://studio.youtube.com" target="_blank" rel="noreferrer">Gestionar en YouTube <ExternalLink size={12} /></a></section></div>
    </>
  );
}
