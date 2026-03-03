import { resolveSource } from './resolveSource.js';
import { fetchSnapshot } from './fetchSnapshot/index.js';
import { detectLockfile } from './lock/detectLockfile.js';
import { copyLockfile } from './lock/copyLockfile.js';
import { generateLockfile } from './lock/generateLockfile.js';
import path from 'path';
import fs from 'fs/promises';

/**
 * 准备项目依赖快照
 * @param {string} projectPath - 项目路径，可以是远程的 GitHub 仓库地址，也可以是本地的文件夹
 * @param {string} workDir - 工作目录，用于存放临时文件
 * @returns {Promise<{
 *   source: 'remote'|'original'|'generated', // 依赖来源
 *   manager: 'npm'|'yarn'|'pnpm', // 依赖管理器
 *   lockfilePath?: string, // 依赖快照文件路径
 *   droppedDeps?: string[], // 依赖快照中删除的依赖
 *   note?: string // 依赖生成的备注
 * }>}
 */
export async function prepareLockfile(projectPath, workDir) {
  const source = resolveSource(projectPath); // 根据 projectPath，判断它是远程还是本地的，并返回一个对象
  console.log('source==>', source); // { type: 'remote' / 'local', path: projectPath }

  const snapshot = await fetchSnapshot(source, workDir); // 获取项目快照
  console.log('snapshot==>', snapshot);

  // 🔥 远程分支
  if (snapshot.type === 'remote') {
    const { packageJson, lockfile } = snapshot.files;

    console.log('packageJson==>', packageJson, 'lockfile==>', lockfile);

    // 1️⃣ 远程仓库直接提供 lock（最优）
    if (lockfile) {
      const { filename, content, manager } = lockfile;
      const target = path.join(workDir, filename);

      await fs.writeFile(target, content);

      return {
        source: 'remote',
        manager,
        lockfilePath: target
      };
    }

    // 2️⃣ 只有 package.json → 生成 lock
    const pkgPath = path.join(workDir, 'package.json');
    await fs.writeFile(pkgPath, JSON.stringify(packageJson, null, 2));

    const genResult = await generateLockfile(workDir, workDir);

    return {
      source: 'generated',
      manager: genResult.manager,
      lockfilePath: genResult.lockfilePath,
      droppedDeps: genResult.droppedDeps,
      note: '远程仓库未提供 lock 文件，基于 package.json 生成依赖快照'
    };
  }

  // 本地地址
  const rootDir = snapshot.rootDir;

  const lockInfo = await detectLockfile(rootDir); // 检测项目根目录中的锁定文件

  if (lockInfo) {
    const targetPath = await copyLockfile(lockInfo, workDir); // 将锁文件复制到工作目录
    return {
      source: 'original',
      manager: lockInfo.manager,
      lockfilePath: targetPath
    };
  }

  // 兜底生成
  const genResult = await generateLockfile(rootDir, workDir);

  return {
    source: 'generated',
    manager: genResult.manager,
    lockfilePath: genResult.lockfilePath,
    droppedDeps: genResult.droppedDeps,
    note: '本地项目未检测到 lock 文件，已自动生成依赖快照'
  };
}
