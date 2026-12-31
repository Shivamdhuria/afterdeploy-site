# The Afterdeploy website

https://shivamdhuria.github.io/afterdeploy-site/

Plain HTML, CSS and one script. The words are in `pages/`, the drawings in `draw.js`.

```sh
python3 build.py                 # puts the menu and the footer around each page
python3 -m http.server 8123      # then open http://localhost:8123
```

A push to `main` publishes it.
