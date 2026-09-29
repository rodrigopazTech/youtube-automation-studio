import * as Dialog from "@radix-ui/react-dialog";
import { Camera, ChevronRight, Plus, Search, Upload, UserRound, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { courses, instructors } from "../data/mock";
import type { Instructor } from "../domain/types";

export function TeamPage() {
  const [selectedId, setSelectedId] = useState(instructors[0].id);
  const [query, setQuery] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const selected = instructors.find(item => item.id === selectedId)!;
  const instructorCourses = courses.filter(course => course.instructorId === selected.id);
  const filtered = useMemo(() => instructors.filter(item => item.name.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <>
      <PageHeader eyebrow="Academia" title="Equipo y cursos." description="Organiza instructores, reglas de reconocimiento, horarios y las imagenes que usa cada tipo de contenido." actions={<button className="button primary" onClick={() => setAddOpen(true)}><Plus size={14} />Añadir instructor</button>} />
      <div className="team-layout">
        <section className="panel instructor-list"><label className="search-field compact-search"><Search size={13} /><span className="sr-only">Buscar instructor</span><input name="instructor-search" autoComplete="off" placeholder="Buscar instructor…" value={query} onChange={event => setQuery(event.target.value)} /></label>{filtered.map(instructor => <button className={selectedId === instructor.id ? "active" : ""} onClick={() => setSelectedId(instructor.id)} key={instructor.id}>{instructor.photo ? <img src={instructor.photo} width="38" height="38" alt="" /> : <span className="avatar-placeholder"><UserRound size={17} /></span>}<span><b>{instructor.name}</b><small>{instructor.courseIds.length} cursos · {instructor.photo ? "Foto lista" : "Falta foto"}</small></span><ChevronRight size={14} /></button>)}</section>
        <section className="panel instructor-detail">
          <header>{selected.photo ? <img src={selected.photo} width="58" height="58" alt={`Foto de ${selected.name}`} /> : <span className="large-avatar-placeholder"><UserRound size={22} /></span>}<span><h2>{selected.name}</h2><p>{selected.email}</p></span><button className="button secondary">Editar perfil</button></header>
          {!selected.photo && <div className="attention-box"><Camera size={17} /><div><b>Este instructor no tiene foto predeterminada</b><p>Podras seguir recibiendo grabaciones, pero pediremos una imagen antes de generar cualquier portada.</p></div><label className="button warning file-button"><Upload size={13} />Subir foto<input type="file" accept="image/png,image/jpeg" /></label></div>}
          <div className="detail-section"><div className="section-title"><h3>Cursos y colecciones</h3><button className="button ghost"><Plus size={13} />Asignar curso</button></div>{instructorCourses.length ? <div className="course-cards">{instructorCourses.map(course => <Link to={`/cursos/${course.id}`} key={course.id}><span><b>{course.title}</b><small>{course.type === "PLAYLIST" ? `${course.episodeCount} capitulos · ${course.publishedCount} publicados` : "Videos individuales"}</small></span><ChevronRight size={15} /></Link>)}</div> : <div className="inline-empty"><p>No hay cursos asignados.</p><button className="button secondary">Asignar el primero</button></div>}</div>
          <div className="detail-section"><h3>Banco de fotos</h3>{selected.photoBank.length ? <div className="photo-grid">{selected.photoBank.map((photo, index) => <button className={index === 0 ? "selected" : ""} key={photo}><img src={photo} width="88" height="88" alt={`Foto ${index + 1} de ${selected.name}`} /></button>)}<label className="photo-upload"><Plus size={16} /><span>Subir</span><input type="file" accept="image/png,image/jpeg" /></label></div> : <div className="inline-empty"><Camera size={18} /><p>El banco de fotos esta vacio.</p></div>}<p className="helper-text">La primera foto se usa por defecto en videos individuales. Cada playlist puede heredarla o elegir otra.</p></div>
        </section>
      </div>
      <Dialog.Root open={addOpen} onOpenChange={setAddOpen}><Dialog.Portal><Dialog.Overlay className="dialog-overlay" /><Dialog.Content className="modal-content"><Dialog.Close className="icon-button drawer-close" aria-label="Cerrar"><X size={17} /></Dialog.Close><Dialog.Title>Añadir instructor</Dialog.Title><Dialog.Description>Solo es informacion operativa. El instructor no recibira una cuenta ni acceso al sistema.</Dialog.Description><div className="form-stack"><label>Nombre<input name="instructor-name" autoComplete="name" placeholder="Ej. Ana Torres" /></label><label>Correo de referencia<input type="email" name="instructor-email" autoComplete="email" placeholder="ana@academia.com" /></label></div><div className="dialog-actions"><Dialog.Close className="button secondary">Cancelar</Dialog.Close><button className="button primary">Guardar instructor</button></div></Dialog.Content></Dialog.Portal></Dialog.Root>
    </>
  );
}
