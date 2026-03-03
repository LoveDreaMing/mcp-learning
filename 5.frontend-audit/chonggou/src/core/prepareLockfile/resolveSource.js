import fs from 'fs';

/**
 * 根据 projectPath，判断它是远程还是本地的，并返回一个对象
 * @param {string} projectPath
 * @returns {{type: 'remote'|'local', path: string}}
 * @throws {Error}  projectPath 不是字符串，或者无法识别的 projectPath
 */
export function resolveSource(projectPath) {
  if (typeof projectPath !== 'string') {
    throw new Error('projectPath 必须是字符串');
  }

  if (projectPath.startsWith('http://') || projectPath.startsWith('https://')) {
    return {
      type: 'remote',
      path: projectPath
    };
  }

  if (fs.existsSync(projectPath)) {
    return {
      type: 'local',
      path: projectPath
    };
  }

  throw new Error(`无法识别的 projectPath：${projectPath}`);
}
