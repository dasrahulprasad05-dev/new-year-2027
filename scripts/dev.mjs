import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

function run(name, args, cwd, color) {
  const child = spawn(process.platform === 'win32' ? 'npm.cmd' : 'npm', args, {
    cwd,
    stdio: 'pipe',
    shell: process.platform === 'win32',
    env: { ...process.env, FORCE_COLOR: '1' },
  });

  const prefix = `\x1b[${color}m[${name}]\x1b[0m `;
  child.stdout.on('data', (chunk) => {
    chunk.toString().split(/\r?\n/).forEach((line) => {
      if (line.trim()) process.stdout.write(prefix + line + '\n');
    });
  });
  child.stderr.on('data', (chunk) => {
    chunk.toString().split(/\r?\n/).forEach((line) => {
      if (line.trim()) process.stderr.write(prefix + line + '\n');
    });
  });
  child.on('exit', (code) => {
    if (code && code !== 0) {
      process.stdout.write(`${prefix}exited with code ${code}\n`);
    }
  });
  return child;
}

const server = run('API', ['run', 'dev'], path.join(root, 'server'), '35');
const client = run('WEB', ['run', 'dev'], path.join(root, 'client'), '36');

const shutdown = () => {
  server.kill('SIGTERM');
  client.kill('SIGTERM');
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
