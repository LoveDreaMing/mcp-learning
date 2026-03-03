import fs from 'fs';
import { join, dirname } from 'path';
import { runCommand } from '../../utils/index.js';
import path from 'path';

/**
 * 将 package.json 写入指定路径
 */
async function writePackageJson(packageJsonPath, packageJson) {
  // 确保目录存在
  await fs.promises.mkdir(dirname(packageJsonPath), { recursive: true });

  // 写入 package.json（格式化，便于调试）
  await fs.promises.writeFile(
    packageJsonPath,
    JSON.stringify(
      packageJson,
      null, // replacer 参数可以是一个函数或者一个数组
      2 // 指定缩进用的空白字符串，用于美化输出
    ),
    'utf8'
  );
}

/**
 * 使用 npm 生成 package-lock.json
 */
async function generatePackageLock(workDir) {
  const command = 'npm install --package-lock-only --force --ignore-scripts';

  await runCommand(command, workDir);
}

export async function generateLock(workDir, packageJson) {
  const packageJsonPath = join(workDir, 'package.json');

  // 1️⃣ 写入 package.json
  await writePackageJson(packageJsonPath, packageJson);

  // 2️⃣ 生成 lock 文件（package-lock.json）
  await generatePackageLock(workDir);
}

/**
 * 检测项目目录中的锁定文件。
 * 锁定文件包括 package-lock.json (npm)、yarn.lock (yarn) 和 pnpm-lock.yaml (pnpm)。
 * @param {string} projectPath - 项目目录路径
 * @returns {Object|null} 锁定文件信息，如果未找到则返回 null。
 * @returns {Object.type} - 锁定文件管理器类型（npm、yarn、pnpm）
 * @returns {Object.filename} - 锁定文件名
 * @returns {Object.path} - 锁定文件的完整路径
 */
export async function detectLockFile(projectPath) {
  const lockFiles = [
    { type: 'pnpm', name: 'pnpm-lock.yaml' },
    { type: 'yarn', name: 'yarn.lock' },
    { type: 'npm', name: 'package-lock.json' }
  ];

  for (const lock of lockFiles) {
    const fullPath = path.join(projectPath, lock.name);
    if (fs.existsSync(fullPath)) {
      return {
        manager: lock.type,
        filename: lock.name,
        path: fullPath
      };
    }
  }

  return null;
}
