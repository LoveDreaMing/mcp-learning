import { runCommand } from '../../../utils/index.js';

/**
 * 在指定目录执行 npm audit 并返回 JSON 对象
 * @param {string} workDir - npm 审计目录（包含 package.json）
 * @returns {Promise<Object>} npm audit JSON 结果
 * @throws {Error} 当命令执行失败且 stdout 无法解析时抛出错误
 */
export async function npmAudit(workDir) {
  const cmd = 'npm audit --json --registry=https://registry.npmjs.org';

  // 调用通用工具执行命令
  const stdout = await runCommand(cmd, workDir);

  // 尝试解析 JSON
  try {
    return JSON.parse(stdout);
  } catch (err) {
    throw new Error(
      `Failed to parse npm audit JSON.\nstdout: ${stdout}\nworkDir: ${workDir}`
    );
  }
}
