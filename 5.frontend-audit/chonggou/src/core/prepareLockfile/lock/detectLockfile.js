import fs from 'fs';
import path from 'path';

/**
 * 检测项目根目录中的锁定文件
 * @param {string} rootDir - 项目根目录
 * @returns {Object|null} - 检测到的锁定文件信息，如果未找到则返回 null
 * @property {string} manager - 包管理器（npm、yarn、pnpm）
 * @property {string} filename - 锁定文件名
 * @property {string} path - 锁定文件的完整路径
 */
export function detectLockfile(rootDir) {
  const candidates = [
    {
      manager: 'pnpm',
      filename: 'pnpm-lock.yaml'
    },
    {
      manager: 'yarn',
      filename: 'yarn.lock'
    },
    {
      manager: 'npm',
      filename: 'package-lock.json'
    }
  ];

  for (const item of candidates) {
    const fullPath = path.join(rootDir, item.filename);
    if (fs.existsSync(fullPath)) {
      return {
        manager: item.manager,
        filename: item.filename,
        path: fullPath
      };
    }
  }

  return null;
}
