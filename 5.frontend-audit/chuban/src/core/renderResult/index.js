import ejs from 'ejs';

/**
 * 漏洞严重级别中文映射
 */
const SEVERITY_TEXT = {
  critical: '严重',
  high: '高危',
  moderate: '中危',
  low: '低危'
};

/**
 * 预处理依赖链，避免在 EJS 中写复杂 JS
 */
function preprocessAuditResult(auditResult, packageName) {
  const cloned = JSON.parse(JSON.stringify(auditResult));

  Object.values(cloned.vulnerabilities || {}).forEach((list) => {
    list.forEach((item) => {
      if (!item.depChains || item.depChains.length === 0) {
        item.depChainText = ['当前工程'];
      } else {
        item.depChainText = item.depChains.map((chain) => {
          return (
            '`' +
            packageName +
            '` / ' +
            chain.map((dep) => '`' + dep + '`').join(' / ')
          );
        });
      }
    });
  });

  return cloned;
}

/**
 * 将审计结果渲染为 Markdown
 */
export async function renderResult(auditResult, packageJson) {
  const safeAudit = preprocessAuditResult(auditResult, packageJson.name);

  const template = `
# \`<%= packageJson.name %>\` 安全审计报告

<% if (audit.summary.total === 0) { -%>
✅ **恭喜！**

你的项目及其所有直接、间接依赖中，未发现任何已知安全漏洞。

<% } else { -%>
## 📊 漏洞概览

项目共发现 **<%= audit.summary.total %>** 个安全漏洞：

- **严重漏洞**：<%= audit.summary.critical %> 个
- **高危漏洞**：<%= audit.summary.high %> 个
- **中危漏洞**：<%= audit.summary.moderate %> 个
- **低危漏洞**：<%= audit.summary.low %> 个

---

<% Object.keys(audit.vulnerabilities).forEach(function(level) { -%>
<% const list = audit.vulnerabilities[level]; -%>
<% if (list && list.length > 0) { -%>
## <%= severityText[level] %>漏洞（<%= list.length %> 个）

<% list.forEach(function(item) { -%>
### \`<%= item.name %>\`

**漏洞详情：**

<% item.problems.forEach(function(problem) { -%>
- **描述**：<%= problem.title %>
- **漏洞编号**：\`<%= problem.source %>\`
- **影响版本**：\`<%= problem.range %>\`
- **等级**：<%= severityText[problem.severity] %>
- **参考链接**：<%= problem.url %>
<% }); -%>

**依赖路径：**

<% item.depChainText.forEach(function(text) { -%>
- <%- text %>
<% }); -%>

**漏洞包位置：**

<% if (item.nodes && item.nodes.length > 0) { -%>
<% item.nodes.forEach(function(node) { -%>
- \`<%= node %>\`
<% }); -%>
<% } -%>

---
<% }); -%>
<% } -%>
<% }); -%>
<% } -%>
`;

  return ejs.render(template, {
    audit: safeAudit,
    packageJson,
    severityText: SEVERITY_TEXT
  });
}
