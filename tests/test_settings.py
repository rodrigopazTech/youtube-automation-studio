from pathlib import Path

from youtube_automation.settings import PROJECT_ROOT, _as_bool, _resolve_path


def test_relative_paths_resolve_from_project_root() -> None:
    assert _resolve_path("examples/course.example.json", Path("unused")) == (
        PROJECT_ROOT / "examples" / "course.example.json"
    ).resolve()


def test_boolean_environment_values(monkeypatch) -> None:
    monkeypatch.setenv("YTA_TEST_FLAG", "yes")
    assert _as_bool("YTA_TEST_FLAG", False) is True

