#!/usr/bin/env python3
"""Refresh the Android version info used by the static SUAT Helper website.

The page reads ``android-latest.json`` from its own origin. That file is a
small, sanitized snapshot of the CloudBase update manifest. Keeping a
same-origin snapshot means the page can show the latest APK even though the
CloudBase storage response does not allow cross-origin browser reads.

Only the fields needed by the page are kept. In particular, release notes are
deliberately dropped: the website does not display a changelog.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import tempfile
import time
import urllib.parse
import urllib.request
from pathlib import Path

DEFAULT_SOURCE = (
    "https://636c-cloud2-d1gbjipxm9c21dd8d-1464135428.tcb.qcloud.la/"
    "SUATHelper_Android/latest.json"
)
OUTPUT = Path(__file__).resolve().parent / "android-latest.json"
MAX_MANIFEST_BYTES = 128 * 1024


def fetch_manifest(url: str) -> dict:
    """Fetch the manifest with a cache-busting query so a stale CDN copy is not reused."""
    parts = urllib.parse.urlsplit(url)
    query = urllib.parse.parse_qsl(parts.query, keep_blank_values=True)
    query.append(("_", str(time.time_ns())))
    fresh_url = urllib.parse.urlunsplit(parts._replace(query=urllib.parse.urlencode(query)))

    request = urllib.request.Request(
        fresh_url,
        headers={
            "Accept": "application/json",
            "Cache-Control": "no-cache",
            "User-Agent": "SUATHelper-Web-Refresh/1.0",
        },
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        if response.status != 200:
            raise RuntimeError(f"unexpected HTTP status {response.status}")
        body = response.read(MAX_MANIFEST_BYTES + 1)

    if len(body) > MAX_MANIFEST_BYTES:
        raise RuntimeError("update manifest is unexpectedly large")

    try:
        manifest = json.loads(body)
    except json.JSONDecodeError as error:
        raise RuntimeError(f"update manifest is not valid JSON: {error}") from error

    if not isinstance(manifest, dict):
        raise RuntimeError("update manifest is not a JSON object")
    return manifest


def build_snapshot(manifest: dict) -> dict:
    """Validate the fields the website relies on and keep only those fields."""
    if manifest.get("schema") != 1:
        raise RuntimeError("unsupported update manifest schema")

    version_code = manifest.get("versionCode")
    if not isinstance(version_code, int) or isinstance(version_code, bool) or version_code <= 0:
        raise RuntimeError("update manifest has an invalid versionCode")

    version_name = manifest.get("versionName")
    if (
        not isinstance(version_name, str)
        or not version_name.strip()
        or any(ord(character) < 32 for character in version_name)
        or len(version_name.strip()) > 64
    ):
        raise RuntimeError("update manifest has an invalid versionName")

    apk_url = manifest.get("apkUrl")
    if not isinstance(apk_url, str):
        raise RuntimeError("update manifest has an invalid apkUrl")
    parsed_url = urllib.parse.urlsplit(apk_url)
    if (
        parsed_url.scheme != "https"
        or not parsed_url.netloc
        or not parsed_url.path.lower().endswith(".apk")
        or parsed_url.query
        or parsed_url.fragment
    ):
        raise RuntimeError("update manifest has an invalid apkUrl")

    size_bytes = manifest.get("sizeBytes")
    if not isinstance(size_bytes, int) or isinstance(size_bytes, bool) or size_bytes <= 0:
        raise RuntimeError("update manifest has an invalid sizeBytes")

    return {
        "schema": 1,
        "versionCode": version_code,
        "versionName": version_name.strip(),
        "apkUrl": apk_url,
        "sizeBytes": size_bytes,
    }


def write_snapshot(output: Path, snapshot: dict) -> bool:
    """Write the snapshot atomically. Return False when it was already current."""
    text = json.dumps(snapshot, ensure_ascii=False, indent=2, sort_keys=True) + "\n"
    if output.is_file() and output.read_text(encoding="utf-8") == text:
        return False

    output.parent.mkdir(parents=True, exist_ok=True)
    descriptor, temporary_name = tempfile.mkstemp(
        dir=output.parent, prefix=".android-latest-", suffix=".tmp"
    )
    try:
        with os.fdopen(descriptor, "w", encoding="utf-8") as handle:
            handle.write(text)
            handle.flush()
            os.fsync(handle.fileno())
        os.chmod(temporary_name, 0o644)
        os.replace(temporary_name, output)
    except BaseException:
        try:
            os.unlink(temporary_name)
        except FileNotFoundError:
            pass
        raise
    return True


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", default=DEFAULT_SOURCE, help="public Android update manifest URL")
    parser.add_argument("--output", type=Path, default=OUTPUT, help="snapshot file to write")
    args = parser.parse_args()

    try:
        snapshot = build_snapshot(fetch_manifest(args.source))
        changed = write_snapshot(args.output, snapshot)
    except Exception as error:  # Keep the previous snapshot if anything is wrong.
        print(f"error: could not refresh Android version info: {error}", file=sys.stderr)
        return 1

    state = "updated" if changed else "already current"
    print(
        f"Android snapshot {state}: {snapshot['versionName']} "
        f"(versionCode {snapshot['versionCode']}) -> {args.output}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
