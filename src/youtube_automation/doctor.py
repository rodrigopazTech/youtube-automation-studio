from __future__ import annotations

import json
from dataclasses import asdict, dataclass

from google.oauth2.credentials import Credentials

from .settings import Settings, executable_available

YOUTUBE_SCOPES = (
    "https://www.googleapis.com/auth/youtube.upload",
    "https://www.googleapis.com/auth/youtube.force-ssl",
    "https://www.googleapis.com/auth/youtube",
)
DRIVE_SCOPES = ("https://www.googleapis.com/auth/drive.readonly",)


@dataclass(frozen=True)
class Check:
    name: str
    ok: bool
    detail: str


def _credential_check(name: str, path, scopes: tuple[str, ...]) -> Check:
    if not path.is_file():
        return Check(name, False, f"not found: {path}")
    try:
        Credentials.from_authorized_user_file(str(path), list(scopes))
    except (OSError, ValueError, json.JSONDecodeError) as exc:
        return Check(name, False, f"invalid credential file: {type(exc).__name__}")
    return Check(name, True, "credential file is readable (token value hidden)")


def run_doctor(settings: Settings) -> list[Check]:
    return [
        Check("safe mode", settings.dry_run, "dry-run enabled" if settings.dry_run else "LIVE writes enabled"),
        Check("OpenAI key", bool(settings.openai_api_key), "configured" if settings.openai_api_key else "missing"),
        Check("Gemini key", bool(settings.gemini_api_key), "configured" if settings.gemini_api_key else "missing"),
        Check(
            "FFmpeg",
            executable_available(settings.ffmpeg_path),
            settings.ffmpeg_path,
        ),
        Check(
            "course metadata",
            settings.course_metadata_file.is_file(),
            str(settings.course_metadata_file),
        ),
        _credential_check("YouTube OAuth", settings.youtube_token_file, YOUTUBE_SCOPES),
        _credential_check("Drive OAuth", settings.drive_token_file, DRIVE_SCOPES),
    ]


def checks_as_json(checks: list[Check]) -> str:
    return json.dumps([asdict(check) for check in checks], indent=2)

