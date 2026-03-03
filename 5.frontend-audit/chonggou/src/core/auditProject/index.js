import { createWorkDir, deleteWorkDir } from '../workDir/index.js';
import { prepareLockfile } from '../prepareLockfile/index.js';
import { osvAudit } from '../osvAudit/index.js';
import { resolveProjectNameFromPath } from '../resolveProjectNameFromPath/index.js';
import { renderResult } from '../renderResult/index.js';
import fs from 'fs';
import path from 'path';

export default async function auditProject(projectPath, outputPath) {
  if (!projectPath) {
    throw new Error('projectPath 参数不能为空');
  }
  if (!outputPath) {
    throw new Error('outputPath 参数不能为空');
  }
  const workDir = await createWorkDir(); // 创建工作目录
  try {
    const prepareResult = await prepareLockfile(projectPath, workDir); // 在工作目录中准备锁文件
    // console.log('prepareResult==>', prepareResult);

    const result = await osvAudit({ workDir, ...prepareResult }); // osv请求审计
    // console.log('result==>', result);

    const projectName = resolveProjectNameFromPath(projectPath); // 根据 projectPath，获取项目名称
    console.log('projectName==>', projectName);

    const renderedResult = await renderResult(result, projectName); // 渲染审计结果
    const outputFile = path.join(outputPath, `${projectName}.md`); // 根据项目名称，生成输出文件路径
    await fs.promises.writeFile(outputFile, renderedResult); // 将审计结果保存到指定路径
  } finally {
    await deleteWorkDir(workDir); // 无论成功还是失败，都删除工作目录，防止多次运行失败污染磁盘
  }
}

auditProject(
  '/Users/a58/workspace/hrg-fe/zp-c/zp-im/app-im-message-settings',
  '/Users/a58/Desktop/mcp/frontend-audit/output'
);

// 本地有锁文件npm
// auditProject(
//   '/Users/a58/workspace/person/github/workspace/mcp-learning/5.frontend-audit/targets/locked-npm',
//   '/Users/a58/Desktop/mcp/frontend-audit/output'
// );

// 本地有锁文件yarn
// auditProject(
//   '/Users/a58/workspace/person/github/workspace/mcp-learning/5.frontend-audit/targets/locked-yarn',
//   '/Users/a58/Desktop/mcp/frontend-audit/output'
// );

// 本地有锁文件pnpm
// auditProject(
//   '/Users/a58/workspace/person/github/workspace/mcp-learning/5.frontend-audit/targets/locked-pnpm',
//   '/Users/a58/Desktop/mcp/frontend-audit/output'
// );

// 本地无锁文件
// auditProject(
//   '/Users/a58/workspace/person/github/workspace/mcp-learning/5.frontend-audit/targets/unlock',
//   '/Users/a58/Desktop/mcp/frontend-audit/output'
// );

/* ----------------------------------------- */

// 远程有锁文件npm
// auditProject(
//   // 'https://github.com/LoveDreaMing/mcp-learning/tree/main/5.frontend-audit/targets/locked-npm', // 仓库子路径
//   'https://github.com/vuejs/core', // 仓库根目录
//   '/Users/a58/Desktop/mcp/frontend-audit/output'
// );

// 远程有锁文件yarn
// auditProject(
//   'https://github.com/LoveDreaMing/mcp-learning/tree/main/5.frontend-audit/targets/locked-yarn',
//   '/Users/a58/Desktop/mcp/frontend-audit/output'
// );

// 远程有锁文件yarn
// auditProject(
//   'https://github.com/LoveDreaMing/mcp-learning/tree/main/5.frontend-audit/targets/locked-pnpm',
//   '/Users/a58/Desktop/mcp/frontend-audit/output'
// );

// 远程无锁文件npm
// auditProject(
//   'https://github.com/LoveDreaMing/mcp-learning/tree/main/5.frontend-audit/targets/unlock',
//   '/Users/a58/Desktop/mcp/frontend-audit/output'
// );
