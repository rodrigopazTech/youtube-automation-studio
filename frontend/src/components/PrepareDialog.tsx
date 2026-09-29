import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";
import { ImagePlus, Upload, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { courses, instructors } from "../data/mock";
import type { Recording } from "../domain/types";
import { SelectField } from "./SelectField";

export function PrepareDialog({ recording, open, onOpenChange, onStart }: { recording: Recording | null; open: boolean; onOpenChange: (open: boolean) => void; onStart: () => void }) {
  const initialInstructor = recording?.suggestedInstructorId ?? "unassigned";
  const initialCourse = recording?.suggestedCourseId ?? "standalone";
  const [instructorId, setInstructorId] = useState(initialInstructor);
  const [courseId, setCourseId] = useState(initialCourse);
  const [photo, setPhoto] = useState<string | null>(null);
  const instructor = useMemo(() => instructors.find(item => item.id === instructorId), [instructorId]);

  useEffect(() => {
    if (!recording) return;
    setInstructorId(recording.suggestedInstructorId ?? "unassigned");
    setCourseId(recording.suggestedCourseId ?? "standalone");
    setPhoto(null);
  }, [recording]);

  if (!recording) return null;
  const missingInstructor = instructorId === "unassigned";
  const missingPhoto = Boolean(instructor && !instructor.photo && !photo);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="drawer-content prepare-drawer">
          <Dialog.Close className="icon-button drawer-close" aria-label="Cerrar preparacion"><X size={17} /></Dialog.Close>
          <p className="eyebrow">Preparar con ajustes</p>
          <Dialog.Title>{recording.title}</Dialog.Title>
          <Dialog.Description>Confirma lo que usara el estudio. El resto se ejecutara automaticamente.</Dialog.Description>
          <div className="form-stack">
            <label>Instructor<SelectField label="Instructor" value={instructorId} onValueChange={setInstructorId} options={[{ value: "unassigned", label: "Sin asignar" }, ...instructors.map(item => ({ value: item.id, label: item.name }))]} /></label>
            <label>Destino<SelectField label="Curso o destino" value={courseId} onValueChange={setCourseId} options={[{ value: "standalone", label: "Video individual" }, ...courses.map(item => ({ value: item.id, label: item.title }))]} /></label>
          </div>
          <Tabs.Root defaultValue="photos" className="photo-tabs">
            <Tabs.List><Tabs.Trigger value="photos">Banco de fotos</Tabs.Trigger><Tabs.Trigger value="upload">Subir nueva</Tabs.Trigger></Tabs.List>
            <Tabs.Content value="photos">
              {instructor?.photoBank.length ? <div className="photo-grid">{instructor.photoBank.map(item => <button type="button" className={photo === item ? "selected" : ""} onClick={() => setPhoto(item)} key={item}><img src={item} width="86" height="86" alt="Foto disponible del instructor" /></button>)}</div> : <div className="inline-empty"><ImagePlus size={20} /><p>Este instructor todavia no tiene fotos.</p></div>}
            </Tabs.Content>
            <Tabs.Content value="upload"><label className="upload-drop"><Upload size={20} /><b>Arrastra una imagen o elige un archivo</b><span>PNG o JPG · Se guardara en el banco del instructor</span><input type="file" accept="image/png,image/jpeg" onChange={event => setPhoto(event.target.files?.[0] ? URL.createObjectURL(event.target.files[0]) : null)} /></label></Tabs.Content>
          </Tabs.Root>
          {missingInstructor && <div className="attention-box"><b>Falta elegir instructor</b><p>Selecciona quien aparece en esta pieza antes de iniciar el flujo.</p></div>}
          {missingPhoto && <div className="attention-box"><b>Falta una foto</b><p>Sube una imagen para continuar. Puedes guardarla como predeterminada de {instructor?.name}.</p></div>}
          <label className="check-row"><input type="checkbox" defaultChecked /> Continuar automaticamente despues de preparar</label>
          <div className="drawer-actions"><Dialog.Close className="button secondary">Cancelar</Dialog.Close><button className="button primary" disabled={missingInstructor || missingPhoto} onClick={onStart}>Iniciar flujo</button></div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
