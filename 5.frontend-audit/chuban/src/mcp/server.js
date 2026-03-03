import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import auditProject from '../core/auditProject/index';

export default async function mcpServer() {
  const server = new McpServer({
    name: 'frontend-security-mcp',
    title: '前端工程安全审计服务',
    version: '1.0.0'
  });

  server.registerTool(
    'auditProject',
    {
      title: '审计前端工程',
      description:
        '执行前端工程的全面安全审计，涵盖项目本身及其所有直接和间接依赖。支持本地项目和远程仓库的审计，输出审计报告，格式为标准 Markdown，直接可用于展示。',
      inputSchema: {
        project: z
          .string()
          .describe(
            '前端工程的本地绝对路径，或可访问的 Git 仓库 URL（如 https://github.com/xxx/xxx）'
          ),
        output: z
          .string()
          .describe(
            '用于保存审计结果的本地绝对路径，文件内容为标准 Markdown 格式'
          )
      }
    },
    async ({ project, output }) => {
      try {
        await auditProject({ project, output });
        return {
          content: [
            {
              type: 'text',
              text: `审计完成，结果已保存到 ${output}`
            }
          ]
        };
      } catch (e) {
        return {
          content: [
            {
              type: 'text',
              text: `审计失败：${e}`
            }
          ]
        };
      }
    }
  );

  const transport = new StdioServerTransport();
  await server.connect(transport);
}
