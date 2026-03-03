import { join } from 'path';
import fs from 'fs';
import { randomUUID } from 'crypto';
import os from 'os';

/**
 * 插件在系统临时目录下的 workspace 根目录
 * 例如：
 * macOS: /var/folders/.../T/frontend-security-audit
 * Linux: /tmp/frontend-security-audit
 * Windows: C:\Users\xxx\AppData\Local\Temp\frontend-security-audit
 */
const workspaceRoot = join(os.tmpdir(), 'frontend-security-audit');

console.log('workspaceRoot', workspaceRoot);

// 确保 workspace 根目录存在
fs.mkdirSync(workspaceRoot, {
  recursive: true
});

/**
 * 创建一个随机生成的工作目录
 * @returns {Promise<string>} 工作目录的路径
 */
async function createWorkDir() {
  const workDir = join(workspaceRoot, randomUUID());
  await fs.promises.mkdir(workDir, { recursive: true });
  return workDir;
}

/**
 * 删除工作目录
 * @param {string} workDir
 */
async function deleteWorkDir(workDir) {
  // 防御性校验，避免误删
  if (!workDir.startsWith(workspaceRoot)) {
    throw new Error(`非法的工作目录路径：${workDir}`);
  }
  await fs.promises.rm(workDir, { recursive: true, force: true });
}

export { createWorkDir, deleteWorkDir };
