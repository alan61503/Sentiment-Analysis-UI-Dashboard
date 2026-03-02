import { execSync, spawn } from 'node:child_process';

const mode = process.argv[2] === 'preview' ? 'preview' : 'dev';

function getMicrofrontendsPort() {
  const output = execSync('pnpm exec microfrontends port', {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();

  if (!output) {
    throw new Error('No port returned by microfrontends CLI');
  }

  return output;
}

const port = getMicrofrontendsPort();
const viteCommandArgs = ['exec', 'vite'];

if (mode === 'preview') {
  viteCommandArgs.push('preview');
}

viteCommandArgs.push('--port', port);

const child = spawn('pnpm', viteCommandArgs, {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

child.on('exit', (exitCode) => {
  process.exit(exitCode ?? 1);
});
