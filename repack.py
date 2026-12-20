#!/usr/bin/env python3
"""Rebuild the embedded STATIC map inside site/_worker.js from the files on disk.

Keep HTML and the service worker in the edge bundle for aliases and response
headers. Generate an allowlist for versioned scripts, styles, fonts, and media
that Cloudflare Pages serves from its native asset CDN.

Usage:
    python3 repack.py [site_dir]

It rewrites <site_dir>/_worker.js in place and prints a summary of what changed.
"""
import base64
import json
import os
import re
import sys

MIME = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".webmanifest": "application/manifest+json",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".svg": "image/svg+xml",
    ".mp4": "video/mp4",
    ".woff2": "font/woff2",
    ".txt": "text/plain; charset=utf-8",
}

SKIP = {"_worker.js"}
CDN_ROOT = {"/app.js", "/admin.js", "/admin-pwa.js", "/style.css"}


def is_cdn_asset(path):
    return path in CDN_ROOT or path.startswith(("/img/", "/vendor/"))


def bump_versions(site):
    """Content-hash the ?v= query on js/css links so a deploy can never ship new
    markup against a stale cached bundle (or vice versa)."""
    import hashlib
    changed = []
    pat = re.compile(r'((?:src|href)="[^"]*?\.(?:js|css))\?v=([0-9A-Za-z]+)')
    for name in ("index.html", "admin.html"):
        path = os.path.join(site, name)
        if not os.path.exists(path):
            continue
        html = open(path, encoding="utf-8").read()

        def repl(m):
            asset = m.group(1).split('"', 1)[1].lstrip("/")
            full = os.path.join(site, asset)
            if not os.path.exists(full):
                return m.group(0)
            h = hashlib.sha256(open(full, "rb").read()).hexdigest()[:10]
            return m.group(1) + "?v=" + h

        out = pat.sub(repl, html)
        if out != html:
            open(path, "w", encoding="utf-8").write(out)
            changed.append(name)
    return changed


def entries(site):
    out, cdn = {}, []
    for root, _dirs, files in os.walk(site):
        for name in files:
            if name in SKIP or name.endswith(".bak") or name.endswith(".map"):
                continue
            full = os.path.join(root, name)
            rel = "/" + os.path.relpath(full, site).replace(os.sep, "/")
            ext = os.path.splitext(name)[1].lower()
            mime = MIME.get(ext)
            if not mime:
                print("skip (unknown type):", rel)
                continue
            if is_cdn_asset(rel):
                cdn.append(rel)
                continue
            with open(full, "rb") as fh:
                data = fh.read()
            out[rel] = (mime, base64.b64encode(data).decode("ascii"))
    return out, sorted(cdn)


def main():
    site = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "site")
    worker = os.path.join(site, "_worker.js")
    src = open(worker, encoding="utf-8").read()

    start = src.find("var STATIC = {")
    if start < 0:
        sys.exit("STATIC map not found in _worker.js")
    end = src.find("\n};", start)
    if end < 0:
        sys.exit("STATIC map end not found")

    old = src[start:end + 3]
    old_keys = set(re.findall(r'^\s*"([^"]+)":', old, re.M))

    bumped = bump_versions(site)
    if bumped:
        print("version bump:", ", ".join(bumped))
    files, cdn = entries(site)
    lines = ["var STATIC = {"]
    for rel in sorted(files):
        mime, b64 = files[rel]
        lines.append('  "%s": { "t": "%s", "b": "%s" },' % (rel, mime, b64))
    block = "\n".join(lines).rstrip(",") + "\n};"

    tail = re.sub(r"^\nvar CDN_ASSETS = new Set\(.*?\);", "", src[end + 3:], count=1)
    new = src[:start] + block + "\nvar CDN_ASSETS = new Set(" + json.dumps(cdn, separators=(",", ":")) + ");" + tail
    open(worker, "w", encoding="utf-8").write(new)

    added = sorted(set(files) - old_keys)
    removed = sorted(old_keys - set(files))
    print("worker bytes: %d -> %d" % (len(src), len(new)))
    print("files embedded: %d, on Pages assets: %d" % (len(files), len(cdn)))
    if added:
        print("added:", ", ".join(added))
    if removed:
        print("removed:", ", ".join(removed))


if __name__ == "__main__":
    main()
