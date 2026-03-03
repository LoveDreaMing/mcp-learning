import ejs from 'ejs';

/**
 * 漏洞严重级别中文映射
 */
const SEVERITY_TEXT = {
  critical: '严重',
  high: '高危',
  medium: '中危',
  low: '低危'
};

/**
 * 预处理审计结果，按严重级别分组，并生成依赖链文本
 */
function preprocessAuditResult(auditResult, projectName) {
  const cloned = JSON.parse(JSON.stringify(auditResult));

  // 按 severity 分组
  const grouped = {
    critical: [],
    high: [],
    medium: [],
    low: []
  };

  (cloned.vulnerabilities || []).forEach((vuln) => {
    const level = vuln.severity || 'low';

    // 构建依赖链文本
    if (vuln.depPaths && vuln.depPaths.length > 0) {
      vuln.depChainText = vuln.depPaths.map((path) => {
        return (
          '`' +
          projectName +
          '` / ' +
          path.map((dep) => '`' + dep + '`').join(' / ')
        );
      });
    } else if (vuln.dependencyPath) {
      vuln.depChainText = ['`' + vuln.dependencyPath + '`'];
    } else {
      vuln.depChainText = ['`' + projectName + '`'];
    }

    grouped[level].push(vuln);
  });

  cloned.vulnerabilities = grouped;
  return cloned;
}

/**
 * 将审计结果渲染为 Markdown
 */
export async function renderResult(auditResult, projectName) {
  const audit = preprocessAuditResult(auditResult, projectName);

  const template = `
# \`<%= projectName %>\` 安全审计报告

<% if (audit.total === 0) { -%>
✅ **恭喜！** 当前工程及其所有依赖中，未发现已知漏洞。

<% } else { -%>
## 📊 漏洞概览

共发现 **<%= audit.total %>** 个安全漏洞：

- **严重漏洞**：<%= audit.severityCount.critical %> 个
- **高危漏洞**：<%= audit.severityCount.high %> 个
- **中危漏洞**：<%= audit.severityCount.medium %> 个
- **低危漏洞**：<%= audit.severityCount.low %> 个

---

<% Object.keys(audit.vulnerabilities).forEach(function(level) { -%>
<% const list = audit.vulnerabilities[level]; -%>
<% if (list && list.length > 0) { -%>
## <%= SEVERITY_TEXT[level] %>漏洞（<%= list.length %> 个）

<% list.forEach(function(item) { -%>
### \`<%= item.package %>@<%= item.version %>\`

**漏洞详情：**
- **漏洞 ID**：\`<%= item.id %>\`
- **描述**：<%= item.summary %>
<% if (item.affectedRange) { -%>
- **影响范围**：\`<%= item.affectedRange %>\`
<% } -%>
- **风险等级**：<%= SEVERITY_TEXT[item.severity] %>

<% if (item.references && item.references.length > 0) { -%>
- **参考链接**：
<% item.references.forEach(function(ref) { -%>
  - <%= ref.url || JSON.stringify(ref) %>
<% }); -%>
<% } -%>

**依赖路径：**
<% item.depChainText.forEach(function(text) { -%>
- <%- text %>
<% }); -%>

---
<% }); -%>
<% } -%>
<% }); -%>
<% } -%>
`;

  return ejs.render(template, {
    audit,
    projectName,
    SEVERITY_TEXT
  });
}
