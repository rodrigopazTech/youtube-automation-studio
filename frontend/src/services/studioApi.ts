import type { Connection, Course, Instructor, PipelineRun, Recording } from "../domain/types";
import { connections, courses, instructors, recordings, runs } from "../data/mock";

export interface DispatchInput {
  recordingId: string;
  mode: "AUTOMATIC" | "PREPARE_WITH_ADJUSTMENTS";
  instructorId?: string;
  courseId?: string;
  photoId?: string;
  reviewPolicy?: "AUTOPILOT" | "REVIEW_THUMBNAIL";
}

export interface StudioApi {
  listRecordings(): Promise<Recording[]>;
  listRuns(): Promise<PipelineRun[]>;
  listInstructors(): Promise<Instructor[]>;
  listCourses(): Promise<Course[]>;
  listConnections(): Promise<Connection[]>;
  dispatchRecording(input: DispatchInput): Promise<{ runId: string }>;
}

export const mockStudioApi: StudioApi = {
  async listRecordings() { return recordings; },
  async listRuns() { return runs; },
  async listInstructors() { return instructors; },
  async listCourses() { return courses; },
  async listConnections() { return connections; },
  async dispatchRecording(input) { return { runId: `mock-${input.recordingId}` }; },
};

// Replace this export with the FastAPI adapter when the backend contract is available.
export const studioApi = mockStudioApi;
