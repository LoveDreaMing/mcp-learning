/**
 * 获取本地项目快照
 * @param {string} projectPath - 本地项目路径
 * @returns {Promise<{
 *   rootDir: string, // 项目根目录
 * }>}
 */
export async function fetchLocalSnapshot(projectPath) {
  return {
    rootDir: projectPath,
  };
}
