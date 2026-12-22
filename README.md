# YouTube Automation Studio

An AI-assisted workflow that turns long-form course recordings into concise, scheduled,
YouTube-ready lessons. It combines media processing, content curation, thumbnail generation,
subtitles, publishing and a React operations dashboard.

![Dashboard](docs/dashboard.png)

## What it demonstrates

- A LangGraph workflow for ingest, curation, editing, subtitles, thumbnails and publishing.
- Google Drive and YouTube integrations with local OAuth credentials.
- Gemini-based content analysis and OpenAI image generation.
- FFmpeg media processing and a React + TypeScript control surface.
- Safe-by-default operation: API writes and intermediate-file cleanup are disabled initially.

## Workflow

```text
Google Drive recording
        |
        v
Ingest -> AI curation -> Highlights -> Subtitles -> Thumbnail -> YouTube -> Manifest
```

## Quick start

Requirements: Python 3.11+, Node.js 20+ and FFmpeg.

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -e ".[dev]"
copy .env.example .env
yta doctor
```

Frontend:

```bash
cd frontend
npm ci
npm run dev
```

The dashboard currently uses representative mock data. The Python workflow is the operational
automation; connecting both layers is part of the public roadmap.

## Private configuration

Secrets are never stored in this repository. Copy `.env.example` to `.env` and point OAuth
settings to credential files stored under `.secrets/` or elsewhere on your machine.

`YTA_DRY_RUN=true` is the default. Keep it enabled while validating a new account. Live mode can
upload and schedule content on YouTube and should only be enabled deliberately.

## Validation

```bash
yta doctor
pytest
cd frontend && npm run build
```

To test configured providers using real but strictly read-only requests:

```bash
yta smoke --live-read-only
```

## Status

This portfolio edition is being extracted from a production automation. The current focus is
portable configuration, test coverage and a clean boundary between the workflow and UI.

## License

MIT


## Interactive portfolio demo

[Open the browser demo](https://rodrigo-paz-proyectos.contactorodrigopaz.chatgpt.site/studio/). No login is needed. Open **Recibidos**, select the example recording, choose **Preparar envío**, select the sample instructor image and start the simulated flow. It uses fictional fixtures and does not access Drive or publish to YouTube.

Use hash-based routes so the demo can run on static hosting.
