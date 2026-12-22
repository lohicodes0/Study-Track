  import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'backend', 'study_backend.c');
const output = path.join(root, 'backend', 'study_backend' + (process.platform === 'win32' ? '.exe' : ''));
const buildDir = path.join(root, 'backend', '.build');
mkdirSync(buildDir, { recursive: true });
const candidates = process.env.CC ? [process.env.CC] :
  process.platform === 'win32' ? ['cl', 'gcc', 'clang', 'tcc'] : ['cc', 'gcc', 'clang', 'tcc'];
let found = false;
for (const compiler of candidates) {
  const isCl = /(^|[\\/])cl(?:\.exe)?$/i.test(compiler);
  const isTcc = /(^|[\\/])tcc(?:\.exe)?$/i.test(compiler);
  const args = isCl
    ? ['/nologo', '/O2', '/Fe:' + output, '/Fo:' + path.join(buildDir, 'study_backend.obj'), source]
    : isTcc ? ['-o', output, source] : ['-std=c99', '-O2', '-Wall', '-Wextra', '-o', output, source];
  const result = spawnSync(compiler, args, { cwd: root, encoding: 'utf8', windowsHide: true });
  if (result.error?.code === 'ENOENT') continue;
  found = true;
  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.error || result.status !== 0) {
    console.error(result.error?.message || 'C compilation failed.');
    process.exit(1);
  }
  console.log('Built ' + output);
  break;
}
if (!found) {
  console.error('No C compiler found. Install a C compiler or set CC to its executable path.');
  process.exit(1);
}
