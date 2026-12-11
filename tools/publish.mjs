// Publish the working tree to GitHub without the git CLI, as one commit on main.
//
//   GITHUB_TOKEN=...            node tools/publish.mjs "Commit message"
//   GITHUB_TOKEN_FILE=/path     node tools/publish.mjs "Commit message"
//
// The token needs "Contents: read and write" on this repository only.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = process.env.GITHUB_REPO || 'deepthoughthq/deepthoughtlab.org';
const BRANCH = process.env.GITHUB_BRANCH || 'main';
const AUTHOR = { name: 'Deep Thought Lab', email: 'hello@deepthoughtlab.org' };
const SKIP = new Set(['.git', 'node_modules', '.DS_Store']);
const message = process.argv[2] || 'Update site';

const token = (process.env.GITHUB_TOKEN || (process.env.GITHUB_TOKEN_FILE && fs.readFileSync(process.env.GITHUB_TOKEN_FILE, 'utf8')) || '').trim();
if (!token) { console.error('Set GITHUB_TOKEN or GITHUB_TOKEN_FILE.'); process.exit(1); }

async function api(method, url, body, attempt = 1) {
  const res = await fetch(`https://api.github.com/repos/${REPO}${url}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'deepthoughtlab-publish' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if ((res.status === 403 || res.status === 429 || res.status >= 500) && attempt < 5) {
    await new Promise((r) => setTimeout(r, 2000 * attempt));
    return api(method, url, body, attempt + 1);
  }
  if (!res.ok) throw new Error(`${method} ${url} → ${res.status} ${(await res.text()).slice(0, 300)}`);
  return res.json();
}

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (SKIP.has(e.name)) return [];
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });

const files = walk(ROOT);
const head = (await api('GET', `/git/ref/heads/${BRANCH}`)).object.sha;
console.log(`${REPO}@${BRANCH} is at ${head.slice(0, 7)}. Uploading ${files.length} files…`);

const tree = [];
let done = 0;
const queue = [...files];
await Promise.all(
  Array.from({ length: Number(process.env.CONC || 5) }, async () => {
    for (let file = queue.shift(); file; file = queue.shift()) {
      const blob = await api('POST', '/git/blobs', { content: fs.readFileSync(file).toString('base64'), encoding: 'base64' });
      tree.push({ path: path.relative(ROOT, file).split(path.sep).join('/'), mode: '100644', type: 'blob', sha: blob.sha });
      if (++done % 40 === 0) console.log(`  ${done}/${files.length}`);
    }
  })
);

tree.sort((a, b) => a.path.localeCompare(b.path));
const newTree = await api('POST', '/git/trees', { tree });
const commit = await api('POST', '/git/commits', { message, tree: newTree.sha, parents: [head], author: AUTHOR, committer: AUTHOR });
await api('PATCH', `/git/refs/heads/${BRANCH}`, { sha: commit.sha });
console.log(`Published ${files.length} files as ${commit.sha.slice(0, 7)}: ${message}`);
