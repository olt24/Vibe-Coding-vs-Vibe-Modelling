// Karma runs the Jasmine unit tests in the headless Chrome that Puppeteer downloads.
process.env.CHROME_BIN = require('puppeteer').executablePath();

module.exports = config => {
  config.set({
    basePath: '',
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('@angular-devkit/build-angular/plugins/karma')
    ],
    reporters: ['progress'],
    browsers: ['ChromeHeadlessCI'],
    customLaunchers: {
      // --no-sandbox is needed where tests run as root, as in CI.
      ChromeHeadlessCI: { base: 'ChromeHeadless', flags: ['--no-sandbox'] }
    },
    singleRun: true
  });
};
