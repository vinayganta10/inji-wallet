const fs = require('fs');
const path = require('path');
const {spawnSync} = require('child_process');

const projectRoot = path.resolve(__dirname, '..');
const patchFile = path.join(projectRoot, 'patches', 'byPasskeystore.patch');

if (!fs.existsSync(patchFile)) {
  throw new Error(`Project patch not found: ${patchFile}`);
}

const store = path.join(
  projectRoot,
  'machines/store.ts',
);

if (!fs.readFileSync(store, 'utf8').includes('EMULATOR_SOFTWARE_KEY_FALLBACK')) {
  const result = spawnSync('patch', ['-p1', '-i', patchFile], {
    cwd: projectRoot,
    encoding: 'utf8',
  });

  if (result.status !== 0) {
    process.stderr.write(result.stdout || '');
    process.stderr.write(result.stderr || '');
    process.exit(result.status || 1);
  }
}
