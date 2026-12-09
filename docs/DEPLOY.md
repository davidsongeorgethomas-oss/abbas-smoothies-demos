# Deploying, rolling back, restoring

## Vercel setup

- Account: `davidsongeorgethomas-oss` (Hobby).
- Projects and live links:

  | Folder | Vercel project | Live |
  |---|---|---|
  | `sites/cinematic` | `abbas-demo-cinematic` | https://abbas-demo-cinematic.vercel.app |
  | `sites/bw-retro` | `abbas-demo-3d` | https://abbas-demo-3d.vercel.app |
  | `sites/classic-3d` | `abbas-demo-classic` | https://abbas-demo-classic.vercel.app |

- Deploys are made from the local folder with the CLI. These projects are **not** connected to this Git repo, so pushing to GitHub doesn't deploy anything.
- Environment variable: `NEXT_PUBLIC_SITE_URL` is set in production (used for metadata and share images). `vercel env pull` writes `.env.local`, which is git-ignored.
- Each folder's link lives in `.vercel/project.json`, also git-ignored. On a new machine, run `npx vercel link` in each site folder and pick the matching project.
- No custom domain is connected, on purpose, until the owner approves.

## Deploy

```bash
scripts/deploy.sh preview all        # builds, then gives a preview URL per site; live links untouched
scripts/deploy.sh prod all           # builds and makes all three live
scripts/deploy.sh prod bw-retro      # just one
```

The CLI comes from `$VERCEL`, defaulting to `npx --yes vercel`. If `npx` can't fetch the package, point `$VERCEL` at a cached CLI, e.g. `VERCEL="node <npm-cache>/_npx/<hash>/node_modules/vercel/dist/vc.js"`. If the login expired, run `vercel login` (or `node vc.js whoami`, which refreshes it).

Preview URLs look like `https://abbas-demo-3d-<hash>-davidsongeorgethomas-oss.vercel.app`.

## Roll back

On the Vercel dashboard, open Project → Deployments, pick an older deployment, then **Promote to Production**. Alternatively, from the CLI: `vercel rollback <deployment-url>` inside the site folder.

## Restore source from a deployment

If the local source is ever lost or out of sync with what's live:

```bash
node scripts/vercel-restore.mjs "%APPDATA%/com.vercel.cli/Data/auth.json" <projectId> <orgId> ./restored [deploymentUid]
```

`projectId` and `orgId` are in `sites/<name>/.vercel/project.json`. This downloads the deployment's source files, skipping `node_modules`, `.next` and `public`. It was used on 2026-12-08 to restore the cinematic site byte-for-byte, and to recover the Dec 7 colourful site that became `classic-3d` (deployment `abbas-demo-3d-69v2km1m4`).

## Before going real (owner says yes)

1. Lock the chosen site and palette ([COLOUR-CHOOSER.md](COLOUR-CHOOSER.md)).
2. Fill in real prices, phone and delivery links in `src/lib/data.ts` ([OWNER-TODO.md](OWNER-TODO.md)).
3. Remove `robots: { index: false }` in `src/app/layout.tsx`.
4. Add their domain in Vercel and set `NEXT_PUBLIC_SITE_URL` to it.
5. Deploy and run Lighthouse on mobile.
