import type { RecordingState, RunState } from "../domain/types";

const labels: Record<RecordingState | RunState, string> = {
  READY: "Lista",
  NEEDS_CLASSIFICATION: "Necesita clasificacion",
  NEEDS_PHOTO: "Necesita foto",
  PERMISSION_BLOCKED: "Acceso bloqueado",
  POSSIBLE_DUPLICATE: "Posible duplicado",
  IGNORED: "Ignorada",
  PROCESSING: "Procesando",
  QUEUED: "En cola",
  WAITING_FOR_INPUT: "Necesita atencion",
  SCHEDULED: "Programado privado",
  PUBLISHED: "Publicado",
  FAILED: "Error",
};

export function StatusBadge({ state }: { state: RecordingState | RunState }) {
  const tone = ["READY", "SCHEDULED", "PUBLISHED"].includes(state)
    ? "success"
    : ["NEEDS_PHOTO", "NEEDS_CLASSIFICATION", "WAITING_FOR_INPUT", "POSSIBLE_DUPLICATE"].includes(state)
      ? "warning"
      : ["PERMISSION_BLOCKED", "FAILED"].includes(state)
        ? "danger"
        : "info";

  return <span className={`status-badge ${tone}`}><i aria-hidden="true" />{labels[state]}</span>;
}
