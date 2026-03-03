import fetch from 'node-fetch';

/**
 * 将 GitHub 仓库地址解析成对象
 * @param {string} url - GitHub 仓库地址，兼容仓库根目录(如：https://github.com/vuejs/core) 和 仓库子路径(如：https://github.com/LoveDreaMing/mcp-learning/tree/main/5.frontend-audit/targets/locked-npm)
 * @returns {{owner: string, repo: string, subPath: string}} - 解析后的对象
 * @throws {Error} url 不是有效的 GitHub 仓库地址
 */
export function parseGithubRepo(url) {
  const match = url.match(
    /^https?:\/\/github\.com\/([^/]+)\/([^/]+)(?:\/tree\/[^/]+\/(.+))?/
  );

  if (!match) {
    throw new Error(`无效的 GitHub 仓库地址: ${url}`);
  }

  return {
    owner: match[1],
    repo: match[2].replace(/\.git$/, ''),
    subPath: match[3] || '' // 没有就是仓库根
  };
}

async function fetchRawFile(owner, repo, branch, filePath) {
  const url = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${filePath}`;

  console.log('url', url);
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  return res.text();
}

export async function fetchFromGithub(owner, repo, filePath) {
  const branches = ['main', 'master'];
  let lastError;

  for (const branch of branches) {
    try {
      return await fetchRawFile(owner, repo, branch, filePath);
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError;
}
