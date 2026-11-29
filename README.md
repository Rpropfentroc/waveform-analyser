# Waveform Analyser (teaching prototype)

Phone web app for exploring arterial, CVP and pleth waveform analysis. Teaching use only.

## Run it on your Mac

```bash
npm install        # first time only
npm run dev        # then open http://localhost:5173
```

`npm run dev` also prints a "Network" address (http://192.168.x.x:5173). Your phone can open it
on the same Wi-Fi. Photo upload works there; the live camera does not, because phones only
allow the camera on HTTPS pages. GitHub Pages (below) gives you HTTPS.

## Publish to your phone (GitHub Pages)

1. Create an empty **public** repository on GitHub called `waveform-analyser`
   (Pages on a private repository needs a paid GitHub plan).
2. Push this folder to it (Claude Code can do this: "commit everything and push to my new GitHub repo").
3. On GitHub: Settings → Pages → Build and deployment → Source: **GitHub Actions**.
4. The Actions tab shows the deploy running. When it finishes, the site is at
   `https://<your-username>.github.io/waveform-analyser/`.
5. Every later push to `main` redeploys automatically.

## Files

- `index.html` – the app (v0.1, single file)
- `reference/prototype.html` – frozen v0.1, the specification for refactoring
- `reference/expected-results.md` – values v0.1 achieves on its simulator
- `CLAUDE.md` – rules Claude Code reads at the start of every session
- `.github/workflows/deploy.yml` – Vite's official GitHub Pages workflow
