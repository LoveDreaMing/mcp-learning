process.stdin.setEncoding('utf-8'); // 设置utf-8 编码，输入的数据将被转换为字符串

process.stdin.on('data', (data) => {
  data = data
    .replace(/[?？]/g, '')
    .replace(/我/g, '你')
    .replace(/你/g, '我')
    .replace(/吗/g, '');
  process.stdout.write(`${data}\n`);
});

process.stdin.on('end', () => {
  process.exit(0); // 正常退出进程
});
