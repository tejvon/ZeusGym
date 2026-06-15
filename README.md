# Zeus Gym — Demo Site

A Vite + React build of the Zeus Gym demo (`zeusgym_demo.jsx`), ready to push to GitHub and
host for free on GitHub Pages.

## 1. Push to GitHub

```bash
cd zeusgym-site
git init
git add .
git commit -m "Zeus Gym demo site"
git branch -M main
git remote add origin https://github.com/<your-username>/zeusgym-demo.git
git push -u origin main
```

(Create the empty `zeusgym-demo` repo on GitHub first — no README/license needed, this
project already has one.)

## 2. Turn on GitHub Pages

In the repo: **Settings → Pages → Build and deployment → Source → GitHub Actions**.

The included workflow (`.github/workflows/deploy.yml`) builds the site and deploys it
automatically on every push to `main`. After the first push, check the **Actions** tab —
once the workflow finishes, your site is live.

## 3. Choose your URL

**Option A — quick, no domain setup (recommended to start):**
Delete `public/CNAME`. Your site will be live at:
`https://<your-username>.github.io/zeusgym-demo/`
You'll also need to set `base: '/zeusgym-demo/'` in `vite.config.js` (matching your repo name).

**Option B — custom subdomain `zeusgym-demo.tejvon.com` (matches the proposal):**
Keep `public/CNAME` as-is (already set to `zeusgym-demo.tejvon.com`), then in your DNS
provider for `tejvon.com`, add:

```
Type:  CNAME
Host:  zeusgym-demo
Value: <your-username>.github.io
```

GitHub Pages will detect the CNAME file and serve the site at `zeusgym-demo.tejvon.com`
once DNS propagates (can take up to a few hours). Tick **Enforce HTTPS** in the Pages
settings once the certificate is issued.

## Local development

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build into dist/
```
