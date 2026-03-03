/**
 * runAudit/modules/currentAudit.js
 *
 * 提供对当前工程的远程安全审计功能
 * 包含：
 * 1. remoteAudit：向 npm 官方审计接口请求指定依赖的安全审计信息
 * 2. currentAudit：获取当前工程的审计结果，规范化为标准对象
 */

import fetch from 'node-fetch';

const NPM_AUDIT_URL = 'https://registry.npmjs.org/-/npm/v1/security/audits';

/**
 * 调用 npm 安全审计接口获取指定依赖的远程审计信息
 * @param {string} packageName - 依赖包名
 * @param {string} packageVersion - 依赖包版本
 * @returns {Promise<Object>} 返回 npm audit 的 JSON 响应
 */
export async function remoteAudit(packageName, packageVersion) {
  const body = {
    name: 'example-audit', // 工程名随意写，接口要求
    version: '1.0.0', // 工程版本随意写
    requires: {
      [packageName]: packageVersion
    },
    dependencies: {
      [packageName]: {
        version: packageVersion
      }
    }
  };

  const response = await fetch(NPM_AUDIT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error(
      `Remote audit failed: ${response.status} ${response.statusText}`
    );
  }

  return await response.json();
}

/**
 * 严重性等级映射，用于计算当前工程的最高严重性
 */
const SEVERITY_LEVELS = {
  info: 0,
  low: 1,
  moderate: 2,
  high: 3,
  critical: 4
};

/**
 * 获取当前工程的审计结果
 * @param {string} name - 当前工程包名
 * @param {string} version - 当前工程版本
 * @returns {Promise<{
 *   name: string,
 *   range: string,
 *   nodes: string[],
 *   depChains: any[],
 *   problems: any[],
 *   severity: string
 * } | null>} 返回审计结果对象或 null（没有 advisory）
 */
export async function currentAudit(name, version) {
  // 1️⃣ 获取远程审计数据
  const auditData = await remoteAudit(name, version);

  // 2️⃣ 如果没有 advisory 数据，则返回 null
  if (!auditData.advisories || Object.keys(auditData.advisories).length === 0) {
    return null;
  }

  // 3️⃣ 构建结果对象
  const result = {
    name,
    range: version,
    nodes: ['.'], // 当前工程节点
    depChains: [], // 当前工程依赖链，目前为空
    problems: [], // 存放漏洞详情
    severity: 'info' // 默认最低严重性
  };

  let maxSeverity = 'info';

  // 4️⃣ 将 advisory 转换为 problems 列表
  const advisories = Object.values(auditData.advisories);
  result.problems = advisories.map((advisory) => {
    const problem = {
      source: advisory.id,
      name,
      dependency: name,
      title: advisory.title,
      url: advisory.url,
      severity: advisory.severity,
      cwe: advisory.cwe || null,
      cvss: advisory.cvss || null,
      range: advisory.vulnerable_versions
    };

    // 更新最高严重性
    if (SEVERITY_LEVELS[problem.severity] > SEVERITY_LEVELS[maxSeverity]) {
      maxSeverity = problem.severity;
    }

    return problem;
  });

  result.severity = maxSeverity;

  return result;
}
