// Renders .excalidraw files to transparent light and dark SVGs in assets/.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { basename } from 'node:path';

const browser = [process.env.EXCALIDRAW_BROWSER_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && existsSync(p));

export function render(file, outDir = 'assets') {
  for (const theme of ['light', 'dark']) {
    const args = ['excalidraw', 'render', file, '--out', `${outDir}/${basename(file, '.excalidraw')}-${theme}.svg`,
      '--theme', theme, '--transparent', '--padding', '16', '--timeout', '90000'];
    if (browser) args.push('--browser-path', browser);
    execFileSync('npx', args, { stdio: ['ignore', 'ignore', 'inherit'] });
  }
}

if (import.meta.filename === process.argv[1]) process.argv.slice(2).forEach((f) => render(f));
