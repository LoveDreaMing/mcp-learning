const fs = require('fs');

const tools = {
  sum({ a, b }) {
    return {
      content: [
        {
          type: 'text',
          text: `两数求和结果是：${a + b}`
        }
      ]
    };
  },
  createFile({ filename, content }) {
    try {
      fs.writeFileSync(filename, content);
      return {
        content: [
          {
            type: 'text',
            text: `文件创建成功！`
          }
        ]
      };
    } catch (err) {
      return {
        content: [
          {
            type: 'text',
            text: err.message || '文件创建失败！'
          }
        ]
      };
    }
  }
};

const utils = {
  initialize() {
    return {
      // 服务器功能
      capabilities: {
        // 支持工具的服务器必须声明工具能力
        tools: {
          listChanged: true // 该服务器是否支持工具列表变更的通知
        }
      },
      protocolVersion: '2025-11-25', // 协议版本
      // 服务器信息
      serverInfo: {
        name: 'Demo Server', // 名称
        version: '1.0.0' // 版本
      }
    };
  },
  'tools/list'() {
    return {
      tools: [
        {
          name: 'sum',
          title: '两数求和',
          description: '得到两个数的和',
          inputSchema: {
            type: 'object',
            properties: {
              a: {
                type: 'number',
                description: '第一个数'
              },
              b: {
                type: 'number',
                description: '第二个数'
              }
            },
            required: ['a', 'b']
          }
        },
        {
          name: 'createFile',
          title: '创建文件',
          description: '在指定目录下创建一个文件',
          inputSchema: {
            type: 'object',
            properties: {
              filename: {
                type: 'string',
                description: '文件名'
              },
              content: {
                type: 'string',
                description: '文件内容'
              }
            },
            required: ['filename', 'content']
          }
        }
      ]
    };
  }
};

process.stdin.on('data', (data) => {
  const req = JSON.parse(data);
  let result;
  if (req.method === 'tools/call') {
    result = tools[req.params.name](req.params.arguments);
  } else if (req.method in utils) {
    result = utils[req.method](req.params);
  } else {
    return;
  }

  const res = {
    jsonrpc: '2.0',
    id: req.id,
    result
  };
  process.stdout.write(JSON.stringify(res) + '\n');
});
