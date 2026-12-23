"""Public portfolio content API + admin writes + file uploads.

Reads are public. Writes need the admin key only when ADMIN_PASSWORD is set in
the environment (server/.env); otherwise /admin is open, as chosen by the owner.
"""

from __future__ import annotations

import hmac
import json
import os
import re
import threading
import time
import uuid
from pathlib import Path
from typing import Any

from fastapi import APIRouter, Depends, File, Header, HTTPException, UploadFile
from fastapi.responses import FileResponse

router = APIRouter(prefix="/api/site")

_DIR = Path(__file__).resolve().parent
_DATA = _DIR / "portfolio_data.json"
_UPLOADS = _DIR / "uploads"
_UPLOADS.mkdir(exist_ok=True)
_LOCK = threading.Lock()

COLLECTIONS = {"projects", "certificates", "experience", "messages"}
IMAGE_EXT = {"png", "jpg", "jpeg", "webp", "gif"}
ALLOWED_EXT = IMAGE_EXT | {"pdf"}
MAX_UPLOAD = 15 * 1024 * 1024

_DEFAULTS: dict[str, Any] = {
    "settings": {"email": "workaryan599@gmail.com", "github": "", "linkedin": "", "location": "", "photo": "", "resume": ""},
    "projects": [
        {
            "id": "placeholder-project",
            "placeholder": True,
            "title": "Your first project goes here",
            "category": "AI / ML",
            "description": "Placeholder card. Open /admin to replace it with a real project: add a description, tags, a GitHub link, a live demo URL and a cover image.",
            "tags": ["Python"],
            "github": "",
            "demo": "",
            "image": "",
        }
    ],
    "certificates": [
        {
            "id": "placeholder-certificate",
            "placeholder": True,
            "title": "Certificate title",
            "issuer": "Issuing organisation",
            "issueDate": "",
            "credentialId": "",
            "verifyUrl": "",
            "file": "",
            "fileType": "",
        }
    ],
    "experience": [
        {
            "id": "placeholder-experience",
            "placeholder": True,
            "type": "Internship",
            "title": "Role or achievement title",
            "org": "Organisation",
            "start": "",
            "end": "",
            "description": "Placeholder entry. Add internships, hackathons, workshops and achievements from /admin.",
            "link": "",
        }
    ],
    "messages": [],
}


def _load() -> dict[str, Any]:
    if _DATA.is_file():
        try:
            data = json.loads(_DATA.read_text(encoding="utf-8"))
            for k, v in _DEFAULTS.items():
                data.setdefault(k, v)
            return data
        except ValueError:
            pass
    return json.loads(json.dumps(_DEFAULTS))


def _save(data: dict[str, Any]) -> None:
    tmp = _DATA.with_suffix(".tmp")
    tmp.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    tmp.replace(_DATA)


def admin(x_admin_key: str | None = Header(default=None)) -> None:
    pw = os.environ.get("ADMIN_PASSWORD", "")
    if pw and not hmac.compare_digest((x_admin_key or "").encode(), pw.encode()):
        raise HTTPException(401, "admin password required")


def _clean(body: dict[str, Any]) -> dict[str, Any]:
    out: dict[str, Any] = {}
    for k, v in body.items():
        if k in ("id", "_created"):
            continue
        if isinstance(v, str):
            limit = 20000 if k == "readme" else 4000
            out[str(k)[:40]] = v[:limit]
        elif isinstance(v, list):
            out[str(k)[:40]] = [str(x)[:60] for x in v][:30]
        elif isinstance(v, (bool, int, float)) or v is None:
            out[str(k)[:40]] = v
    return out


@router.get("/auth")
def auth_status() -> dict[str, bool]:
    return {"protected": bool(os.environ.get("ADMIN_PASSWORD", ""))}


@router.get("/settings")
def get_settings() -> dict[str, Any]:
    with _LOCK:
        return _load()["settings"]


