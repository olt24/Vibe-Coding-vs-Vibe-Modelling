import { defineConfig } from '@playwright/test';

// Backend jar (port 8090, MQTT off) and UI (port 4300) are started here, so a running
// instance on 8080/4200 is not disturbed. Tests must not assume an empty database.
const jar = process.env['DTPS_JAR'];
if (!jar) {
  throw new Error('DTPS_JAR is not set; run the tests with `gradle :frontend:testApp`.');
}

export default defineConfig({
  testDir: './e2e',
  workers: 1,
  reporter: 'list',
  use: { baseURL: 'http://localhost:4300', browserName: 'chromium' },
  webServer: [
    {
      command: `java -jar "${jar}" --server.port=8090 --dtps.mqtt.enabled=false`,
      cwd: '..',
      url: 'http://localhost:8090/api/stats',
      reuseExistingServer: false,
      timeout: 120_000,
    },
    {
      command: 'npm run start:e2e',
      url: 'http://localhost:4300',
      reuseExistingServer: false,
      timeout: 180_000,
    },
  ],
});
