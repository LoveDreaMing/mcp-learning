import Cvss from 'cvss-calculator';

/**
 * 归一化 OSV 审计结果
 * @param {Array<{dep: object, vuln: object}>} records
 */
export default function normalizeOSVResult(records) {
  const vulnerabilities = [];
  const depVulnMap = new Map();
  const severityCount = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0
  };

  for (const { dep, vuln } of records) {
    const severity = extractSeverity(vuln);

    // 构建完整漏洞信息对象
    const vulnEntry = {
      id: vuln.id,
      summary: vuln.summary || vuln.details || '',
      details: vuln.details || '',
      aliases: vuln.aliases || [],
      modified: vuln.modified || '',
      published: vuln.published || '',
      severity,
      package: dep.name,
      version: dep.version,
      dependencyPath: dep.dependencyPath,
      references: vuln.references || [],
      affected: vuln.affected || [],
      database_specific: vuln.database_specific || {},
      schema_version: vuln.schema_version || ''
    };

    vulnerabilities.push(vulnEntry);

    // 维护依赖到漏洞的映射
    if (!depVulnMap.has(dep.dependencyPath)) {
      depVulnMap.set(dep.dependencyPath, []);
    }
    depVulnMap.get(dep.dependencyPath).push(vuln.id);

    if (severityCount[severity] !== undefined) {
      severityCount[severity]++;
    }
  }

  return {
    vulnerabilities,
    depVulnMap,
    severityCount,
    total: vulnerabilities.length
  };
}

/**
 * 提取漏洞的严重级别
 *
 * 1. 优先用 CVSS 评分
 * 2. fallback 到 GitHub 定性评级
 * 3. 最后兜底
 *
 * @param {Object} vuln - a vulnerability entry
 * @returns {string} - the severity of the vulnerability
 */
function extractSeverity(vuln) {
  // 1. 优先用 CVSS 评分
  const cvssItem = (vuln.severity || []).find(s => s.type === 'CVSS_V3');

  if (cvssItem?.score) {
    try {
      const cvssObj = new Cvss(cvssItem.score);
      const score = cvssObj.getBaseScore();

      if (score >= 9) return 'critical';
      if (score >= 7) return 'high';
      if (score >= 4) return 'medium';
      return 'low';
    } catch {}
  }

  // 2. fallback 到 GitHub 定性评级
  const gh = vuln.database_specific?.severity;
  if (gh === 'CRITICAL') return 'critical';
  if (gh === 'HIGH') return 'high';
  if (gh === 'MODERATE') return 'medium';
  if (gh === 'LOW') return 'low';

  // 3. 最后兜底
  return 'medium';
}