@router.put("/settings", dependencies=[Depends(admin)])
def put_settings(body: dict[str, Any]) -> dict[str, Any]:
    with _LOCK:
        data = _load()
        data["settings"] = {k: str(v)[:300] for k, v in body.items() if k in _DEFAULTS["settings"]}
        _save(data)
        return data["settings"]


@router.post("/upload", dependencies=[Depends(admin)])
async def upload(file: UploadFile = File(...)) -> dict[str, str]:
    ext = (file.filename or "").rsplit(".", 1)[-1].lower() if "." in (file.filename or "") else ""
    if ext not in ALLOWED_EXT:
        raise HTTPException(400, "Only PNG, JPG, WEBP, GIF or PDF files are allowed")
    content = await file.read(MAX_UPLOAD + 1)
    if len(content) > MAX_UPLOAD:
        raise HTTPException(413, "File is larger than 15 MB")
    name = f"{uuid.uuid4().hex}.{ext}"
    (_UPLOADS / name).write_bytes(content)
    return {"url": f"/api/site/files/{name}", "kind": "pdf" if ext == "pdf" else "image"}


@router.get("/files/{name}")
def get_file(name: str):
    if not re.fullmatch(r"[a-f0-9]{32}\.[a-z]{3,4}", name):
        raise HTTPException(404, "not found")
    path = _UPLOADS / name
    if not path.is_file():
        raise HTTPException(404, "not found")
    return FileResponse(path, headers={"Cache-Control": "public, max-age=86400"})


@router.post("/contact")
def contact(body: dict[str, Any]) -> dict[str, bool]:
    if body.get("website"):
        return {"ok": True}
    name = str(body.get("name", "")).strip()[:120]
    email = str(body.get("email", "")).strip()[:160]
    message = str(body.get("message", "")).strip()[:3000]
    if not name or not message or not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
        raise HTTPException(400, "Please fill in your name, a valid email and a message")
    with _LOCK:
        data = _load()
        data["messages"].insert(
            0, {"id": uuid.uuid4().hex[:12], "name": name, "email": email, "message": message, "_created": int(time.time())}
        )
        data["messages"] = data["messages"][:500]
        _save(data)
    return {"ok": True}


@router.get("/{col}")
def list_items(col: str, x_admin_key: str | None = Header(default=None)) -> list[dict[str, Any]]:
    if col not in COLLECTIONS:
        raise HTTPException(404, "unknown collection")
    if col == "messages":
        admin(x_admin_key)
    with _LOCK:
        return _load()[col]


@router.post("/{col}", status_code=201, dependencies=[Depends(admin)])
def create_item(col: str, body: dict[str, Any]) -> dict[str, Any]:
    if col not in COLLECTIONS - {"messages"}:
        raise HTTPException(404, "unknown collection")
    item = {**_clean(body), "id": uuid.uuid4().hex[:12], "_created": int(time.time())}
    with _LOCK:
        data = _load()
        data[col].insert(0, item)
        _save(data)
    return item


@router.put("/{col}/{item_id}", dependencies=[Depends(admin)])
def update_item(col: str, item_id: str, body: dict[str, Any]) -> dict[str, Any]:
    if col not in COLLECTIONS - {"messages"}:
        raise HTTPException(404, "unknown collection")
    with _LOCK:
        data = _load()
        for i, it in enumerate(data[col]):
            if it["id"] == item_id:
                new = {**_clean(body), "id": item_id, "_created": it.get("_created", 0)}
                data[col][i] = new
                _save(data)
                return new
    raise HTTPException(404, "not found")


@router.delete("/{col}/{item_id}", status_code=204, dependencies=[Depends(admin)])
def delete_item(col: str, item_id: str) -> None:
    if col not in COLLECTIONS:
        raise HTTPException(404, "unknown collection")
    with _LOCK:
        data = _load()
        data[col] = [it for it in data[col] if it["id"] != item_id]
        _save(data)
