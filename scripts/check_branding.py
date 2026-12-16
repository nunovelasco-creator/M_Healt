#!/usr/bin/env python3
import hashlib, json, subprocess
from pathlib import Path
app=Path("apps/car_vitals")
s=json.loads((app/"app.json").read_text())
assert s["id"]=="car_vitals" and s["title"]=="M_HEALT"
assert s["screens"][0]["title"]=="M_HEALT"
assert s["texts"]["zh-CN"]["title"]=="M_HEALT"
assert subprocess.check_output(["git","hash-object",str(app/"icon.png")],text=True).strip()=="5a335956594317807ee58fa7d941868ba8b7e4a4"
assert (app/"icon.png").read_bytes().startswith(b"\x89PNG\r\n\x1a\n")
