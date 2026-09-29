import * as Select from "@radix-ui/react-select";
import { ArrowLeft, Camera, Check, ChevronDown, Clock3, Link2, Plus, UserRound } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { courses, instructors } from "../data/mock";

export function CourseDetailPage() {
  const { courseId } = useParams();
  const course = courses.find(item => item.id === courseId) ?? courses[0];
  const instructor = instructors.find(item => item.id === course.instructorId);
  return (
    <><Link className="back-link" to="/equipo"><ArrowLeft size={14} />Equipo y cursos</Link><PageHeader eyebrow={course.type === "PLAYLIST" ? "Curso / Playlist" : "Coleccion"} title={course.title} description="Define como reconocer sus grabaciones, que identidad utilizar y como debe publicarse." actions={<button className="button primary">Guardar cambios</button>} />
      {!instructor && <div className="attention-summary"><div><UserRound size={18} /><span><b>Este curso no tiene instructor</b><small>Asigna uno antes de enviar grabaciones de forma automatica.</small></span></div><Select.Root><Select.Trigger className="select-trigger"><Select.Value placeholder="Elegir instructor" /><ChevronDown size={13} /></Select.Trigger><Select.Portal><Select.Content className="select-content"><Select.Viewport>{instructors.map(item => <Select.Item className="select-item" value={item.id} key={item.id}><Select.ItemText>{item.name}</Select.ItemText><Select.ItemIndicator><Check size={12} /></Select.ItemIndicator></Select.Item>)}</Select.Viewport></Select.Content></Select.Portal></Select.Root></div>}
      <div className="course-settings-grid"><section className="panel settings-card"><h2><UserRound size={15} />Responsable e identidad</h2><dl><div><dt>Instructor</dt><dd>{instructor?.name ?? "Sin asignar"}</dd></div><div><dt>Foto para playlist</dt><dd>{course.inheritInstructorPhoto ? "Heredar del instructor" : "Foto fija del curso"}</dd></div></dl><div className="course-photo">{course.photo || instructor?.photo ? <img src={course.photo ?? instructor?.photo ?? ""} width="120" height="120" alt="Foto usada por el curso" /> : <div><Camera size={20} /><span>Falta imagen</span></div>}<button className="button secondary">Cambiar regla</button></div></section>
      <section className="panel settings-card"><h2><Link2 size={15} />Reconocimiento de grabaciones</h2><dl><div><dt>Cuenta de origen</dt><dd>{course.sourceAccount}</dd></div><div><dt>Alias</dt><dd>{course.aliases.join(", ")}</dd></div><div><dt>Horario</dt><dd>{course.schedule ?? "Sin horario fijo"}</dd></div></dl><button className="button secondary"><Plus size={13} />Añadir regla</button></section>
      <section className="panel settings-card"><h2><Clock3 size={15} />Publicacion</h2><dl><div><dt>Formato</dt><dd>{course.type === "PLAYLIST" ? "Playlist ordenada" : "Video individual"}</dd></div><div><dt>Progreso</dt><dd>{course.publishedCount} de {course.episodeCount || "—"} publicados</dd></div><div><dt>Cadencia</dt><dd>{course.type === "PLAYLIST" ? "Cada 2 dias" : "Elegir por video"}</dd></div></dl><button className="button secondary">Editar programacion</button></section></div>
    </>
  );
}
