const app = require('./src/server');
setTimeout(() => {
  console.log('Active handles:', process._getActiveHandles().length);
}, 500);