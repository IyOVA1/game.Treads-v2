# Treads v2

Modular tank combat. Built from v1.6 + aim fix + password recovery UI.

## Play (GitHub Pages)

1. Create repo named **exactly** `game.Treads-v2` (or change `base` in `vite.config.ts` to match).
2. Upload this project to the **root** of the repo (files like `package.json`, `src/`, not nested folders).
3. Repo **Settings → Pages**:
   - Source: **GitHub Actions**
4. Push to `main` — Actions will build and publish.
5. Site: `https://YOUR_USERNAME.github.io/game.Treads-v2/`

## Supabase recovery redirect

In Supabase → Authentication → URL configuration, add:

- `https://YOUR_USERNAME.github.io/game.Treads-v2/`

## Optional: local PC (no Codespace)

Install Node.js 20+, then:

```bash
npm install
npm run dev
```

Deploy from PC (alternative to Actions):

```bash
npm install -D gh-pages
npm run deploy
```

(Pages source may need to be `gh-pages` branch if you use that script instead of Actions.)

## v2 changes

- Aim: shells fly muzzle → crosshair world point (no parallax miss when gun elevates)
- Auth: recovery link opens “Set new password” instead of jumping into the game
