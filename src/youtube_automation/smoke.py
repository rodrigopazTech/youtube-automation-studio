from __future__ import annotations

import subprocess
from dataclasses import dataclass

from google import genai
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build
from openai import OpenAI

from .doctor import DRIVE_SCOPES, YOUTUBE_SCOPES
from .settings import Settings


@dataclass(frozen=True)
class SmokeResult:
    service: str
    ok: bool
    detail: str


def _run(name: str, operation) -> SmokeResult:
    try:
        operation()
    except Exception as exc:  # Provider SDKs expose different exception families.
        return SmokeResult(name, False, f"{type(exc).__name__}: {str(exc)[:160]}")
    return SmokeResult(name, True, "read-only request succeeded")


def run_read_only_smoke(settings: Settings) -> list[SmokeResult]:
    """Contact configured services without uploading, changing or deleting remote data."""

    def openai_check() -> None:
        if not settings.openai_api_key:
            raise RuntimeError("OPENAI_API_KEY is missing")
        next(iter(OpenAI(api_key=settings.openai_api_key).models.list()))

    def gemini_check() -> None:
        if not settings.gemini_api_key:
            raise RuntimeError("GEMINI_API_KEY is missing")
        client = genai.Client(api_key=settings.gemini_api_key)
        next(iter(client.models.list()))

    def youtube_check() -> None:
        credentials = Credentials.from_authorized_user_file(
            str(settings.youtube_token_file), list(YOUTUBE_SCOPES)
        )
        build("youtube", "v3", credentials=credentials, cache_discovery=False).channels().list(
            part="id", mine=True, maxResults=1
        ).execute()

    def drive_check() -> None:
        credentials = Credentials.from_authorized_user_file(
            str(settings.drive_token_file), list(DRIVE_SCOPES)
        )
        build("drive", "v3", credentials=credentials, cache_discovery=False).files().list(
            pageSize=1, fields="files(id)"
        ).execute()

    def ffmpeg_check() -> None:
        subprocess.run(
            [settings.ffmpeg_path, "-version"],
            check=True,
            capture_output=True,
            timeout=15,
        )

    return [
        _run("OpenAI", openai_check),
        _run("Gemini", gemini_check),
        _run("YouTube", youtube_check),
        _run("Google Drive", drive_check),
        _run("FFmpeg", ffmpeg_check),
    ]

