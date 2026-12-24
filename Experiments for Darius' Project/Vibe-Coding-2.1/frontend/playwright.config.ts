import { defineConfig, devices } from '@playwright/test';
import * as path from 'path';

// The browser tests run their own backend and UI, on ports that do not clash with a running instance.
const backendPort = 8090;
const uiPort = 4300;
const projectRoot = path.resolve(__dirname, '..');

// Gradle passes both paths; the fallbacks allow running Playwright by hand after "gradle bootJar".
const java = process.env['DTPS_JAVA'] ?? 'java';
const backendJar = process.env['DTPS_BACKEND_JAR']
  ?? path.join(projectRoot, 'build', 'libs', 'Vibe-Coding-Base-0.0.1-SNAPSHOT.jar');
const angularCli = path.join(__dirname, 'node_modules', '@angular', 'cli', 'bin', 'ng.js');

export default defineConfig({
  testDir: './e2e',
  workers: 1,
  forbidOnly: !!process.env['CI'],
  reporter: 'list',
  use: { baseURL: `http://127.0.0.1:${uiPort}` },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      // Paths are quoted because they may contain spaces and apostrophes.
      command: `"${java}" -jar "${backendJar}" --server.port=${backendPort} --dtps.mqtt.enabled=false`,
      cwd: projectRoot,
      url: `http://127.0.0.1:${backendPort}/api/stats`,
      reuseExistingServer: false,
      timeout: 120_000
    },
    {
      command: `"${process.execPath}" "${angularCli}" serve --host 127.0.0.1 --port ${uiPort}`,
      cwd: __dirname,
      env: { DTPS_BACKEND_URL: `http://127.0.0.1:${backendPort}` },
      url: `http://127.0.0.1:${uiPort}`,
      reuseExistingServer: false,
      timeout: 180_000
    }
  ]
});
