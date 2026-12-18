import os
import json
import base64
import sqlite3
from pathlib import Path

def restore():
    payload = os.environ.get("AVA_PRIVATE_IMPORT")
    if not payload:
        return

    from open_webui.env import DATA_DIR

    data = json.loads(base64.b64decode(payload))
    db = sqlite3.connect(Path(DATA_DIR) / "webui.db")

    try:
        with db:
            for table in ("user", "auth", "model"):
                allowed = {
                    r[1] for r in db.execute(
                        f'PRAGMA table_info("{table}")'
                    )
                }

                for row in data[table]:
                    if db.execute(
                        f'SELECT 1 FROM "{table}" WHERE id=?',
                        (row["id"],)
                    ).fetchone():
                        continue

                    cols = [c for c in row if c in allowed]
                    names = ",".join(f'"{c}"' for c in cols)
                    marks = ",".join("?" for _ in cols)

                    db.execute(
                        f'INSERT INTO "{table}" ({names}) VALUES ({marks})',
                        [row[c] for c in cols]
                    )

        print("AVA administrator and models restored.")

    finally:
        db.close()
