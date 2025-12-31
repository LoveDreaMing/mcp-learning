const { spawn } = require('child_process'); // spawn 来自 child_process 模块，是 Node.js 中用来启动子进程的 API

const serverProcess = spawn('node', ['server.js']); // 启动 server.js 子进程

const messages = ['你好吗？', '你吃饭了吗？', '天气真好！'];

messages.forEach((message, index) => {
  setTimeout(() => {
    const msg = message + '\n'; // 加上换行符可以让服务端更容易区分每一条输入
    console.log('我：' + msg);
    serverProcess.stdin.write(msg);
  }, index * 1000); // 每秒发送一条消息
});

let count = 0;

serverProcess.stdout.on('data', (data) => {
  console.log('AI：' + data.toString());
  count++;
  if (count === messages.length) {
    serverProcess.stdin.end();
  }
});
