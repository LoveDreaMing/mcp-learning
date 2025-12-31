import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import fs from 'fs';

async function main() {
  const server = new McpServer({
    name: 'demo-server',
    version: '1.0.0'
  });

  server.registerTool(
    'sum',
    {
      title: '两数求和',
      description: '将两个数字相加',
      inputSchema: { a: z.number(), b: z.number() },
      outputSchema: { result: z.number() }
    },
    async ({ a, b }) => {
      const output = { result: a + b };
      return {
        content: [{ type: 'text', text: JSON.stringify(output) }],
        structuredContent: output
      };
    }
  );

  server.registerTool(
    'createFile',
    {
      title: '创建文件',
      description: '将内容添加到文件中',
      inputSchema: { filename: z.string(), content: z.string() }
    },
    async ({ filename, content }) => {
      try {
        fs.writeFileSync(filename, content);
        return {
          content: [
            {
              type: 'text',
              text: '文件创建成功！'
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
  );

  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);
