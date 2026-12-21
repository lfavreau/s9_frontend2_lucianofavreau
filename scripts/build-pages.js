const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const result = spawnSync(process.execPath, [require.resolve('react-scripts/scripts/build')], {
  stdio: 'inherit',
  env: { ...process.env, PUBLIC_URL: '/s9_frontend2_lucianofavreau' }
});

if (result.status !== 0) {
  process.exit(result.status || 1);
}

const build = path.resolve(process.env.BUILD_PATH || 'build');
fs.copyFileSync(path.join(build, 'index.html'), path.join(build, '404.html'));
fs.writeFileSync(path.join(build, '.nojekyll'), '');
