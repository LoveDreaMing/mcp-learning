import fs from 'fs/promises';
import path from 'path';

/**
 * 将锁文件复制到工作目录
 * @param {Object} lockInfo - 锁定文件信息对象
 * @param {string} workDir - 目标目录
 * @returns {Promise<Object>} - 锁定文件信息对象
 * @property {string} manager - 锁定文件管理器（npm、yarn、pnpm）
 * @property {string} lockfilePath - 锁定文件路径
 */
export async function copyLockfile(lockInfo, workDir) {
  const targetPath = path.join(workDir, lockInfo.filename);
  await fs.copyFile(lockInfo.path, targetPath);

  return targetPath;
}
