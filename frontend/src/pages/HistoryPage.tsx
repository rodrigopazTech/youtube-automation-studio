import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import { assets } from "../data/mock";

export function HistoryPage() {
  return (
    <><Link className="back-link" to="/calendario"><ArrowLeft size={14} />Calendario</Link><PageHeader eyebrow="Programacion / Historial" title="Historial de publicaciones." description="Cursos completos, playlists terminadas y videos individuales disponibles en YouTube." /><section className="data-panel history-list"><header className="panel-header"><h2>Publicado recientemente</h2></header><article><img src={assets.sqlThumb} width="72" height="41" alt="Fundamentos de SQL" /><span><b>Clase 01 · Fundamentos de SQL</b><small>Diplomado SQL Server 2025 · 29 de agosto</small></span><StatusBadge state="PUBLISHED" /><a href="https://youtube.com" target="_blank" rel="noreferrer">Ver video <ExternalLink size={11} /></a></article><article><img src={assets.flutterThumb} width="72" height="41" alt="Flutter 2025" /><span><b>Flutter 2024</b><small>Playlist completa · 8 capitulos</small></span><span className="status-badge success"><i />Serie completa</span><a href="https://youtube.com" target="_blank" rel="noreferrer">Abrir playlist <ExternalLink size={11} /></a></article></section></>
  );
}
