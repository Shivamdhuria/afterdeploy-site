"""Puts the same head, menu and footer around each page: python3 build.py"""
from pathlib import Path
SITE = "https://shivamdhuria.github.io/afterdeploy-site/"
LOGO = '<svg viewBox="-30 -40 60 70" aria-hidden="true"><path d="M2-25q2-13 13-13q0 12-13 13" fill="#5f9244"/><circle r="26" fill="#ee6b3b"/><g fill="#fff"><circle cx="-9" cy="-5" r="7.5"/><circle cx="9" cy="-5" r="7.5"/></g><circle cx="-8" cy="-5" r="3.2"/><circle cx="10" cy="-5" r="3.2"/><path d="M-9 9Q0 18 9 9" fill="none" stroke="#1f170e" stroke-width="4" stroke-linecap="round"/></svg>'
PAGES = {"index": ("Home", "Afterdeploy: know what your change broke", "An AI agent that learns your Android app by using it, then walks it again after every change and shows you what is different."),
         "how": ("How it works", "How Afterdeploy works", "Where each journey runs, how the agent pays in another app, and what broke and could not test mean."),
         "devices": ("Devices", "The devices of Afterdeploy", "Your primary device, apksim and emulator copies: what each one does and what you set up."),
         "agents": ("Agents", "The two agents of Afterdeploy", "Scout and verify, step by step: where the AI decides, where code decides, and where you do."),
         "start": ("Set it up", "Set up Afterdeploy", "On your own computer today, and from GitHub later. With a guide for your coding agent.")}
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
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%23ee6b3b'/%3E%3Ccircle cx='11' cy='14' r='3' fill='%231f170e'/%3E%3Ccircle cx='21' cy='14' r='3' fill='%231f170e'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,500..600,100&family=Hanken+Grotesk:wght@400..800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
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
