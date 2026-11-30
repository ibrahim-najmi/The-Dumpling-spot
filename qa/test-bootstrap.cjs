const os = require('node:os');

if (process.platform === 'win32') {
  os.userInfo = () => ({
    uid: -1,
    gid: -1,
    username: process.env.USERNAME || 'test-runner',
    homedir: process.env.USERPROFILE || 'C:\\',
    shell: null,
  });
}
