import { cpSync, existsSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const repo = resolve(import.meta.dirname, '..', '..');
const build = join(repo, 'site/dist/client');
for (const required of [
  'index.html',
  'downloads/index.html',
  'model-foundations/index.html',
  'agent-development/index.html',
  'agent-development/lectures/01-foundations/index.html',
  'agent-development/lectures/02-prompt-engineering/index.html',
  'agent-development/lectures/03-multi-agent-safety/index.html',
  'agent-development/lectures/04-evaluation-architecture-memory/index.html',
  'agent-development/lectures/05-tools-planning-search/index.html',
  'agent-development/lectures/06-autonomous-multi-agent/index.html',
  'parallel-computing/course-manifest.json',
]) {
  if (!existsSync(join(build, required)))
    throw new Error(`Run build:pages first: missing ${required}`);
}

// Replace generated directories so removed lectures and old bundles stay removed.
for (const name of ['_next', 'lectures', 'parallel-computing']) {
  rmSync(join(repo, name), { recursive: true, force: true });
}
for (const entry of readdirSync(build, { withFileTypes: true })) {
  if (['.vite', '.assetsignore', '_headers'].includes(entry.name)) continue;
  cpSync(join(build, entry.name), join(repo, entry.name), { recursive: true });
}
// Keep the existing downloads.html entry point on the same bundle as /downloads/.
cpSync(join(build, 'downloads/index.html'), join(repo, 'downloads.html'));
const parallel = JSON.parse(
  readFileSync(join(build, 'parallel-computing/course-manifest.json'), 'utf8'),
);
console.log(
  `Published local static files: 6 model lectures, 6 agent lectures and ${parallel.lectures.length} parallel lectures.`,
);
