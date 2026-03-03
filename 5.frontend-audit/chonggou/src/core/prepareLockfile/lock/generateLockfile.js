import fs from 'fs/promises';
import path from 'path';
import { exec } from 'child_process';
import util from 'util';

const execAsync = util.promisify(exec);

/**
 * 检查给定的版本字符串是否不受支持。
 * 如果版本字符串不是字符串类型，或者以“workspace:”、“catalog:”、“file:”或“link:”开头，则认为该版本字符串不受支持。
 * @param {string} version - 要检查的版本字符串
 * @returns {boolean} 如果版本不受支持，则返回 true；否则返回 false
 */
function isUnsupportedVersion(version) {
  return (
    typeof version !== 'string' ||
    version.startsWith('workspace:') ||
    version.startsWith('catalog:') ||
    version.startsWith('file:') ||
    version.startsWith('link:')
  );
}

/**
 * 从依赖项对象中过滤掉不受支持的版本。
 * @param {object} deps - 一个对象，其键是依赖项名称，值是版本号。
 * @returns {object} 一个包含两个属性的对象：`result` 和 `dropped`。`result` 是一个与 `deps` 结构相同的对象，但已移除不受支持的版本。`dropped` 是一个对象数组，每个对象都包含 `name` 和 `version` 属性，表示被过滤掉的依赖项。
 */
function filterDeps(deps = {}) {
  const result = {};
  const dropped = [];

  for (const [name, version] of Object.entries(deps)) {
    if (isUnsupportedVersion(version)) {
      dropped.push({ name, version });
    } else {
      result[name] = version;
    }
  }

  return { result, dropped };
}

/**
 * 生成依赖快照文件
 * @param {string} rootDir - 项目根目录
 * @param {string} workDir - 工作目录
 * @returns {Promise<{
 *   manager: 'npm'|'yarn'|'pnpm', // 依赖管理器
 *   lockfilePath?: string, // 依赖快照文件路径
 *   droppedDeps?: string[], // 依赖快照中删除的依赖
 * }>}
 */
export async function generateLockfile(rootDir, workDir) {
  const pkgPath = path.join(rootDir, 'package.json');
  const raw = await fs.readFile(pkgPath, 'utf-8');
  const pkg = JSON.parse(raw);

  const droppedDeps = [];

  const depResult = filterDeps(pkg.dependencies);
  const devDepResult = filterDeps(pkg.devDependencies);

  droppedDeps.push(...depResult.dropped, ...devDepResult.dropped);

  const tempPkg = {
    name: pkg.name || 'audit-temp-project',
    private: true,
    version: pkg.version || '0.0.0',
    dependencies: depResult.result,
    devDependencies: devDepResult.result
  };

  const tempPkgPath = path.join(workDir, 'package.json');
  await fs.writeFile(tempPkgPath, JSON.stringify(tempPkg, null, 2));

  // 先用 npm 兜底
  await execAsync('npm install --package-lock-only --ignore-scripts', {
    cwd: workDir
  });

  return {
    manager: 'npm',
    lockfilePath: path.join(workDir, 'package-lock.json'),
    droppedDeps
  };
}
