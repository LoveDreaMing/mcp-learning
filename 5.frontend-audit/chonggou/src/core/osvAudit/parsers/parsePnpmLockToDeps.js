import fs from 'fs/promises';
import { parse as parseYaml } from 'yaml';

export default async function parsePnpmLockToDeps(lockfilePath) {
  const content = await fs.readFile(lockfilePath, 'utf-8');
  const lock = parseYaml(content);

  const packages = lock.packages || {};
  const importer = lock.importers?.['.'];
  if (!importer) {
    throw new Error('pnpm-lock.yaml: importers["."] not found');
  }

  const flatDeps = [];
  const treeDeps = {};
  const visited = new Set();

  function normalizeVersion(version) {
    if (typeof version !== 'string') return '';
    // 3.5.27(typescript@5.9.3) => 3.5.27
    return version.split('(')[0];
  }

  function findPackage(name, version) {
    const pureVersion = normalizeVersion(version);
    return (
      packages[`${name}@${pureVersion}`] ||
      Object.entries(packages).find(([k]) =>
        k.startsWith(`${name}@${pureVersion}`)
      )?.[1]
    );
  }

  function traverse(name, version, parentPath, treeNode) {
    const pureVersion = normalizeVersion(version);
    const visitKey = `${name}@${pureVersion}`;
    if (visited.has(visitKey)) return;
    visited.add(visitKey);

    const pkg = findPackage(name, pureVersion);
    if (!pkg) return;

    const depPath =
      parentPath === ''
        ? `node_modules/${name}`
        : `${parentPath}/node_modules/${name}`;

    treeNode[name] = {
      name,
      version: pureVersion,
      dependencies: {}
    };

    flatDeps.push({
      name,
      version: pureVersion,
      dependencyPath: depPath
    });

    if (pkg.dependencies) {
      for (const [childName, childVersion] of Object.entries(
        pkg.dependencies
      )) {
        traverse(childName, childVersion, depPath, treeNode[name].dependencies);
      }
    }
  }

  const rootDeps = {
    ...importer.dependencies,
    ...importer.devDependencies
  };

  for (const [name, meta] of Object.entries(rootDeps)) {
    if (!meta?.version) continue;
    traverse(name, meta.version, '', treeDeps);
  }

  return { flatDeps, treeDeps };
}
