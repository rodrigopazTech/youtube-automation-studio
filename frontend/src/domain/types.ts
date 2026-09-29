export type RecordingState =
  | "READY"
  | "NEEDS_CLASSIFICATION"
  | "NEEDS_PHOTO"
  | "PERMISSION_BLOCKED"
  | "POSSIBLE_DUPLICATE"
  | "IGNORED";

export type RunState =
  | "PROCESSING"
  | "QUEUED"
  | "WAITING_FOR_INPUT"
  | "SCHEDULED"
  | "PUBLISHED"
  | "FAILED";

export type ContentType = "PLAYLIST" | "STANDALONE";

export interface Instructor {
  id: string;
  name: string;
  email: string;
  photo: string | null;
  photoBank: string[];
  courseIds: string[];
  active: boolean;
}

export interface Course {
  id: string;
  title: string;
  type: ContentType;
  instructorId: string | null;
  aliases: string[];
  sourceAccount: string;
  schedule: string | null;
  photo: string | null;
  inheritInstructorPhoto: boolean;
  episodeCount: number;
  publishedCount: number;
}

export interface Recording {
  id: string;
  title: string;
  duration: string;
  receivedAt: string;
  sourceAccount: string;
  sourceAvatar: string | null;
  thumbnail: string | null;
  state: RecordingState;
  suggestedInstructorId: string | null;
  suggestedCourseId: string | null;
  confidence: number | null;
  issue?: string;
}

export interface PipelineEvent {
  id: string;
  time: string;
  message: string;
  current?: boolean;
}

export interface PipelineRun {
  id: string;
  title: string;
  contentType: ContentType;
  courseId: string | null;
  instructorId: string | null;
  thumbnail: string | null;
  state: RunState;
  stage: string;
  progress: number;
  queuePosition?: number;
  scheduledFor?: string;
  requiresAttention?: string;
  events: PipelineEvent[];
}

export interface Connection {
  id: string;
  email: string;
  services: string;
  status: "ACTIVE" | "REAUTH_REQUIRED" | "PERMISSION_WARNING";
  lastSync: string;
  photo: string | null;
}
