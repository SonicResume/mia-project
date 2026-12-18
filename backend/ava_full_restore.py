import os
import hashlib
import tarfile
import sqlite3
import tempfile
import shutil
import urllib.request
from pathlib import Path

url = os.environ.get("AVA_MIGRATION_URL")
token = os.environ.get("AVA_MIGRATION_TOKEN")
expected = os.environ.get("AVA_MIGRATION_SHA256")

if not url and not token:
    raise SystemExit(0)

if not all((url, token, expected)):
    raise RuntimeError("Incomplete migration configuration")

if url != "https://mia-api.justiceoncall.ca/ava-private-migration":
    raise RuntimeError("Unexpected migration URL")

data = Path(os.environ.get(
    "DATA_DIR", "/app/backend/data"
)).resolve()

data.mkdir(parents=True, exist_ok=True)

marker = data / ".ava-full-restored"

if marker.exists():
    print("AVA workspace already restored.")
    raise SystemExit(0)

with tempfile.TemporaryDirectory(dir=data.parent) as tmp:
    stage = Path(tmp)
    archive = stage / "workspace.tar.gz"
    extracted = stage / "extracted"
    extracted.mkdir()

    request = urllib.request.Request(
        url, headers={"Authorization": "Bearer " + token}
    )

    digest = hashlib.sha256()

    print("Downloading complete AVA workspace...", flush=True)

    request.add_header("User-Agent", "AVA-Workspace/1.0")
    with urllib.request.urlopen(request, timeout=120) as response:
        with archive.open("wb") as output:
            while chunk := response.read(1024 * 1024):
                digest.update(chunk)
                output.write(chunk)

    if digest.hexdigest() != expected:
        raise RuntimeError("Migration checksum mismatch")

    with tarfile.open(archive, "r:gz") as bundle:
        for member in bundle.getmembers():
            path = Path(member.name)

            if (
                path.is_absolute()
                or ".." in path.parts
                or not path.parts
                or path.parts[0] not in
                    {"webui.db", "uploads", "vector_db"}
                or not (member.isfile() or member.isdir())
            ):
                raise RuntimeError("Unsafe archive member")

        bundle.extractall(extracted)

    db = extracted / "webui.db"

    with sqlite3.connect(db) as connection:
        assert connection.execute(
            "PRAGMA integrity_check"
        ).fetchone()[0] == "ok"

        for table in ("user", "model", "tool", "knowledge", "file"):
            count = connection.execute(
                f'SELECT COUNT(*) FROM "{table}"'
            ).fetchone()[0]
            print(f"{table}: {count}", flush=True)

    backup = data / ".before-full-restore"
    backup.mkdir(exist_ok=True)

    for name in ("webui.db", "webui.db-wal", "webui.db-shm",
                 "uploads", "vector_db"):
        current = data / name
        if current.exists():
            destination = backup / name
            if destination.exists():
                raise RuntimeError("Existing restoration backup")
            shutil.move(str(current), str(destination))

    try:
        for name in ("webui.db", "uploads", "vector_db"):
            source = extracted / name
            if source.exists():
                shutil.move(str(source), str(data / name))

        marker.write_text(expected)

    except Exception:
        for name in ("webui.db", "uploads", "vector_db"):
            current = data / name
            if current.is_dir():
                shutil.rmtree(current)
            elif current.exists():
                current.unlink()

        for item in backup.iterdir():
            shutil.move(str(item), str(data / item.name))
        raise

print("COMPLETE AVA WORKSPACE RESTORED", flush=True)
