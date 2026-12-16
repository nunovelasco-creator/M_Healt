#!/usr/bin/env python3
import hashlib, json, subprocess
from pathlib import Path
app=Path("apps/car_vitals")
s=json.loads((app/"app.json").read_text())
assert s["id"]=="car_vitals" and s["title"]=="M_HEALT"
assert s["screens"][0]["title"]=="M_HEALT"
assert s["texts"]["zh-CN"]["title"]=="M_HEALT"
assert subprocess.check_output(["git","hash-object",str(app/"icon.png")],text=True).strip()=="db1c39a3426f133f984eef5564b2980845b65403"
assert (app/"icon.png").read_bytes().startswith(b"\x89PNG\r\n\x1a\n")
