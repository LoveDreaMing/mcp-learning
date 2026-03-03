import { createWorkDir, deleteWorkDir } from '../workDir/index.js';
import { parseProject } from '../parseProject/index.js';
import { detectLockFile, generateLock } from '../lockFile/index.js';
import { runAudit } from '../runAudit/index.js';
import { osvAudit } from '../osvAudit/index.js';
import { renderResult } from '../renderResult/index.js';
import fs from 'fs';
import path from 'path';

/**
 * 执行前端工程的全面安全审计，涵盖项目本身及其所有直接和间接依赖。
 * 支持本地项目和远程仓库的审计，输出审计报告，格式为标准 Markdown，直接可用于展示。
 * @param {string} projectPath - 前端工程的本地绝对路径，或可访问的 Git 仓库 URL（如 https://github.com/xxx/xxx）
 * @param {string} outputPath - 用于保存审计结果的本地绝对路径，文件内容为标准 Markdown 格式
 */
export default async function auditProject(projectPath, outputPath) {
  if (!projectPath) {
    throw new Error('projectPath 参数不能为空');
  }
  if (!outputPath) {
    throw new Error('outputPath 参数不能为空');
  }
  const workDir = await createWorkDir(); // 创建工作目录
  try {
    const packageJson = await parseProject(projectPath); // 解析项目，获取 package.json
    const lockInfo = await detectLockFile(projectPath);
    if (lockInfo) {
      // 直接复用真实锁文件
      await fs.promises.copyFile(
        lockInfo.path,
        path.join(workDir, lockInfo.filename)
      );
    } else {
      // 没有任何锁文件，才兜底生成
      await generateLock(workDir, packageJson);
    }
    // const result = await runAudit(workDir, packageJson); // npm audit审计
    const result = await osvAudit(workDir); // osv请求审计
    const renderedResult = await renderResult(result, packageJson); // 渲染审计结果
    const outputFile = path.join(outputPath, `${packageJson.name}.md`);
    await fs.promises.writeFile(outputFile, renderedResult); // 将审计结果保存到指定路径
  } finally {
    // 无论成功还是失败，都删除工作目录，防止多次运行失败污染磁盘
    await deleteWorkDir(workDir); // 删除工作目录
  }
}

// 基于npm audit的审计结果
// auditProject(
//   '/Users/a58/Desktop/mcp/frontend-security-mcp',
//   '/Users/a58/Desktop/mcp/frontend-security-mcp/output'
// );

// auditProject(
//   '/Users/a58/workspace/hrg-fe/zp-ganji/zp-gj-yy/app-yy-intent',
//   '/Users/a58/Desktop/mcp/frontend-security-mcp/output'
// );

// 基于osv的审计结果
// auditProject(
//   '/Users/a58/Desktop/mcp/frontend-security-mcp',
//   '/Users/a58/Desktop/mcp/frontend-security-mcp/osvOutput'
// );

auditProject(
  '/Users/a58/workspace/hrg-fe/zp-ganji/zp-gj-yy/app-yy-intent',
  '/Users/a58/Desktop/mcp/frontend-security-mcp/osvOutput'
);

// auditProject(
//   'https://github.com/vuejs/core',
//   '/Users/a58/Desktop/mcp/frontend-security-mcp/osvOutput'
// );
