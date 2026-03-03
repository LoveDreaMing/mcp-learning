import { fetchLocalSnapshot } from './fetchLocal.js';
import { fetchRemoteSnapshot } from './fetchRemote.js';

/**
 * 获取项目快照
 * @param {Object} source - 项目信息对象
 * @param {string} workDir - 工作目录
 * @returns {Promise<Object>} 快照对象
 */
export async function fetchSnapshot(source, workDir) {
  if (source.type === 'remote') {
    return fetchRemoteSnapshot(source.path, workDir);
  }

  return fetchLocalSnapshot(source.path);
}
