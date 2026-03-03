import parseLockFileToDeps from './modules/parseLockFileToDeps.js';
import queryOSVBatch from './modules/queryOSVBatch.js';
import fetchVulnDetails from './modules/fetchVulnDetails.js';
import normalizeOSVResult from './modules/normalizeOSVResult.js';

export async function osvAudit(workDir) {
  // 1. 解析锁文件 → 扁平依赖
  const deps = await parseLockFileToDeps(workDir);
  // console.log('deps===>', deps.length, deps);

  // 2. 构造 OSV querybatch
  const queryResults = await queryOSVBatch(deps);
  // console.log('queryResults===>', queryResults);

  // 3. 拉取完整漏洞详情
  const vulns = await fetchVulnDetails(queryResults);
  // console.log('vulns===>', vulns.length, vulns);

  // 4. 归一化为你现有的审计结果结构
  return normalizeOSVResult(vulns);
}
