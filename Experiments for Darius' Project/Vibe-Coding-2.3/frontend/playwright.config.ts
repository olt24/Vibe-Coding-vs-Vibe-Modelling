import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  workers: 1,
  fullyParallel: false,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4300' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      // Backend jar from the project root, own port, no MQTT.
      command: 'java -jar build/libs/Vibe-Coding-Base-0.0.1-SNAPSHOT.jar --server.port=8090 --dtps.mqtt.enabled=false',
      cwd: '..',
      url: 'http://localhost:8090/api/stats',
      reuseExistingServer: false,
      timeout: 120_000,
    },
    {
      command: 'npx ng serve --configuration e2e',
      url: 'http://localhost:4300',
      reuseExistingServer: false,
      timeout: 240_000,
    },
  ],
});
