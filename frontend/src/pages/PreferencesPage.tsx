import * as Switch from "@radix-ui/react-switch";
import { Bell, Braces, ChevronRight, Image, Languages, Palette } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../components/PageHeader";
import { SelectField } from "../components/SelectField";

export function PreferencesPage() {
  const [notifications, setNotifications] = useState("decisions");
  return (
    <><PageHeader eyebrow="Control fino" title="Preferencias." description="Reglas institucionales que se configuran una vez y permanecen fuera de la operacion diaria." />
      <div className="preferences-grid"><section className="panel preference-card"><header><Palette size={16} /><span><h2>Identidad institucional</h2><p>Base visual para miniaturas, titulos y descripciones.</p></span></header><button className="preference-row"><span><Image size={14} /><span><b>Estilo de miniatura</b><small>Tecnico · alto contraste</small></span></span><ChevronRight size={14} /></button><div className="preference-row static"><span><Languages size={14} /><span><b>Idioma del contenido</b><small>Español · Configurado por el pipeline actual</small></span></span><span className="locked-label">Fijo</span></div></section>
      <section className="panel preference-card"><header><Bell size={16} /><span><h2>Notificaciones</h2><p>Controla cuando el estudio debe interrumpirte.</p></span></header><div className="preference-row static"><span><Bell size={14} /><span><b>Avisarme cuando necesite decidir</b><small>Recomendado para trabajar en silencio</small></span></span><SelectField label="Nivel de notificaciones" value={notifications} onValueChange={setNotifications} options={[{ value: "all", label: "Todo" }, { value: "decisions", label: "Decisiones y errores" }, { value: "errors", label: "Solo errores" }]} /></div><div className="preference-row static"><span><span><b>Resumen semanal</b><small>Actividad, publicaciones y bloqueos</small></span></span><Switch.Root className="radix-switch" defaultChecked aria-label="Activar resumen semanal"><Switch.Thumb /></Switch.Root></div></section>
      <section className="panel preference-card wide"><header><Braces size={16} /><span><h2>Prompts del sistema</h2><p>Configuracion avanzada y versionada por etapa. Los cursos pueden heredarla o sobrescribirla.</p></span></header><div className="prompt-grid"><button><span><b>Curaduria</b><small>Seleccion de momentos y limpieza</small></span><ChevronRight size={14} /></button><button><span><b>Metadatos y SEO</b><small>Titulos, descripcion y puntos clave</small></span><ChevronRight size={14} /></button><button><span><b>Concepto de miniatura</b><small>Idea, titular y metafora visual</small></span><ChevronRight size={14} /></button><button><span><b>Generacion de imagen</b><small>Composicion y estilo institucional</small></span><ChevronRight size={14} /></button></div></section></div>
    </>
  );
}
