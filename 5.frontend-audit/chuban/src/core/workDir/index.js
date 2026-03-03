import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { randomUUID } from 'crypto';

/**
 * 找到项目根目录
 * @param {string} startDir - 开始搜索的目录
 * @returns {string} 根目录的路径
 * @throws {Error} 找不到项目根目录（未找到 package.json 文件）
 */
function findRootDirectory(startDir) {
  let dir = startDir;
  while (true) {
    if (fs.existsSync(join(dir, 'package.json'))) {
      return dir;
    }
    const parentDir = dirname(dir);
    if (parentDir === dir) {
      throw new Error('找不到项目根目录（未找到 package.json 文件）');
    }
    dir = parentDir;
  }
}

const currentDir = dirname(fileURLToPath(import.meta.url)); // 当前目录
const rootDirectory = findRootDirectory(currentDir); // 找到根目录
const workspacePath = join(rootDirectory, 'workspace'); // 获取工作空间路径
fs.mkdirSync(workspacePath, {
  recursive: true // true：父目录不存在，则自动创建，目录已存在，也不会报错、false：父目录不存在，报错；目录已存在，报错
}); // 创建工作空间目录

/**
 * 创建一个随机生成的工作目录
 * @returns {Promise<string>} 工作目录的路径
 */
async function createWorkDir() {
  const workDir = join(workspacePath, randomUUID()); // 随机生成工作目录路径
  await fs.promises.mkdir(workDir, { recursive: true }); // 创建工作目录
  return workDir;
}

async function deleteWorkDir(workDir) {
  await fs.promises.rm(workDir, { recursive: true }); // 删除工作目录
}

export { createWorkDir, deleteWorkDir };
