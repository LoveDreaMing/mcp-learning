export default function normalizeOSVResult(vulns) {
  const result = {
    summary: {
      total: 0,
      critical: 0,
      high: 0,
      moderate: 0,
      low: 0
    },
    vulnerabilities: {
      critical: [],
      high: [],
      moderate: [],
      low: []
    }
  };

  const grouped = new Map();

  for (const vuln of vulns) {
    const severity = normalizeSeverity(vuln); // critical / high / moderate / low

    for (const affected of vuln.affected || []) {
      const pkg = affected.package;
      if (!pkg) continue;

      const key = pkg.name;

      if (!grouped.has(key)) {
        grouped.set(key, {
          name: pkg.name,
          problems: [],
          depChains: [], // OSV 没有，后面兜底
          nodes: []
        });
      }

      const item = grouped.get(key);

      item.problems.push({
        title: vuln.summary || vuln.details || 'OSV 漏洞',
        source: vuln.id,
        range: formatAffectedRange(affected),
        severity,
        url: (vuln.references || []).map((r) => r.url).join(', ')
      });
    }
  }

  for (const [, item] of grouped) {
    const severity = item.problems[0].severity;

    result.vulnerabilities[severity].push(item);
    result.summary[severity]++;
    // result.summary.total += item.problems.length;
    result.summary.total++;
  }

  return result;
}

/**
 * 标准化 OSV 漏洞的严重程度。
 * 如果漏洞具有 database_specific.severity 字段，则使用该字段的值。
 * 否则，默认设置为“moderate”（中等）。
 * @param {Object} vuln - OSV 漏洞对象。
 * @returns {String} 标准化后的严重程度，取值为“critical”（严重）、“high”（高）、“moderate”（中等）或“low”（低）。
 */
function normalizeSeverity(vuln) {
  // 优先使用 database_specific.severity
  const dbSeverity = vuln.database_specific?.severity;
  if (dbSeverity) {
    switch (dbSeverity.toUpperCase()) {
      case 'CRITICAL':
        return 'critical';
      case 'HIGH':
        return 'high';
      case 'MODERATE':
      case 'MEDIUM':
        return 'moderate';
      case 'LOW':
        return 'low';
    }
  }
  console.log('没有dbSeverity', vuln);
  return 'moderate';
}

function formatAffectedRange(affected) {
  if (affected.versions?.length) {
    return affected.versions.join(', ');
  }

  if (affected.ranges?.length) {
    return affected.ranges
      .map((r) =>
        r.events
          .map((e) =>
            e.introduced ? `>= ${e.introduced}` : e.fixed ? `< ${e.fixed}` : ''
          )
          .join(' ')
      )
      .join(', ');
  }

  return '未知';
}
