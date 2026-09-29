from __future__ import annotations

import base64
import re
from pathlib import Path

import requests
from openai import OpenAI
from PIL import Image

from .settings import Settings


def extract_prompt_template(markdown: str) -> str:
    match = re.search(r"```text\s*(.*?)\s*```", markdown, flags=re.DOTALL)
    if not match:
        raise ValueError("The thumbnail template must contain a fenced `text` block.")
    return match.group(1)


def build_prompt(template_path: Path, replacements: dict[str, str]) -> str:
    prompt = extract_prompt_template(template_path.read_text(encoding="utf-8"))
    for placeholder, value in replacements.items():
        prompt = prompt.replace(placeholder, value)
    if any(placeholder in prompt for placeholder in replacements):
        raise ValueError("One or more thumbnail placeholders were not replaced.")
    return prompt


def _read_generated_image(response) -> bytes:
    image = response.data[0]
    if getattr(image, "b64_json", None):
        return base64.b64decode(image.b64_json)
    if getattr(image, "url", None):
        result = requests.get(image.url, timeout=60)
        result.raise_for_status()
        return result.content
    raise ValueError("OpenAI returned neither image bytes nor an image URL.")


def _save_youtube_thumbnail(image_bytes: bytes, output_path: Path) -> None:
    output_path.parent.mkdir(parents=True, exist_ok=True)
    raw_path = output_path.with_name(f"{output_path.stem}_raw{output_path.suffix}")
    raw_path.write_bytes(image_bytes)
    with Image.open(raw_path) as image:
        image.convert("RGB").resize((1280, 720), Image.Resampling.LANCZOS).save(output_path)


def generate_thumbnail(
    *,
    class_num: str,
    headline1: str,
    headline2: str,
    concept: str,
    visual_description: str,
    output_path: Path,
    settings: Settings,
    series_name: str = "COURSE SERIES",
) -> Path:
    if not settings.openai_api_key:
        raise RuntimeError("OPENAI_API_KEY is required to generate a thumbnail.")
    if not settings.reference_image or not settings.reference_image.is_file():
        raise RuntimeError("YTA_REFERENCE_IMAGE must point to a readable image.")
    if not settings.instructor_image or not settings.instructor_image.is_file():
        raise RuntimeError("YTA_INSTRUCTOR_IMAGE must point to a readable image.")

    prompt = build_prompt(
        settings.templates_dir / "prompt_thumbnail.md",
        {
            "[DIPLOMADO / SERIE]": series_name,
            "[NÚMERO]": class_num,
            "[HOOK CORTO LÍNEA 1]": headline1,
            "[HOOK CORTO LÍNEA 2]": headline2,
            "[CONCEPTO TÉCNICO CORTO]": concept,
            "[DESCRIBE SIMPLE VISUAL]": visual_description,
        },
    )

    client = OpenAI(api_key=settings.openai_api_key)
    with settings.reference_image.open("rb") as style_ref, settings.instructor_image.open(
        "rb"
    ) as instructor_ref:
        response = client.images.edit(
            model="gpt-image-2",
            image=[style_ref, instructor_ref],
            prompt=prompt,
            size="1792x1024",
            quality="high",
            n=1,
        )

    _save_youtube_thumbnail(_read_generated_image(response), output_path)
    return output_path

