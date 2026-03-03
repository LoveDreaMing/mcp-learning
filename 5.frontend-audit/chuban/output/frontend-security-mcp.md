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
- **漏洞编号**：`1111906`
- **影响版本**：`&lt;1.25.2`
- **等级**：高危
- **参考链接**：https://github.com/advisories/GHSA-8r9q-7v3j-jr4g

**依赖路径：**

- `frontend-security-mcp` / `@modelcontextprotocol/sdk`

**漏洞包位置：**

- `node_modules/@modelcontextprotocol/sdk`

---

### `hono`

**漏洞详情：**

- **描述**：Hono JWK Auth Middleware has JWT algorithm confusion when JWK lacks &#34;alg&#34; (untrusted header.alg fallback)
- **漏洞编号**：`1112134`
- **影响版本**：`&lt;4.11.4`
- **等级**：高危
- **参考链接**：https://github.com/advisories/GHSA-3vhc-576x-3qv4
- **描述**：Hono JWT Middleware&#39;s JWT Algorithm Confusion via Unsafe Default (HS256) Allows Token Forgery and Auth Bypass
- **漏洞编号**：`1112135`
- **影响版本**：`&lt;4.11.4`
- **等级**：高危
- **参考链接**：https://github.com/advisories/GHSA-f67f-6cw9-8mq4

**依赖路径：**

- `frontend-security-mcp` / `hono`

**漏洞包位置：**

- `node_modules/hono`

---
