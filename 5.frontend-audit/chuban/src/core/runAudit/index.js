import { npmAudit } from './modules/npmAudit.js';
import { normalizeAuditResult } from './modules/normalizeAuditResult.js';
import { currentAudit } from './modules/currentAudit.js';

export async function runAudit(workDir, packageJson) {
  const rawAudit = await npmAudit(workDir); // 在指定目录执行 npm audit 并返回 JSON 对象
  const normalized = normalizeAuditResult(rawAudit); // 规范化 npm audit 原始结果

  // const current = await currentAudit(packageJson.name, packageJson.version); // 获取当前工程的审计结果，规范化为标准对象

  // if (current && normalized.vulnerabilities[current.severity]) {
  //   normalized.vulnerabilities[current.severity].unshift(current);
  // }

  const vuls = normalized.vulnerabilities;
  normalized.summary = {
    total: Object.values(vuls).reduce(
      (sum, list) => sum + (list?.length || 0),
      0
    ),
    critical: vuls.critical?.length || 0,
    high: vuls.high?.length || 0,
    moderate: vuls.moderate?.length || 0,
    low: vuls.low?.length || 0
  };

  return normalized;
}
