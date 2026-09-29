import { ArrowRight, ExternalLink, History, ListFilter } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { SelectField } from "../components/SelectField";
import { assets, courses, instructors } from "../data/mock";
import { useState } from "react";

const days = [24, 25, 26, 27, 28, 29, 30, 31, 1, 2, 3, 4, 5, 6];

export function CalendarPage() {
  const [instructor, setInstructor] = useState("all");
  const [course, setCourse] = useState("all");
  return (
    <>
      <PageHeader eyebrow="Programacion" title="Calendario." description="El mes muestra el horizonte cercano; las playlists muestran todo el recorrido aunque terminen despues." actions={<Link className="button secondary" to="/calendario/historial"><History size={14} />Historial</Link>} />
      <div className="toolbar filters-toolbar"><ListFilter size={15} /><SelectField label="Instructor" value={instructor} onValueChange={setInstructor} options={[{ value: "all", label: "Todos los instructores" }, ...instructors.map(item => ({ value: item.id, label: item.name }))]} /><SelectField label="Playlist" value={course} onValueChange={setCourse} options={[{ value: "all", label: "Todas las playlists" }, ...courses.filter(item => item.type === "PLAYLIST").map(item => ({ value: item.id, label: item.title }))]} /></div>
      <section className="schedule-summary">
        <div className="panel playlist-progress"><header className="panel-header"><h2>Playlists en publicacion</h2><span>2 activas</span></header>
          <article><img src={assets.sqlThumb} width="62" height="40" alt="Diplomado SQL" /><span><b>Diplomado SQL Server 2025</b><small>1 de 8 capitulos publicados</small></span><div className="episode-track">{Array.from({ length: 8 }, (_, index) => <i className={index === 0 ? "done" : index === 1 ? "next" : ""} key={index}>{index + 1}</i>)}</div><Link to="/cursos/sql">Ver programacion <ArrowRight size={12} /></Link></article>
          <article><img src={assets.flutterThumb} width="62" height="40" alt="Flutter 2025" /><span><b>Flutter 2025</b><small>Comienza el 6 de octubre</small></span><div className="episode-track">{Array.from({ length: 8 }, (_, index) => <i key={index}>{index + 1}</i>)}</div><Link to="/cursos/flutter">Ver programacion <ArrowRight size={12} /></Link></article>
        </div>
        <div className="panel upcoming-list"><header className="panel-header"><h2>Videos individuales proximos</h2></header><article><b>Masterclass · LLM y RAG</b><small>12 sep · 10:00</small><Link to="/flujos">Ver estado</Link></article><article><b>Asesoria Backend · FastAPI</b><small>18 sep · 09:00</small><Link to="/flujos">Ver estado</Link></article><article><b>Docker para equipos</b><small>24 sep · 09:00</small><Link to="/flujos">Ver estado</Link></article></div>
      </section>
      <section className="calendar-panel"><header><button className="icon-button" aria-label="Mes anterior">←</button><b>Agosto 2026</b><button className="icon-button" aria-label="Mes siguiente">→</button><span>UTC−6 · Ciudad de Mexico</span></header><div className="calendar-grid">{["LUN", "MAR", "MIE", "JUE", "VIE", "SAB", "DOM"].map(day => <b className="weekday" key={day}>{day}</b>)}{days.map((day, index) => <div className={`calendar-day ${day === 28 ? "today" : ""}`} key={`${day}-${index}`}><time>{day}</time>{day === 28 && <Link className="calendar-event warning" to="/flujos">Clase 02<small>Preparando</small></Link>}{day === 29 && <a className="calendar-event success" href="https://studio.youtube.com" target="_blank" rel="noreferrer">09:00 · Clase 01<small>Ver en YouTube <ExternalLink size={9} /></small></a>}{day === 3 && <Link className="calendar-event" to="/cursos/sql">Clase 03<small>Ventana reservada</small></Link>}</div>)}</div></section>
    </>
  );
}
