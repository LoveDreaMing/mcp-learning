import parseNpmLockToDeps from './parsers/parseNpmLockToDeps.js';
import parseYarnLockToDeps from './parsers/parseYarnLockToDeps.js';
import parsePnpmLockToDeps from './parsers/parsePnpmLockToDeps.js';

import queryOSVBatch from './modules/queryOSVBatch.js';
import fetchVulnDetails from './modules/fetchVulnDetails.js';
import normalizeOSVResult from './modules/normalizeOSVResult.js';

export async function osvAudit(context) {
  const { manager, lockfilePath } = context;

  let parseResult;
  switch (manager) {
    case 'npm':
      parseResult = await parseNpmLockToDeps(lockfilePath);
      break;
    case 'yarn':
      parseResult = await parseYarnLockToDeps(lockfilePath);
      break;
    case 'pnpm':
      parseResult = await parsePnpmLockToDeps(lockfilePath);
      break;
    default:
      throw new Error(`不支持的包管理器: ${manager}`);
  }

  const { flatDeps, treeDeps } = parseResult;
  // console.log('parseResult==>', JSON.stringify(parseResult));

  const queryResults = await queryOSVBatch(flatDeps); // 批量请求 OSV API
  // console.log('queryResults==>', JSON.stringify(queryResults));

  const vulns = await fetchVulnDetails(queryResults, flatDeps); // 根据 OSV 查询结果和依赖项列表，fetch 完整的漏洞信息
  console.log('vulns==>', vulns);

  const normalized = normalizeOSVResult(vulns); // 归一化 OSV 审计结果
  console.log('normalized==>', normalized);

  // 🔥 把树形结构保存在结果里
  return {
    ...normalized,
    treeDeps
  };
}
