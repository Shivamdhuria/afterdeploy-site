"""Puts the same head, menu and footer around each page: python3 build.py"""
from pathlib import Path
SITE = "https://shivamdhuria.github.io/afterdeploy-site/"
PAGES = {"index": ("Home", "Afterdeploy: know what your change broke", "An AI agent that learns your Android app by using it, then walks it again after every change and shows you what is different."),
         "how": ("How it works", "How Afterdeploy works", "Where each journey runs, how the agent pays in another app, and what broke and could not test mean."),
         "start": ("Get started", "Get started with Afterdeploy", "From naming your screens to checking your first change.")}
for page, (_, title, about) in PAGES.items():
    menu = "".join(f'<a href="{"./" if p == "index" else p + ".html"}"{" aria-current=page" if p == page else ""}>{"Afterdeploy" if p == "index" else n}</a>' for p, (n, *_) in PAGES.items())
    Path(f"{page}.html").write_text(f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{about}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{about}"><meta property="og:type" content="website"><meta property="og:url" content="{SITE}{"" if page == "index" else page + ".html"}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2313242e'/%3E%3Cpath d='M6 23C10 9 16 25 25 9' fill='none' stroke='%23ff5fb0' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Overpass:wght@400;600;800&family=Overpass+Mono&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body>
<a class="skip" href="#main">Skip to the content</a>
<nav aria-label="Pages"><div class="in">{menu}</div></nav>
<main id="main">
{Path(f"pages/{page}.html").read_text()}</main>
<footer><div class="band"><div class="in"><span>Afterdeploy is made by <a href="https://github.com/Shivamdhuria">Shivam Dhuria</a></span><a href="https://github.com/Shivamdhuria/afterdeploy-site/issues/new?title=Access%20to%20Afterdeploy">Ask for access</a></div></div></footer>
</body>
</html>
''')
