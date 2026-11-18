const {spawnSync} = require('node:child_process');

const result = spawnSync(process.execPath, [require.resolve('@playwright/test/cli'), 'test'], {
  stdio: 'inherit',
  env: {...process.env, RUN_LIVE_QA: '1'},
});
if (result.error) throw result.error;
process.exit(result.status ?? 1);
