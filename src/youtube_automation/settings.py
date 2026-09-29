from __future__ import annotations

import os
import shutil
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path

from dotenv import load_dotenv

PROJECT_ROOT = Path(__file__).resolve().parents[2]


def _resolve_path(value: str | None, default: Path) -> Path:
    path = Path(value).expanduser() if value else default
    if not path.is_absolute():
        path = PROJECT_ROOT / path
    return path.resolve()


def _as_bool(name: str, default: bool) -> bool:
    value = os.getenv(name)
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "on"}


@dataclass(frozen=True)
class Settings:
    project_root: Path
    data_dir: Path
    output_dir: Path
    templates_dir: Path
    course_metadata_file: Path
    youtube_token_file: Path
    drive_token_file: Path
    instructor_image: Path | None
    reference_image: Path | None
    ffmpeg_path: str
    openai_api_key: str | None
    gemini_api_key: str | None
    dry_run: bool
    cleanup_intermediates: bool

    @property
    def ffprobe_path(self) -> str:
        ffmpeg = Path(self.ffmpeg_path)
        if ffmpeg.name.lower() in {"ffmpeg", "ffmpeg.exe"}:
            sibling = ffmpeg.with_name("ffprobe.exe" if ffmpeg.suffix else "ffprobe")
            if sibling.exists():
                return str(sibling)
        return "ffprobe"


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    load_dotenv(PROJECT_ROOT / ".env", override=False)

    data_dir = _resolve_path(os.getenv("YTA_DATA_DIR"), PROJECT_ROOT / "data")
    output_dir = _resolve_path(os.getenv("YTA_OUTPUT_DIR"), PROJECT_ROOT / "output")
    credentials_dir = PROJECT_ROOT / ".secrets"

    instructor = os.getenv("YTA_INSTRUCTOR_IMAGE")
    reference = os.getenv("YTA_REFERENCE_IMAGE")
    ffmpeg = os.getenv("FFMPEG_PATH", "ffmpeg")

    return Settings(
        project_root=PROJECT_ROOT,
        data_dir=data_dir,
        output_dir=output_dir,
        templates_dir=PROJECT_ROOT / "templates",
        course_metadata_file=_resolve_path(
            os.getenv("YTA_COURSE_METADATA_FILE"),
            PROJECT_ROOT / "examples" / "course.example.json",
        ),
        youtube_token_file=_resolve_path(
            os.getenv("YTA_YOUTUBE_TOKEN_FILE"), credentials_dir / "youtube-token.json"
        ),
        drive_token_file=_resolve_path(
            os.getenv("YTA_DRIVE_TOKEN_FILE"), credentials_dir / "drive-token.json"
        ),
        instructor_image=_resolve_path(instructor, data_dir / "instructor.png") if instructor else None,
        reference_image=_resolve_path(reference, data_dir / "reference.png") if reference else None,
        ffmpeg_path=ffmpeg,
        openai_api_key=os.getenv("OPENAI_API_KEY"),
        gemini_api_key=os.getenv("GEMINI_API_KEY"),
        dry_run=_as_bool("YTA_DRY_RUN", True),
        cleanup_intermediates=_as_bool("YTA_CLEANUP_INTERMEDIATES", False),
    )


def executable_available(command: str) -> bool:
    path = Path(command)
    return path.is_file() if path.parent != Path(".") else shutil.which(command) is not None

