# `frontend-security-mcp` 安全审计报告

## 📊 漏洞概览

项目共发现 **2** 个安全漏洞：

- **严重漏洞**：0 个
- **高危漏洞**：2 个
- **中危漏洞**：0 个
- **低危漏洞**：0 个

---

## 高危漏洞（2 个）

### `@modelcontextprotocol/sdk`

**漏洞详情：**

- **描述**：Anthropic&#39;s MCP TypeScript SDK has a ReDoS vulnerability
- **漏洞编号**：`GHSA-8r9q-7v3j-jr4g`
- **影响版本**：`&gt;= 0 &lt; 1.25.2`
- **等级**：高危
- **参考链接**：https://github.com/modelcontextprotocol/typescript-sdk/security/advisories/GHSA-cqwc-fm46-7fff, https://nvd.nist.gov/vuln/detail/CVE-2026-0621, https://github.com/modelcontextprotocol/typescript-sdk/issues/965, https://github.com/modelcontextprotocol/typescript-sdk/commit/b392f02ffcf37c088dbd114fedf25026ec3913d3, https://github.com/modelcontextprotocol/typescript-sdk, https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v1.25.2, https://www.vulncheck.com/advisories/mcp-typescript-sdk-uritemplate-exploded-array-pattern-redos

**依赖路径：**

- 当前工程

**漏洞包位置：**

---

### `hono`

**漏洞详情：**

- **描述**：Hono JWK Auth Middleware has JWT algorithm confusion when JWK lacks &#34;alg&#34; (untrusted header.alg fallback)
- **漏洞编号**：`GHSA-3vhc-576x-3qv4`
- **影响版本**：`&gt;= 0 &lt; 4.11.4`
- **等级**：高危
- **参考链接**：https://github.com/honojs/hono/security/advisories/GHSA-3vhc-576x-3qv4, https://nvd.nist.gov/vuln/detail/CVE-2026-22818, https://github.com/honojs/hono/commit/190f6e28e2ca85ce3d1f2f54db1310f5f3eab134, https://github.com/honojs/hono

**依赖路径：**

- 当前工程

**漏洞包位置：**

---
