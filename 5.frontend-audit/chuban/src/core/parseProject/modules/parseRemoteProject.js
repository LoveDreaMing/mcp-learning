import fetch from 'node-fetch';

/**
 * 解析 GitHub 存储库 URL，提取 owner 和 repo 信息
 * @param {string} url - GitHub 存储库 URL
 * @returns {Object} 解析后的 owner 和 repo 信息
 * @throws {Error} 无效的 GitHub 存储库 URL
 */
function parseGithubRepo(url) {
  const match = url.match(
    /^https?:\/\/github\.com\/([^/]+)\/([^/]+)(\.git)?\/?$/
  );

  if (!match) {
    throw new Error(`无效的 GitHub 存储库 URL: ${url}`);
  }
  return {
    owner: match[1],
    repo: match[2]
  };
}

/**
 * 解析 GitHub 存储库 URL，获取 package.json 文件内容
 * @param {string} repoUrl - GitHub 存储库 URL
 * @returns {Promise<Object>} package.json 文件内容
 * @throws {Error} 无法获取 package.json 文件
 */
export default async function parseRemoteProject(repoUrl) {
  const { owner, repo } = parseGithubRepo(repoUrl);

  const branches = ['main', 'master'];

  let lastError;

  for (const branch of branches) {
    const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/package.json`;

    try {
      const res = await fetch(rawUrl);

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const text = await res.text();
      return JSON.parse(text);
    } catch (err) {
      lastError = err;
    }
  }

  throw new Error(
    `无法获取 package.json 文件从 ${repoUrl}: ${lastError?.message}`
  );
}
