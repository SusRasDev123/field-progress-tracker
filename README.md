# Field Progress Tracker

Multi-project, FIA-wise progress dashboard (starts with the Breeding Buck Entrepreneur model). Static site, no build step.

## Publish
1. `git init && git add . && git commit -m "Field tracker"`
2. Create an empty repo on GitHub, then `git remote add origin <url> && git push -u origin main`
3. Netlify > Add new site > Import from Git > pick the repo. Build command: none. Publish directory: `.`

## Use
- New entry: one row per batch of entrepreneurs (enter the number), tagged by FIA, district, stage and status.
- New project: name, ordered stages, three numbers to track. Each project gets its own dashboard.
- Data is stored in the browser. For a shared team view, deploy `apps-script.gs` as a web app and paste its URL in Data & sync.
- Backup JSON / Export CSV from Data & sync.

## Login
The dashboard opens behind a sign-in screen. This is a front-end gate (credentials stored only as SHA-256 hashes), fine for keeping casual visitors out. For stronger protection use Netlify's site password or an identity layer.
