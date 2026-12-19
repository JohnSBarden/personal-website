# johnsbarden.com

Personal landing page, built with [Astro](https://astro.build) and hosted on Firebase.

```sh
nvm use          # Node 24 (Astro 7 needs >= 22.23.4)
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check + static build into dist/
```

- **Copy** (bio, roles, links, toolkit): `src/data/profile.ts`
- **Headshot**: `src/assets/profile.jpg` (4:5 crop; remove it to fall back to a monogram)
- **Deploy**: pushes to `main` build and deploy via `.github/workflows/firebase_deploy.yml`
  (needs the `FIREBASE_TOKEN` repo secret), or run `npm run deploy` locally.
