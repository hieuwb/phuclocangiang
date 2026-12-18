import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';

const PORT = 3099;
const HOST = '127.0.0.1';
const CATALOG_URL = `http://${HOST}:${PORT}/catalog`;
const OUT_DIR = path.resolve(process.cwd(), 'public', 'downloads');
const OUT_PDF = path.join(
  OUT_DIR,
  'Phuc-Loc-An-Giang-Company-Profile-Catalog-2026.pdf',
);

const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];

function findBrowser() {
  for (const candidate of CHROME_CANDIDATES) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(
    'Could not find Google Chrome or Microsoft Edge for headless PDF export.',
  );
}

async function waitForServer(url, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        return;
      }
    } catch {
      // Server not ready yet
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for Next.js server at ${url}`);
}

function killProcessTree(child) {
  if (!child?.pid) return;
  if (process.platform === 'win32') {
    try {
      execFileSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], {
        stdio: 'ignore',
      });
      return;
    } catch {
      // Fall back to child.kill
    }
  }
  try {
    child.kill('SIGTERM');
  } catch {
    // Ignore already exited
  }
}

async function main() {
  const browserPath = findBrowser();
  await fs.mkdir(OUT_DIR, { recursive: true });

  console.log(`Starting local Next.js server on ${CATALOG_URL}...`);
  const server = spawn('npx', ['next', 'start', '-p', String(PORT), '-H', HOST], {
    cwd: process.cwd(),
    shell: process.platform === 'win32',
    stdio: 'pipe',
  });

  server.stderr.on('data', (chunk) => {
    const text = chunk.toString();
    if (text.trim()) {
      process.stderr.write(`[next] ${text}`);
    }
  });

  try {
    await waitForServer(CATALOG_URL, 35_000);
    console.log(`Printing ${CATALOG_URL} to PDF via ${browserPath}...`);

    execFileSync(
      browserPath,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-pdf-header-footer',
        '--virtual-time-budget=10000',
        `--print-to-pdf=${OUT_PDF}`,
        CATALOG_URL,
      ],
      { stdio: 'inherit' },
    );

    execFileSync(
      'python',
      [path.resolve(process.cwd(), 'scripts', 'optimize-catalog-pdf.py'), OUT_PDF],
      { stdio: 'inherit' },
    );

    const stat = await fs.stat(OUT_PDF);
    console.log(
      `Generated optimized PDF: ${OUT_PDF} (${(stat.size / 1024).toFixed(1)} KB)`,
    );
  } finally {
    killProcessTree(server);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
