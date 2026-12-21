const { defineConfig } = require('cypress');
const { createCoverageMap } = require('istanbul-lib-coverage');
const { createContext } = require('istanbul-lib-report');
const reports = require('istanbul-reports');
const path = require('path');

module.exports = defineConfig({
  e2e: {
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/coverage.js',
    setupNodeEvents(on) {
      const coverageMap = createCoverageMap({});

      on('task', {
        collectCoverage(data) {
          coverageMap.merge(data);
          return null;
        }
      });

      on('after:run', () => {
        const context = createContext({
          dir: path.resolve(__dirname, '..', 'coverage', 'e2e'),
          coverageMap
        });
        for (const type of ['html', 'json-summary', 'text-summary', 'json']) {
          reports.create(type).execute(context);
        }
      });
    }
  }
});
