# The Afterdeploy website

https://shivamdhuria.github.io/afterdeploy-site/

Plain HTML, CSS and a few small scripts. The words are in `pages/`, the drawings in `draw.js`, `scene.js` and `graph.js`, and the page to try in `review.js`.

```sh
python3 build.py                 # puts the menu and the footer around each page
python3 -m http.server 8123      # then open http://localhost:8123
```

A push to `main` publishes it.

`afterdeploy-labels.md` is a copy of `afterdeploy/guides/label.md` in the code repository. Copy it again when that one changes.
