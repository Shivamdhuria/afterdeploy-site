"""Puts the same head, menu and footer around each page: python3 build.py"""
from hashlib import sha256
from pathlib import Path
from urllib.parse import quote
SITE = "https://shivamdhuria.github.io/afterdeploy-site/"
CLIP = '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-6 11V-11a8 8 0 0 1 16 0V15a13 13 0 0 1-26 0V-15a17 17 0 0 1 34 0V9" stroke="#8f3510" stroke-width="8"/><path d="M-6 11V-11a8 8 0 0 1 16 0V15a13 13 0 0 1-26 0V-15a17 17 0 0 1 34 0V9" stroke="#ee6b3b" stroke-width="5.4"/></g><g fill="#fff" stroke="#3a2a1c" stroke-width="1.8"><ellipse cx="-10" cy="-13" rx="9.5" ry="10.5"/><ellipse cx="11" cy="-13" rx="9.5" ry="10.5"/></g><circle cx="-9" cy="-13" r="4.6"/><circle cx="12" cy="-13" r="4.6"/><path d="M-19-27q7-8 14-3M5-30q8-5 14 3" fill="none" stroke="#1f170e" stroke-width="4.4" stroke-linecap="round"/>'
LOGO = f'<svg viewBox="-26 -39 52 72" aria-hidden="true">{CLIP}</svg>'
ICON = 'data:image/svg+xml,' + quote(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-36 -39 72 72">{CLIP}</svg>')
PAGES = {"index": ("Home", "Afterdeploy: know what your change broke", "An AI agent that learns your Android app by using it, then walks it again after every change and shows you what is different."),
         "how": ("How it works", "How Afterdeploy works", "Where each journey runs, how the agent pays in another app, and what broke and could not test mean."),
         "devices": ("Devices", "The devices of Afterdeploy", "Your primary device, apksim and emulator copies: what each one does and what you set up."),
         "agents": ("Agents", "The two agents of Afterdeploy", "Scout and verify, step by step: where the AI decides, where code decides, and where you do."),
         "start": ("Set it up", "Set up Afterdeploy", "On your own computer today, and from GitHub later. With a guide for your coding agent.")}
# Each file carries the version of all of them, so that no browser mixes an old file with a new page.
FILES = ["style.css", "draw.js", "graph.js", "scene.js", "review.js", "notebook.js", "github.js"]
V = sha256(b"".join(Path(f).read_bytes() for f in FILES)).hexdigest()[:10]
MAP = '{"imports":{' + ",".join(f'"./{f}":"./{f}?v={V}"' for f in FILES if f.endswith(".js")) + "}}"
for page, (_, title, about) in PAGES.items():
    menu = "".join(f'<a href="{"./" if p == "index" else p + ".html"}"{" aria-current=page" if p == page else ""}>{LOGO + "Afterdeploy" if p == "index" else n}</a>' for p, (n, *_) in PAGES.items())
    Path(f"{page}.html").write_text(f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{about}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{about}"><meta property="og:type" content="website"><meta property="og:url" content="{SITE}{"" if page == "index" else page + ".html"}">
<link rel="icon" href="{ICON}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,500..600,100&family=Hanken+Grotesk:wght@400..800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css?v={V}">
<script type="importmap">{MAP}</script>
</head>
<body>
<a class="skip" href="#main">Skip to the content</a>
<nav aria-label="Pages"><div class="in">{menu}</div></nav>
<main id="main">
{Path(f"pages/{page}.html").read_text()}</main>
<footer><div class="band"><div class="in"><span>Afterdeploy is made by <a href="https://github.com/Shivamdhuria">Shivam Dhuria</a></span><a href="https://github.com/Shivamdhuria/afterdeploy-site/issues/new?title=Access%20to%20Afterdeploy">Ask for access</a></div></div></footer>
<script type="module">import {{meadows}} from "./scene.js";meadows();</script>
</body>
</html>
''')
