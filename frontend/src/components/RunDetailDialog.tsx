import * as Dialog from "@radix-ui/react-dialog";
import { ExternalLink, Play, X } from "lucide-react";
import { useState } from "react";
import { assets } from "../data/mock";
import type { PipelineRun } from "../domain/types";
import { StatusBadge } from "./StatusBadge";

export function RunDetailDialog({ run, open, onOpenChange }: { run: PipelineRun | null; open: boolean; onOpenChange: (open: boolean) => void }) {
  const [resolving, setResolving] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  if (!run) return null;
  return (
    <Dialog.Root open={open} onOpenChange={nextOpen => { if (!nextOpen) { setResolving(false); setSelectedPhoto(null); } onOpenChange(nextOpen); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="drawer-content">
          <Dialog.Close className="icon-button drawer-close" aria-label="Cerrar detalle"><X size={17} /></Dialog.Close>
          <p className="eyebrow">Detalle de produccion</p>
          <Dialog.Title>{run.title}</Dialog.Title>
          <Dialog.Description>{run.contentType === "PLAYLIST" ? "Capitulo de playlist" : "Video individual"} · Estado actualizado ahora</Dialog.Description>
          <div className="asset-preview">
            {run.thumbnail ? <img src={run.thumbnail} width="320" height="180" alt={`Portada de ${run.title}`} /> : <div className="empty-media"><Play size={24} /><span>La portada aun no se genera</span></div>}
          </div>
          <div className="drawer-status-row"><StatusBadge state={run.state} /><span>{run.progress}%</span></div>
          <div className="progress-track" aria-label={`Progreso ${run.progress}%`}><i style={{ width: `${run.progress}%` }} /></div>
          {run.requiresAttention && !resolving && <div className="attention-box"><b>Necesitamos tu decision</b><p>{run.requiresAttention}</p><button className="button primary" onClick={() => setResolving(true)}>Resolver ahora</button></div>}
          {run.requiresAttention && resolving && <section className="resolution-panel"><div><b>Elige una foto para esta portada</b><p>Puedes usarla solo aqui o guardarla despues como predeterminada.</p></div><div className="photo-grid">{[assets.rodrigoPhoto, assets.alternatePhoto, assets.formalPhoto].map(photo => <button className={selectedPhoto === photo ? "selected" : ""} onClick={() => setSelectedPhoto(photo)} key={photo}><img src={photo} width="86" height="86" alt="Foto disponible" /></button>)}</div><div className="dialog-actions"><button className="button ghost" onClick={() => setResolving(false)}>Volver</button><button className="button primary" disabled={!selectedPhoto} onClick={() => { setResolving(false); setSelectedPhoto(null); }}>Usar foto y continuar</button></div></section>}
          <section className="activity-feed" aria-label="Actividad del flujo">
            <h3>Que esta pasando</h3>
            {run.events.map(event => <article className={event.current ? "current" : ""} key={event.id}><time>{event.time}</time><p>{event.message}</p></article>)}
          </section>
          <div className="drawer-actions"><button className="button secondary"><Play size={14} />Ver material</button>{run.state === "SCHEDULED" && <a className="button primary" href="https://studio.youtube.com" target="_blank" rel="noreferrer">Abrir en YouTube <ExternalLink size={13} /></a>}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
