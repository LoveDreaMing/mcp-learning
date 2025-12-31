const fs = require('fs');

const utils = {
  sum({ a, b }) {
    return a + b;
  },
  createFile({ filename, content }) {
    try {
      fs.writeFileSync(filename, content);
      return true;
    } catch {
      return false;
    }
  }
};

process.stdin.on('data', (data) => {
  const req = JSON.parse(data);
  const funcName = req.method;
  const params = req.params;
  const result = utils[funcName](params);
  const res = {
    jsonrpc: '2.0',
    id: req.id,
    result
  };
  process.stdout.write(JSON.stringify(res) + '\n');
});
