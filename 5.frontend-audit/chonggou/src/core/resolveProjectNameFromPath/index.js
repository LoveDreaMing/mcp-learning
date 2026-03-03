import path from 'path';

/**
 * 从给定的项目路径解析项目名称。
 *
 * @param {string} projectPath - 项目路径。
 * @returns {string} 解析后的项目名称。
 *
 */
export function resolveProjectNameFromPath(projectPath) {
  return path.basename(projectPath.replace(/\/$/, ''));
}
