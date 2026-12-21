const fs = require('fs');
const os = require('os');
const path = require('path');
const express = require('express');

const root = path.resolve(__dirname, '..');
const build = fs.mkdtempSync(path.join(os.tmpdir(), 'lecturas-e2e-'));
process.chdir(root);
process.env.NODE_ENV = 'production';
process.env.BABEL_ENV = 'production';
process.env.BUILD_PATH = build;
process.env.PUBLIC_URL = '';
delete process.env.ELECTRON_RUN_AS_NODE;

require('react-scripts/config/env');
const webpack = require('webpack');
const config = require('react-scripts/config/webpack.config')('production');
const loader = config.module.rules.flatMap(rule => rule.oneOf || [])
  .find(rule => rule.include === path.join(root, 'src') && rule.loader?.includes('babel-loader'));

if (!loader) {
  throw new Error('No se encontró el loader de Babel de la aplicación.');
}

loader.options.plugins.push([require.resolve('babel-plugin-istanbul'), {
  cwd: root,
  include: ['src/**/*.js'],
  exclude: ['**/*.test.js', '**/setupTests.js']
}]);
loader.options.cacheDirectory = false;
config.cache = false;

async function ejecutar() {
  fs.cpSync(path.join(root, 'public'), build, {
    recursive: true,
    filter: source => path.basename(source) !== 'index.html'
  });

  await new Promise((resolve, reject) => {
    webpack(config, (error, stats) => {
      if (error) return reject(error);
      if (stats.hasErrors()) return reject(new Error(stats.toString({ errors: true })));
      resolve();
    });
  });

  const app = express();
  app.use(express.static(build));
  app.get('*', (req, res) => res.sendFile(path.join(build, 'index.html')));
  const server = await new Promise(resolve => {
    const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
  });

  try {
    const cypress = require('cypress');
    const result = await cypress.run({
      browser: 'chrome',
      configFile: 'cypress/coverage.config.cjs',
      config: { baseUrl: `http://127.0.0.1:${server.address().port}` }
    });
    if (result.totalFailed || result.failures || !result.totalTests) process.exitCode = 1;
  } finally {
    server.close();
  }
}

ejecutar().catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => {
  fs.rmSync(build, { recursive: true, force: true });
});
