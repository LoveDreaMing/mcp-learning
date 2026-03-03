import fs from 'fs/promises';

/**
 * 解析 npm package-lock.json（兼容 npm 6 / 7+）
 * dependencyPath 统一为 node_modules 风格
 */
export default async function parseNpmLockToDeps(lockfilePath) {
  if (typeof lockfilePath !== 'string') {
    throw new Error(
      `parseNpmLockToDeps: lockfilePath 必须是 string，当前为 ${typeof lockfilePath}`
    );
  }

  const content = await fs.readFile(lockfilePath, 'utf-8');
  const lockJson = JSON.parse(content);

  const flatDeps = [];
  const treeDeps = {};

  // ===== npm 7+（lockfileVersion >= 2）=====
  if (lockJson.packages) {
    for (const [pkgPath, info] of Object.entries(lockJson.packages)) {
      if (!pkgPath || !pkgPath.startsWith('node_modules/')) continue;

      const name = pkgPath.replace(/^node_modules\//, '');
      const version = info.version || 'unknown';

      flatDeps.push({
        name,
        version,
        dependencyPath: pkgPath
      });

      buildTree(treeDeps, pkgPath, { name, version });
    }

    return { flatDeps, treeDeps };
  }

  // ===== npm 6 及以下 =====
  if (lockJson.dependencies) {
    traverseLegacyDeps(
      lockJson.dependencies,
      'node_modules',
      treeDeps,
      flatDeps
    );
    return { flatDeps, treeDeps };
  }

  throw new Error('无法识别的 package-lock.json 结构');
}

/* ================= helpers ================= */

/**
 * npm6 dependencies 递归解析
 * parentPath 始终是 node_modules 风格路径
 */
function traverseLegacyDeps(deps, parentPath, treeNode, flatDeps) {
  for (const [name, info] of Object.entries(deps)) {
    const version = info.version || 'unknown';
    const currentPath = `${parentPath}/${name}`;

    treeNode[name] = {
      name,
      version,
      dependencies: {}
    };

    flatDeps.push({
      name,
      version,
      dependencyPath: currentPath
    });

    if (info.dependencies) {
      traverseLegacyDeps(
        info.dependencies,
        `${currentPath}/node_modules`,
        treeNode[name].dependencies,
        flatDeps
      );
    }
  }
}

/**
 * npm7+ packages -> tree
 */
function buildTree(tree, pkgPath, node) {
  const parts = pkgPath.split('/').slice(1); // remove leading node_modules
  let current = tree;

  for (const part of parts) {
    current[part] ||= {
      name: part,
      version: node.version,
      dependencies: {}
    };
    current = current[part].dependencies;
  }
}
