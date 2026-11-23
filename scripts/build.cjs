const fs = require('node:fs/promises');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const output = path.join(root, '_site');
const runtime = ['index.html', 'app.js', 'styles.css', 'workbook.css', '.nojekyll', 'assets', 'vendor', 'downloads'];

(async () => {
  const workshops = [];
  for (const entry of await fs.readdir(root, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.') || ['node_modules', '_site'].includes(entry.name)) continue;
    const builder = path.join(root, entry.name, 'scripts', 'build-workbook.cjs');
    try { await fs.access(builder); } catch { continue; }
    workshops.push({ name: entry.name, builder });
  }
  if (!workshops.length) throw new Error('No workshop folders found');
  await fs.rm(output, { recursive: true, force: true });
  await fs.mkdir(output);
  for (const file of ['index.html', '.nojekyll']) await fs.copyFile(path.join(root, file), path.join(output, file));
  for (const workshop of workshops) {
    console.log(`Building ${workshop.name}`);
    execFileSync(process.execPath, [workshop.builder], { cwd: path.join(root, workshop.name), stdio: 'inherit' });
    const destination = path.join(output, workshop.name);
    await fs.mkdir(destination);
    for (const file of runtime) await fs.cp(path.join(root, workshop.name, file), path.join(destination, file), { recursive: true });
  }
  console.log(`Staged ${workshops.length} workshop(s) in _site`);
})().catch(error => { console.error(error); process.exitCode = 1; });
