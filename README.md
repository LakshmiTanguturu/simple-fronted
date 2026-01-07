Local React UI

This is a single-folder local React UI using React + Babel via CDN so you can open it without a build step.

Files:
- index.html — main page
- app.js — React app (JSX via Babel)
- style.css — styles

How to run:
- Open index.html in your browser (double-click).
- Or run a simple local server (recommended) and open http://localhost:8000:

```bash
python -m http.server 8000
```

App features:
- Add and delete list items.
- Items persist to localStorage.

Calculator integrated into the SPA:
- Open `index.html` (or visit http://localhost:8000/) and use the top tabs to switch between the **List** and **Calculator** views.

If you want a modern dev setup (Vite/Create React App), tell me and I can scaffold it after Node is installed.