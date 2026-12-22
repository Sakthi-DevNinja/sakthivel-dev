// Puts a component from reels/ on the website: its live demo and its zip.
//   npm run publish-reel -- delete-with-undo
// Run it again after every change to the component, then commit public/.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const id = process.argv[2];
if (!/^[a-z0-9-]+$/.test(id ?? '')) throw new Error('Give the folder name, for example: npm run publish-reel -- delete-with-undo');
const source = path.join(root, 'reels', id);
if (!existsSync(path.join(source, 'package.json'))) throw new Error(`reels/${id} not found`);

const run = (command, args, options) => execFileSync(command, args, { stdio: 'inherit', ...options });
const demo = path.join(root, 'public/demos', id);
const vite = path.join(source, 'node_modules/vite/bin/vite.js');
if (!existsSync(vite)) throw new Error(`Run npm install in reels/${id} first`);
run(process.execPath, [vite, 'build', `--base=/demos/${id}/`, `--outDir=${demo}`, '--emptyOutDir'], { cwd: source });

// open-me.html: the same demo in one file, so people can try it without installing anything
const single = path.join(source, 'dist-single');
run(process.execPath, [vite, 'build', '--base=./', `--outDir=${single}`, '--emptyOutDir', '--assetsInlineLimit=1000000'], { cwd: source });
let page = await readFile(path.join(single, 'index.html'), 'utf8');
const inline = async (pattern, wrap) => {
  const [tag, file] = page.match(pattern) ?? [];
  if (!tag) throw new Error(`publish-reel: ${pattern} not found in the built page`);
  const text = await readFile(path.join(single, file), 'utf8');
  page = page.replace(tag, () => wrap(text));
};
await inline(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, css => `<style>${css}</style>`);
await inline(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/, js => `<script type="module">${js.replace(/<\/script/g, '<\\/script')}</script>`);
await writeFile(path.join(source, 'open-me.html'), page);
await rm(single, { recursive: true, force: true });

const downloads = path.join(root, 'public/downloads');
const zip = path.join(downloads, `${id}.zip`);
await mkdir(downloads, { recursive: true });
await rm(zip, { force: true });
if (process.platform === 'win32') {
  const tar = path.join(process.env.SystemRoot, 'System32/tar.exe');
  run(tar, ['-a', '-cf', zip, '--exclude=node_modules', '--exclude=dist', id], { cwd: path.join(root, 'reels') });
} else {
  run('zip', ['-rq', zip, id, '-x', '*/node_modules/*', '*/dist/*'], { cwd: path.join(root, 'reels') });
}
console.log(`public/demos/${id}/ and public/downloads/${id}.zip (${Math.round((await stat(zip)).size / 1024)} KB) are ready`);
