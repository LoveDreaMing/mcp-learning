import fs from 'fs';
import path from 'path';

export default async function parseLockFileToDeps(workDir) {
  const lockPath = path.join(workDir, 'package-lock.json');
  const lock = JSON.parse(await fs.promises.readFile(lockPath, 'utf-8'));

  // console.log('lock===>', lock);

  const deps = new Map();

  // npm v7+ 的扁平化 packages
  if (lock.packages) {
    for (const [pkgPath, info] of Object.entries(lock.packages)) {
      // 忽略顶层 ""，只取 node_modules 下的包
      if (pkgPath === '') continue;
      if (!info.version) continue;
      // 取包名：node_modules/lodash → lodash
      const name = pkgPath.replace(/^node_modules\//, '');
      deps.set(`${name}@${info.version}`, {
        name,
        version: info.version,
        ecosystem: 'npm'
      });
    }
  } else if (lock.dependencies) {
    // npm v6 或旧格式 fallback
    function walk(dependencies) {
      if (!dependencies) return;
      for (const [name, info] of Object.entries(dependencies)) {
        if (info.version) {
          deps.set(`${name}@${info.version}`, {
            name,
            version: info.version,
            ecosystem: 'npm'
          });
        }
        walk(info.dependencies);
      }
    }
    walk(lock.dependencies);
  }

  return [...deps.values()];
}
