import type { Connection, Course, Instructor, PipelineRun, Recording } from "../domain/types";

const poster = import.meta.env.BASE_URL + "favicon.svg";
export const assets = {
  alternatePhoto: poster,
  flutterThumb: poster,
  formalPhoto: poster,
  rodrigoPhoto: poster,
  sqlThumb: poster,
  sqlTwoThumb: poster,
};

export const instructors: Instructor[] = [{
  id: "docente-demo", name: "Docente de ejemplo", email: "docente@example.org",
  photo: null, photoBank: [poster], courseIds: ["sql-demo"], active: true,
}];

export const courses: Course[] = [{
  id: "sql-demo", title: "SQL práctico", type: "PLAYLIST", instructorId: "docente-demo",
  aliases: ["SQL"], sourceAccount: "aula@example.org", schedule: null,
  photo: null, inheritInstructorPhoto: false, episodeCount: 3, publishedCount: 1,
}];

const exampleRecording: Recording = {
  id: "grabacion-01", title: "SQL · Agrupaciones y filtros", duration: "52:10",
  receivedAt: "2026-12-22T16:00:00Z", sourceAccount: "aula@example.org",
  sourceAvatar: null, thumbnail: poster, state: "READY",
  suggestedInstructorId: "docente-demo", suggestedCourseId: "sql-demo", confidence: 0.96,
};
export const recordings: Recording[] = [
  exampleRecording,
  { ...exampleRecording, id: "grabacion-02", title: "SQL · Relaciones y JOIN",
    state: "NEEDS_CLASSIFICATION", suggestedCourseId: null, confidence: null },
];

export const runs: PipelineRun[] = [{
  id: "exec-demo", title: "SQL · Conteos por sede", contentType: "PLAYLIST",
  courseId: "sql-demo", instructorId: "docente-demo", thumbnail: poster,
  state: "WAITING_FOR_INPUT", stage: "Revisión de miniatura", progress: 72,
  requiresAttention: "Validar miniatura de ejemplo",
  events: [
    { id: "e1", time: "10:02", message: "Grabación de ejemplo recibida" },
    { id: "e2", time: "10:04", message: "Fragmentos y subtítulos de ejemplo listos" },
    { id: "e3", time: "10:05", message: "Esperando revisión de miniatura", current: true },
  ],
}];

export const connections: Connection[] = [{
  id: "conexion-demo", email: "aula@example.org", services: "Drive y YouTube (simulados)",
  status: "ACTIVE", lastSync: "2026-12-22T16:00:00Z", photo: null,
}];
