import * as Dialog from "@radix-ui/react-dialog";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { AlertTriangle, ChevronDown, Eye, MoreHorizontal, Play, Search, SlidersHorizontal, Upload, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ConfirmAction } from "../components/ConfirmAction";
import { PageHeader } from "../components/PageHeader";
import { PrepareDialog } from "../components/PrepareDialog";
import { SelectField } from "../components/SelectField";
import { StatusBadge } from "../components/StatusBadge";
import { courses, instructors, recordings as initialRecordings } from "../data/mock";
import type { Recording, RecordingState } from "../domain/types";

const stateOptions = [
  { value: "all", label: "Todos los estados" },
  { value: "READY", label: "Listas" },
  { value: "attention", label: "Necesitan atencion" },
  { value: "PERMISSION_BLOCKED", label: "Acceso bloqueado" },
];

export function InboxPage() {
  const [items, setItems] = useState(initialRecordings);
  const [query, setQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("all");
  const [accountFilter, setAccountFilter] = useState("all");
  const [selected, setSelected] = useState<string[]>([]);
  const [detail, setDetail] = useState<Recording | null>(null);
  const [prepare, setPrepare] = useState<Recording | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const accounts = Array.from(new Set(items.map(item => item.sourceAccount)));
  const filtered = useMemo(() => items.filter(item => {
    const matchesQuery = item.title.toLowerCase().includes(query.toLowerCase());
    const matchesAccount = accountFilter === "all" || item.sourceAccount === accountFilter;
    const attentionStates: RecordingState[] = ["NEEDS_CLASSIFICATION", "NEEDS_PHOTO", "POSSIBLE_DUPLICATE"];
    const matchesState = stateFilter === "all" || item.state === stateFilter || (stateFilter === "attention" && attentionStates.includes(item.state));
    return matchesQuery && matchesAccount && matchesState;
  }), [items, query, accountFilter, stateFilter]);

  function sendAutomatic(recording: Recording) {
    if (recording.state !== "READY") { setPrepare(recording); return; }
    setNotice(`${recording.title} se envio al flujo con la configuracion detectada.`);
  }

  function ignoreRecording(id: string) {
    setItems(current => current.map(item => item.id === id ? { ...item, state: "IGNORED" } : item));
  }

  return (
    <>
      <PageHeader eyebrow="Bandeja de entrada" title="Grabaciones recibidas." description="Revisa lo que llego, resuelve datos faltantes y envia cada pieza con la configuracion detectada o con ajustes." />
      {notice && <div className="toast" role="status"><span>{notice}</span><button onClick={() => setNotice(null)} aria-label="Cerrar aviso"><X size={14} /></button></div>}
      <div className="toolbar filters-toolbar">
        <label className="search-field"><Search size={14} /><span className="sr-only">Buscar grabacion</span><input name="recording-search" autoComplete="off" placeholder="Buscar grabacion…" value={query} onChange={event => setQuery(event.target.value)} /></label>
        <SelectField label="Filtrar por cuenta" value={accountFilter} onValueChange={setAccountFilter} options={[{ value: "all", label: "Todas las cuentas" }, ...accounts.map(account => ({ value: account, label: account }))]} />
        <SelectField label="Filtrar por estado" value={stateFilter} onValueChange={setStateFilter} options={stateOptions} />
        <span className="toolbar-count">{filtered.length} grabaciones</span>
      </div>
      {selected.length > 0 && <div className="bulk-bar"><b>{selected.length} seleccionadas</b><button className="button secondary"><Upload size={13} />Enviar automaticamente</button><button className="button ghost" onClick={() => setSelected([])}>Cancelar seleccion</button></div>}
      <section className="data-panel">
        <div className="table-row table-head recordings-grid"><span></span><span>Vista</span><span>Grabacion</span><span>Clasificacion sugerida</span><span>Estado</span><span></span></div>
        {filtered.map(recording => {
          const instructor = instructors.find(item => item.id === recording.suggestedInstructorId);
          const course = courses.find(item => item.id === recording.suggestedCourseId);
          return <article className="table-row recordings-grid" key={recording.id}>
            <label className="row-check"><input type="checkbox" checked={selected.includes(recording.id)} onChange={event => setSelected(current => event.target.checked ? [...current, recording.id] : current.filter(id => id !== recording.id))} /><span className="sr-only">Seleccionar {recording.title}</span></label>
            {recording.thumbnail ? <img className="recording-thumb" src={recording.thumbnail} width="64" height="40" alt="" /> : <div className="recording-placeholder"><Play size={15} /></div>}
            <button className="row-title" onClick={() => setDetail(recording)}><b>{recording.title}</b><small>{recording.duration} · {recording.receivedAt}</small></button>
            <div className="classification"><span>{instructor?.name ?? "Instructor sin asignar"}</span><small>{course?.title ?? "Video individual"}{recording.confidence && ` · ${Math.round(recording.confidence * 100)}% confianza`}</small></div>
            <StatusBadge state={recording.state} />
            <div className="row-actions">
              <button className="button secondary compact" onClick={() => setDetail(recording)}><Eye size={13} />Ver</button>
              <DropdownMenu.Root>
                <DropdownMenu.Trigger className="button primary compact">Enviar <ChevronDown size={12} /></DropdownMenu.Trigger>
                <DropdownMenu.Portal><DropdownMenu.Content className="menu-content" align="end" sideOffset={6}>
                  <DropdownMenu.Item className="menu-item" onSelect={() => sendAutomatic(recording)}>Automatico<small>Usa lo que detecto el estudio</small></DropdownMenu.Item>
                  <DropdownMenu.Item className="menu-item" onSelect={() => setPrepare(recording)}>Preparar con ajustes<small>Elige instructor, destino y foto</small></DropdownMenu.Item>
                </DropdownMenu.Content></DropdownMenu.Portal>
              </DropdownMenu.Root>
              <DropdownMenu.Root>
                <DropdownMenu.Trigger className="icon-button" aria-label={`Mas acciones para ${recording.title}`}><MoreHorizontal size={16} /></DropdownMenu.Trigger>
                <DropdownMenu.Portal><DropdownMenu.Content className="menu-content" align="end" sideOffset={6}><ConfirmAction trigger={<DropdownMenu.Item className="menu-item" onSelect={event => event.preventDefault()}>Ignorar grabacion</DropdownMenu.Item>} title="¿Ignorar esta grabacion?" description="Dejara de aparecer entre las pendientes. Podras recuperarla desde el filtro de ignoradas." confirmLabel="Ignorar" onConfirm={() => ignoreRecording(recording.id)} /></DropdownMenu.Content></DropdownMenu.Portal>
              </DropdownMenu.Root>
            </div>
          </article>;
        })}
        {filtered.length === 0 && <div className="empty-state"><SlidersHorizontal size={20} /><h3>No encontramos grabaciones</h3><p>Cambia los filtros o el termino de busqueda.</p></div>}
      </section>
      <Dialog.Root open={Boolean(detail)} onOpenChange={open => !open && setDetail(null)}>
        <Dialog.Portal><Dialog.Overlay className="dialog-overlay" /><Dialog.Content className="drawer-content"><Dialog.Close className="icon-button drawer-close" aria-label="Cerrar grabacion"><X size={17} /></Dialog.Close>{detail && <><p className="eyebrow">Grabacion recibida</p><Dialog.Title>{detail.title}</Dialog.Title><Dialog.Description>{detail.duration} · {detail.sourceAccount}</Dialog.Description><div className="raw-video"><Play size={28} /><b>Vista del video crudo</b><span>El reproductor usara la URL firmada del backend.</span></div>{detail.issue && <div className="attention-box"><AlertTriangle size={16} /><div><b>{detail.issue}</b><p>Resuelve este punto antes de ejecutar la automatizacion.</p></div></div>}<dl className="metadata-list"><div><dt>Origen</dt><dd>{detail.sourceAccount}</dd></div><div><dt>Recibido</dt><dd>{detail.receivedAt}</dd></div><div><dt>Confianza</dt><dd>{detail.confidence ? `${Math.round(detail.confidence * 100)}%` : "Sin clasificar"}</dd></div></dl><div className="drawer-actions"><button className="button secondary" onClick={() => setDetail(null)}>Cerrar</button><button className="button primary" onClick={() => { setDetail(null); setPrepare(detail); }}>Preparar envio</button></div></>}</Dialog.Content></Dialog.Portal>
      </Dialog.Root>
      <PrepareDialog recording={prepare} open={Boolean(prepare)} onOpenChange={open => !open && setPrepare(null)} onStart={() => { setNotice(`${prepare?.title} se envio al flujo.`); setPrepare(null); }} />
    </>
  );
}
