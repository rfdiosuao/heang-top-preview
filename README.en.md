<p align="center"><a href="README.md">简体中文</a> · <strong>English</strong></p>

# Heang.top Local Preview

A dark, console-inspired redesign prototype for the Heang.top personal website. It includes home, projects, news, documentation, skills, monitoring, and about views.

## Features

- Plain HTML, CSS, and JavaScript with no build step
- Hash-based single-page navigation
- Responsive dark console interface
- Project, document, activity, and profile data views
- Minimal built-in Node.js static server

## Run Locally

Requires Node.js 18 or newer:

```bash
node server.cjs
```

Open <http://127.0.0.1:4387/#/home>. To use another port:

```bash
node server.cjs 8080
```

## Layout

- `index.html` — document shell and icon symbols
- `app.js` — routes, content data, and rendering
- `styles.css` — responsive visual system
- `assets/` — local media
- `server.cjs` — development static server

## License

No license file is currently included. All rights remain with the copyright holder unless a license is added.
