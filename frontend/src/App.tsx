import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { CalendarPage } from "./pages/CalendarPage";
import { ConnectionsPage } from "./pages/ConnectionsPage";
import { CourseDetailPage } from "./pages/CourseDetailPage";
import { DashboardPage } from "./pages/DashboardPage";
import { HistoryPage } from "./pages/HistoryPage";
import { InboxPage } from "./pages/InboxPage";
import { PreferencesPage } from "./pages/PreferencesPage";
import { TeamPage } from "./pages/TeamPage";
import { WorkflowsPage } from "./pages/WorkflowsPage";

export function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="recibidos" element={<InboxPage />} />
        <Route path="flujos" element={<WorkflowsPage />} />
        <Route path="calendario" element={<CalendarPage />} />
        <Route path="calendario/historial" element={<HistoryPage />} />
        <Route path="equipo" element={<TeamPage />} />
        <Route path="cursos/:courseId" element={<CourseDetailPage />} />
        <Route path="vinculacion" element={<ConnectionsPage />} />
        <Route path="preferencias" element={<PreferencesPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
