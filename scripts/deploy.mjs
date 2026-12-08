/**
 * Deploy the built site to Hostinger over SSH (key auth only).
 *
 *   npm run deploy           build, upload, show what changes, then publish
 *   npm run deploy -- --dry  build, upload, show what would change; publish nothing
 *
 * How: dist/ is packed into one archive, copied up with scp and unpacked into a staging
 * folder next to public_html; rsync on the server then makes public_html match it exactly
 * (old _astro/ files are removed) while protecting files that only live on the server:
 * api/config.php (mail credentials), the root .htaccess, .well-known/ and .private/.
 *
 * Settings come from .env (git-ignored; see .env.example).
 */
import { spawnSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';

if (existsSync('.env')) process.loadEnvFile('.env');
const env = (k, fallback) => {
  const v = process.env[k] ?? fallback;
  if (!v) fail(`Missing ${k} in .env (see .env.example).`);
  return v;
};

const host = env('DEPLOY_HOST');
const port = env('DEPLOY_PORT', '22');
const user = env('DEPLOY_USER');
const key = env('DEPLOY_KEY', '~/.ssh/asterdino_hostinger').replace(/^~/, homedir());
const site = env('DEPLOY_PATH'); // e.g. domains/asterdino.com (relative to the home folder)
const dry = process.argv.includes('--dry');

// Never let a typo point the sync at the home folder or another site.
if (!/^domains\/[a-z0-9.-]+$/i.test(site))
  fail(`DEPLOY_PATH must look like domains/<domain>, got "${site}".`);
const live = `${site}/public_html`;
const stage = `${site}/.deploy-stage`;
const remoteArchive = `${site}/.deploy.tgz`;

const sshBase = ['-i', key, '-o', 'IdentitiesOnly=yes', '-o', 'BatchMode=yes', '-o', 'ConnectTimeout=20'];
const target = `${user}@${host}`;

function fail(msg) {
  console.error(`\n✗ ${msg}`);
  process.exit(1);
}

function run(cmd, args, label) {
  console.log(`\n→ ${label}`);
  // npm on Windows is a .cmd file, which Node only runs through a shell
  const r =
    cmd === 'npm'
      ? spawnSync(['npm', ...args].join(' '), { stdio: 'inherit', shell: true })
      : spawnSync(cmd, args, { stdio: 'inherit' });
  if (r.status !== 0) fail(`${label} failed (exit ${r.status ?? r.error?.message}).`);
}

const ssh = (script, label) => run('ssh', [...sshBase, '-p', port, target, script], label);

// 1. build
run('npm', ['run', 'build'], 'Building');
if (!existsSync('dist/index.html')) fail('dist/index.html missing after build.');

// 2. pack (tar.gz keeps forward slashes and dotfiles such as api/.htaccess)
// relative path: an absolute Windows path (C:…) would look like a host to scp
const archive = '.deploy.tgz';
run('tar', ['-czf', archive, '-C', 'dist', '.'], 'Packing dist/');

// 3. upload and unpack into the staging folder
try {
  run('scp', [...sshBase, '-P', port, archive, `${target}:${remoteArchive}`], 'Uploading');
} finally {
  rmSync(archive, { force: true });
}
ssh(
  `set -e; test -d ${live}; chmod -R u+rwX ${stage} 2>/dev/null || true; rm -rf ${stage}; mkdir -p ${stage}; tar --warning=no-unknown-keyword -xzf ${remoteArchive} -C ${stage}; rm -f ${remoteArchive}`,
  'Unpacking on the server',
);

// 4. sync staging → public_html, comparing contents (checksums), not times; permissions
//    aren't copied (Windows tar packs odd modes, e.g. a read-only root): files the sync
//    writes get the server defaults (644 / 755). Server-only files are protected from --delete.
const protect = [
  "--filter='P /api/config.php'",
  "--filter='P /.htaccess'",
  "--filter='P /.well-known/'",
  "--filter='P /.private/'",
].join(' ');
const sync = (flags) => `rsync -rlc --delete ${flags} ${protect} ${stage}/ ${live}/`;
const cleanup = `chmod -R u+rwX ${stage} && rm -rf ${stage}`;

ssh(
  `${sync('-n --itemize-changes')} | grep -v '^\\.' || true`,
  dry ? 'Changes (dry run, nothing published)' : 'Changes',
);

if (dry) {
  ssh(cleanup, 'Cleaning up');
  console.log('\n✓ Dry run done. Nothing on the live site changed.');
} else {
  ssh(`set -e; ${sync('')}; ${cleanup}`, 'Publishing');
  console.log('\n✓ Deployed: https://asterdino.com');
}
