import fs from 'fs/promises';
import pkg from '@yarnpkg/lockfile';
const { parse: parseYarnLock } = pkg;

export default async function parseYarnLockToDeps(lockfilePath) {
  const content = await fs.readFile(lockfilePath, 'utf-8');
  const lock = parseYarnLock(content);
  if (lock.type !== 'success') throw new Error('yarn.lock parse failed');

  const parsed = lock.object;
  const flatDeps = [];
  const treeDeps = {};
  const visited = new Set();

  function traverseLockKey(lockKey, parentPath, treeNode) {
    const info = parsed[lockKey];
    if (!info) return;

    // 解析包名
    const nameMatch = lockKey.match(/^(@?[^@]+(?:\/[^@]+)?)@/);
    const name = nameMatch ? nameMatch[1] : lockKey;
    const version = info.version || 'unknown';

    const visitKey = `${name}@${version}`;
    if (visited.has(visitKey)) return;
    visited.add(visitKey);

    // node_modules 风格路径
    const depPath =
      parentPath === ''
        ? `node_modules/${name}`
        : `${parentPath}/node_modules/${name}`;

    treeNode[name] = {
      name,
      version,
      dependencies: {}
    };

    flatDeps.push({
      name,
      version,
      dependencyPath: depPath
    });

    // 子依赖递归
    if (info.dependencies) {
      for (const [childName] of Object.entries(info.dependencies)) {
        // 找对应 lock key
        const childLockKey = Object.keys(parsed).find((k) =>
          k.startsWith(`${childName}@`)
        );
        if (childLockKey) {
          traverseLockKey(childLockKey, depPath, treeNode[name].dependencies);
        }
      }
    }
  }

  // 遍历所有 lock key
  for (const key of Object.keys(parsed)) {
    traverseLockKey(key, '', treeDeps);
  }

  return { flatDeps, treeDeps };
}
