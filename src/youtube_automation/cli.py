from __future__ import annotations

import argparse

from .doctor import checks_as_json, run_doctor
from .settings import get_settings
from .smoke import run_read_only_smoke


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="yta", description="YouTube Automation Studio")
    subparsers = parser.add_subparsers(dest="command", required=True)
    doctor = subparsers.add_parser("doctor", help="Validate local configuration without API writes")
    doctor.add_argument("--json", action="store_true", help="Print machine-readable output")
    smoke = subparsers.add_parser("smoke", help="Run real, read-only provider requests")
    smoke.add_argument(
        "--live-read-only",
        action="store_true",
        help="Required acknowledgement that real provider APIs will be contacted",
    )
    return parser


def main() -> int:
    args = build_parser().parse_args()
    if args.command == "doctor":
        checks = run_doctor(get_settings())
        if args.json:
            print(checks_as_json(checks))
        else:
            for check in checks:
                marker = "OK" if check.ok else "--"
                print(f"[{marker}] {check.name}: {check.detail}")
        return 0 if all(check.ok for check in checks) else 1
    if args.command == "smoke":
        if not args.live_read_only:
            print("Refusing to contact providers without --live-read-only.")
            return 2
        results = run_read_only_smoke(get_settings())
        for result in results:
            marker = "OK" if result.ok else "FAIL"
            print(f"[{marker}] {result.service}: {result.detail}")
        return 0 if all(result.ok for result in results) else 1
    return 2


if __name__ == "__main__":
    raise SystemExit(main())

