// Download the source files of a Vercel deployment (read-only). Used on 2026-12-08 to restore the
// exact live cinematic source after an over-eager redesign, and to recover the Dec 7 colourful
// site that became classic-3d.
//
//   node scripts/vercel-restore.mjs <auth.json> <projectId> <teamId> <outDir> [deploymentUid]
//
// <auth.json>  the Vercel CLI auth file (it holds {"token": "..."}). On Windows it is
//              %APPDATA%\com.vercel.cli\Data\auth.json. The token is read at run time and never stored.
// projectId / teamId are in sites/<name>/.vercel/project.json (projectId, orgId).
// Without deploymentUid it takes the newest deployment of the project. node_modules, .next and
// public/ are skipped; media are already in git.
import fs from "node:fs";
import path from "node:path";
const [authPath, projectId, teamId, outDir, depUid] = process.argv.slice(2);
const token = JSON.parse(fs.readFileSync(authPath, "utf8")).token;
const H = { Authorization: `Bearer ${token}` };
const api = (p) => fetch(`https://api.vercel.com${p}${p.includes("?") ? "&" : "?"}teamId=${teamId}`, { headers: H }).then((r) => r.json());
const deps = await api(`/v6/deployments?projectId=${projectId}&limit=10`);
const d = depUid ? deps.deployments.find((x) => x.uid === depUid) ?? { uid: depUid, url: "?", created: Date.now() } : deps.deployments[0];
console.log("deployment", d.uid, d.url, new Date(d.created).toISOString());
const tree = await api(`/v6/deployments/${d.uid}/files`);
let n = 0;
async function walk(nodes, base) {
  for (const f of nodes) {
    const p = path.join(base, f.name);
    if (f.type === "directory") { if (["node_modules", ".next", "public"].includes(f.name)) continue; await walk(f.children || [], p); }
    else if (f.type === "file") {
      const r = await fetch(`https://api.vercel.com/v7/deployments/${d.uid}/files/${f.uid}?teamId=${teamId}`, { headers: H });
      const j = await r.json();
      const buf = Buffer.from(j.data ?? "", "base64");
      fs.mkdirSync(path.dirname(path.join(outDir, p)), { recursive: true });
      fs.writeFileSync(path.join(outDir, p), buf); n++;
    }
  }
}
const src = tree.find?.((x) => x.name === "src") ? tree : tree;
await walk(Array.isArray(tree) ? tree : [], "");
console.log("files", n);
