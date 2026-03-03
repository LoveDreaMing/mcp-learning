import { parseGithubRepo, fetchFromGithub } from '../../../utils/github.js';

export async function fetchRemoteSnapshot(projectUrl) {
  const { owner, repo, subPath } = parseGithubRepo(projectUrl);

  console.log('owner==>', owner, 'repo==>', repo, 'subPath==>', subPath);

  const lockCandidates = [
    { manager: 'pnpm', filename: 'pnpm-lock.yaml' },
    { manager: 'yarn', filename: 'yarn.lock' },
    { manager: 'npm', filename: 'package-lock.json' }
  ];

  for (const item of lockCandidates) {
    try {
      const path = subPath ? `${subPath}/${item.filename}` : item.filename;

      const content = await fetchFromGithub(owner, repo, path);

      return {
        type: 'remote',
        repo: { owner, repo, subPath },
        files: {
          lockfile: {
            manager: item.manager,
            filename: item.filename,
            content
          }
        }
      };
    } catch {
      // ⚠️ 注意：这里不能 throw
      continue;
    }
  }

  // fallback package.json
  try {
    const path = subPath ? `${subPath}/package.json` : 'package.json';
    const pkgText = await fetchFromGithub(owner, repo, path);

    return {
      type: 'remote',
      repo: { owner, repo, subPath },
      files: {
        packageJson: JSON.parse(pkgText)
      }
    };
  } catch {
    throw new Error(
      `无法从 GitHub 获取 lock 或 package.json：${owner}/${repo}`
    );
  }
}
