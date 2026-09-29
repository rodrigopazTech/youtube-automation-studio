import { Grid2X2, List, Pause, Play, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { RunDetailDialog } from "../components/RunDetailDialog";
import { SelectField } from "../components/SelectField";
import { StatusBadge } from "../components/StatusBadge";
import { courses, instructors, runs } from "../data/mock";
import type { PipelineRun } from "../domain/types";

export function WorkflowsPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [state, setState] = useState("all");
  const [view, setView] = useState<"list" | "grid">("list");
  const [selectedRun, setSelectedRun] = useState<PipelineRun | null>(null);

  const filtered = useMemo(() => runs.filter(run =>
    run.title.toLowerCase().includes(query.toLowerCase()) &&
    (type === "all" || run.contentType === type) &&
    (state === "all" || run.state === state || (state === "attention" && run.state === "WAITING_FOR_INPUT"))), [query, type, state]);

  return (
    <>
      <PageHeader eyebrow="Produccion" title="Flujos de publicacion." description="Sigue la ejecucion, identifica bloqueos y entiende que esta haciendo el estudio sin leer una terminal." />
      <div className="toolbar filters-toolbar">
        <label className="search-field"><Search size={14} /><span className="sr-only">Buscar flujo</span><input name="workflow-search" autoComplete="off" placeholder="Buscar flujo…" value={query} onChange={event => setQuery(event.target.value)} /></label>
        <SelectField label="Tipo de contenido" value={type} onValueChange={setType} options={[{ value: "all", label: "Todos los formatos" }, { value: "PLAYLIST", label: "Playlists y cursos" }, { value: "STANDALONE", label: "Videos individuales" }]} />
        <SelectField label="Estado del flujo" value={state} onValueChange={setState} options={[{ value: "all", label: "Todos los estados" }, { value: "PROCESSING", label: "Procesando" }, { value: "QUEUED", label: "En cola" }, { value: "attention", label: "Requieren atencion" }, { value: "SCHEDULED", label: "Programados" }]} />
        <div className="view-switch" aria-label="Cambiar vista"><button className={view === "list" ? "active" : ""} aria-label="Vista de lista" onClick={() => setView("list")}><List size={15} /></button><button className={view === "grid" ? "active" : ""} aria-label="Vista de cuadrícula" onClick={() => setView("grid")}><Grid2X2 size={14} /></button></div>
      </div>
      <section className={`workflow-list ${view === "grid" ? "grid-view" : ""}`}>
        {filtered.map(run => {
          const course = courses.find(item => item.id === run.courseId);
          const instructor = instructors.find(item => item.id === run.instructorId);
          return <button className="workflow-card" onClick={() => setSelectedRun(run)} key={run.id}>
            {run.thumbnail ? <img src={run.thumbnail} width="124" height="70" alt={`Portada de ${run.title}`} /> : <span className="workflow-placeholder"><Play size={22} /></span>}
            <span className="workflow-copy"><b>{run.title}</b><small>{course?.title ?? "Video individual"} · {instructor?.name ?? "Sin instructor"}</small></span>
            <span className="stage-track"><i className="done">Recibido</i><em>→</em><i className={run.progress > 25 ? "done" : ""}>Curaduria</i><em>→</em><i className={run.progress > 60 ? "current" : ""}>Ensamble</i><em>→</em><i>YouTube</i></span>
            <span className="workflow-state"><StatusBadge state={run.state} />{run.queuePosition && <small>Posicion {run.queuePosition} en cola</small>}{run.scheduledFor && <small>{run.scheduledFor}</small>}</span>
            <span className="icon-button" aria-hidden="true">{run.state === "PROCESSING" ? <Pause size={15} /> : <Play size={15} />}</span>
          </button>;
        })}
      </section>
      <RunDetailDialog run={selectedRun} open={Boolean(selectedRun)} onOpenChange={open => !open && setSelectedRun(null)} />
    </>
  );
}
