#!/usr/bin/env node

/**
 * Smart dev server launcher
 * - Detects and kills zombie processes on the target port
 * - Falls back to the next free port if needed
 * - Clean shutdown on SIGINT/SIGTERM
 */

import { createServer } from 'net';
import { execSync, spawn } from 'child_process';

const BASE_PORT = 5174;
const MAX_ATTEMPTS = 10;

function getProcessOnPort(port) {
  try {
    const result = execSync(`lsof -ti :${port} 2>/dev/null`, { encoding: 'utf-8' }).trim();
    return result ? result.split('\n').map(Number) : [];
  } catch {
    return [];
  }
}

function killProcesses(pids, port) {
  for (const pid of pids) {
    try {
      const cmdLine = execSync(`ps -p ${pid} -o command= 2>/dev/null`, { encoding: 'utf-8' }).trim();
      // Only kill node/vite related processes — never kill unrelated ones
      if (cmdLine.includes('vite') || cmdLine.includes('node') || cmdLine.includes('esbuild')) {
        console.log(`  Killing zombie process PID ${pid} on port ${port} (${cmdLine.slice(0, 60)})`);
        process.kill(pid, 'SIGTERM');
        // Give it 1s to exit gracefully, then force kill
        setTimeout(() => {
          try { process.kill(pid, 'SIGKILL'); } catch { /* already dead */ }
        }, 1000);
      } else {
        console.log(`  Port ${port} used by non-Vite process (PID ${pid}): ${cmdLine.slice(0, 60)} — skipping`);
        return false; // Don't kill, try next port
      }
    } catch {
      // Process already dead
    }
  }
  return true;
}

function isPortFree(port) {
  return new Promise((resolve) => {
    const server = createServer();
    server.once('error', () => resolve(false));
    server.once('listening', () => { server.close(); resolve(true); });
    server.listen(port);
  });
}

async function findFreePort() {
  for (let i = 0; i < MAX_ATTEMPTS; i++) {
    const port = BASE_PORT + i;

    // Check if port is free
    if (await isPortFree(port)) {
      return port;
    }

    // Port is busy — check what's on it
    console.log(`\n  Port ${port} is occupied.`);
    const pids = getProcessOnPort(port);

    if (pids.length > 0) {
      const killed = killProcesses(pids, port);
      if (killed) {
        // Wait for processes to die
        await new Promise(r => setTimeout(r, 1500));
        if (await isPortFree(port)) {
          console.log(`  Port ${port} freed successfully.`);
          return port;
        }
      }
    }

    console.log(`  Trying port ${port + 1}...`);
  }

  throw new Error(`No free port found in range ${BASE_PORT}-${BASE_PORT + MAX_ATTEMPTS - 1}`);
}

async function main() {
  console.log('\n🔍 Checking port availability...');
  const port = await findFreePort();
  console.log(`✅ Starting dev server on http://localhost:${port}\n`);

  const vite = spawn('npx', ['vite', '--port', String(port), '--host'], {
    stdio: 'inherit',
    cwd: process.cwd(),
    env: { ...process.env },
  });

  // Clean shutdown — kill Vite + any child processes
  const cleanup = (signal) => {
    console.log(`\n🛑 ${signal} received — shutting down...`);
    vite.kill('SIGTERM');
    // Ensure no zombie after 3s
    setTimeout(() => {
      try { vite.kill('SIGKILL'); } catch { /* already dead */ }
      process.exit(0);
    }, 3000);
  };

  process.on('SIGINT', () => cleanup('SIGINT'));
  process.on('SIGTERM', () => cleanup('SIGTERM'));

  vite.on('close', (code) => {
    process.exit(code ?? 0);
  });
}

main().catch((err) => {
  console.error(`\n❌ ${err.message}`);
  process.exit(1);
});
