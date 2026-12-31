import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { config } from "dotenv";

config({ path: ".env.development", quiet: true });

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");
const port = 3000;
const baseUrl = `http://localhost:${port}`;
const serverStartTimeoutMs = 30000;

async function waitForServer(url, server) {
  const deadline = Date.now() + serverStartTimeoutMs;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de responder (código ${server.exitCode}).`,
      );
    }

    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${url} a tempo.`);
}

function stopServer(server) {
  if (server.exitCode !== null || server.signalCode !== null) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const timeout = setTimeout(() => {
      server.kill("SIGKILL");
      resolve();
    }, 5000);

    server.once("exit", () => {
      clearTimeout(timeout);
      resolve();
    });

    server.kill();
  });
}

export default async function setup() {
  const server = spawn(
    process.execPath,
    [nextBin, "start", "-p", String(port)],
    {
      env: { ...process.env, NODE_ENV: "production" },
      stdio: "inherit",
    },
  );

  try {
    await waitForServer(baseUrl, server);
  } catch (error) {
    await stopServer(server);
    throw error;
  }

  return async () => {
    await stopServer(server);
  };
}
