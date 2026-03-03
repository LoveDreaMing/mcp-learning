import { getDependencyChains } from './getDepChains.js';

/**
 * 规范化 npm audit 原始结果
 * 输出按严重等级分组的漏洞结构
 */
export function normalizeAuditResult(auditResult) {
  return {
    vulnerabilities: normalizeVulnerabilities(
      auditResult?.vulnerabilities || {}
    )
  };
}

/**
 * 按 severity 分组漏洞
 */
function normalizeVulnerabilities(vulnerabilityMap) {
  const grouped = {
    critical: [],
    high: [],
    moderate: [],
    low: []
  };

  for (const vuln of Object.values(vulnerabilityMap)) {
    const normalized = normalizeSingleVulnerability(vuln, vulnerabilityMap);
    if (!normalized) continue;

    grouped[normalized.severity].push(normalized);
  }

  return grouped;
}

/**
 * 规范化单个漏洞节点
 * npm audit(v2) 中，一个漏洞可能由多个 advisory 组成（via）
 */
function normalizeSingleVulnerability(vulnNode, nodeMap) {
  const problems = extractProblems(vulnNode.via);

  // 没有真正的 advisory（只有 string 引用）可以忽略
  if (problems.length === 0) return null;

  return {
    name: vulnNode.name,
    severity: vulnNode.severity,
    problems,
    nodes: vulnNode.nodes || [],
    depChains: getDependencyChains(vulnNode, nodeMap)
  };
}

/**
 * 从 via 字段中提取真实的漏洞描述
 */
function extractProblems(via = []) {
  return via.filter((item) => typeof item === 'object');
}
