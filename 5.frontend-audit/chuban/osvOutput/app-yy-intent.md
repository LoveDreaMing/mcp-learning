
# `app-yy-intent` 安全审计报告

## 📊 漏洞概览

项目共发现 **27** 个安全漏洞：

- **严重漏洞**：1 个
- **高危漏洞**：8 个
- **中危漏洞**：10 个
- **低危漏洞**：8 个

---

## 严重漏洞（1 个）

### `form-data`

**漏洞详情：**

- **描述**：form-data uses unsafe random function in form-data for choosing boundary
- **漏洞编号**：`GHSA-fjxv-7rqg-78g4`
- **影响版本**：`&gt;= 0 &lt; 2.5.4`
- **等级**：严重
- **参考链接**：https://github.com/form-data/form-data/security/advisories/GHSA-fjxv-7rqg-78g4, https://nvd.nist.gov/vuln/detail/CVE-2025-7783, https://github.com/form-data/form-data/commit/3d1723080e6577a66f17f163ecd345a21d8d0fd0, https://github.com/benweissmann/CVE-2025-7783-poc, https://github.com/form-data/form-data, https://lists.debian.org/debian-lts-announce/2025/07/msg00023.html
- **描述**：form-data uses unsafe random function in form-data for choosing boundary
- **漏洞编号**：`GHSA-fjxv-7rqg-78g4`
- **影响版本**：`&gt;= 3.0.0 &lt; 3.0.4`
- **等级**：严重
- **参考链接**：https://github.com/form-data/form-data/security/advisories/GHSA-fjxv-7rqg-78g4, https://nvd.nist.gov/vuln/detail/CVE-2025-7783, https://github.com/form-data/form-data/commit/3d1723080e6577a66f17f163ecd345a21d8d0fd0, https://github.com/benweissmann/CVE-2025-7783-poc, https://github.com/form-data/form-data, https://lists.debian.org/debian-lts-announce/2025/07/msg00023.html
- **描述**：form-data uses unsafe random function in form-data for choosing boundary
- **漏洞编号**：`GHSA-fjxv-7rqg-78g4`
- **影响版本**：`&gt;= 4.0.0 &lt; 4.0.4`
- **等级**：严重
- **参考链接**：https://github.com/form-data/form-data/security/advisories/GHSA-fjxv-7rqg-78g4, https://nvd.nist.gov/vuln/detail/CVE-2025-7783, https://github.com/form-data/form-data/commit/3d1723080e6577a66f17f163ecd345a21d8d0fd0, https://github.com/benweissmann/CVE-2025-7783-poc, https://github.com/form-data/form-data, https://lists.debian.org/debian-lts-announce/2025/07/msg00023.html

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
## 高危漏洞（8 个）

### `axios`

**漏洞详情：**

- **描述**：Axios is vulnerable to DoS attack through lack of data size check
- **漏洞编号**：`GHSA-4hjh-wcwx-xvwj`
- **影响版本**：`&gt;= 1.0.0 &lt; 1.12.0`
- **等级**：高危
- **参考链接**：https://github.com/axios/axios/security/advisories/GHSA-4hjh-wcwx-xvwj, https://nvd.nist.gov/vuln/detail/CVE-2025-58754, https://github.com/axios/axios/pull/7011, https://github.com/axios/axios/pull/7034, https://github.com/axios/axios/commit/945435fc51467303768202250debb8d4ae892593, https://github.com/axios/axios/commit/a1b1d3f073a988601583a604f5f9f5d05a3d0b67, https://github.com/axios/axios, https://github.com/axios/axios/releases/tag/v0.30.2, https://github.com/axios/axios/releases/tag/v1.12.0
- **描述**：Axios is vulnerable to DoS attack through lack of data size check
- **漏洞编号**：`GHSA-4hjh-wcwx-xvwj`
- **影响版本**：`&gt;= 0 &lt; 0.30.2`
- **等级**：高危
- **参考链接**：https://github.com/axios/axios/security/advisories/GHSA-4hjh-wcwx-xvwj, https://nvd.nist.gov/vuln/detail/CVE-2025-58754, https://github.com/axios/axios/pull/7011, https://github.com/axios/axios/pull/7034, https://github.com/axios/axios/commit/945435fc51467303768202250debb8d4ae892593, https://github.com/axios/axios/commit/a1b1d3f073a988601583a604f5f9f5d05a3d0b67, https://github.com/axios/axios, https://github.com/axios/axios/releases/tag/v0.30.2, https://github.com/axios/axios/releases/tag/v1.12.0
- **描述**：axios Requests Vulnerable To Possible SSRF and Credential Leakage via Absolute URL
- **漏洞编号**：`GHSA-jr5f-v2jv-69x6`
- **影响版本**：`&gt;= 1.0.0 &lt; 1.8.2`
- **等级**：高危
- **参考链接**：https://github.com/axios/axios/security/advisories/GHSA-jr5f-v2jv-69x6, https://nvd.nist.gov/vuln/detail/CVE-2025-27152, https://github.com/axios/axios/issues/6463, https://github.com/axios/axios/pull/6829, https://github.com/axios/axios/commit/02c3c69ced0f8fd86407c23203835892313d7fde, https://github.com/axios/axios/commit/fb8eec214ce7744b5ca787f2c3b8339b2f54b00f, https://github.com/axios/axios, https://github.com/axios/axios/releases/tag/v1.8.2
- **描述**：axios Requests Vulnerable To Possible SSRF and Credential Leakage via Absolute URL
- **漏洞编号**：`GHSA-jr5f-v2jv-69x6`
- **影响版本**：`&gt;= 0 &lt; 0.30.0`
- **等级**：高危
- **参考链接**：https://github.com/axios/axios/security/advisories/GHSA-jr5f-v2jv-69x6, https://nvd.nist.gov/vuln/detail/CVE-2025-27152, https://github.com/axios/axios/issues/6463, https://github.com/axios/axios/pull/6829, https://github.com/axios/axios/commit/02c3c69ced0f8fd86407c23203835892313d7fde, https://github.com/axios/axios/commit/fb8eec214ce7744b5ca787f2c3b8339b2f54b00f, https://github.com/axios/axios, https://github.com/axios/axios/releases/tag/v1.8.2
- **描述**：Axios Cross-Site Request Forgery Vulnerability
- **漏洞编号**：`GHSA-wf5p-g6vw-rhxx`
- **影响版本**：`&gt;= 1.0.0 &lt; 1.6.0`
- **等级**：中危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2023-45857, https://github.com/axios/axios/issues/6006, https://github.com/axios/axios/issues/6022, https://github.com/axios/axios/pull/6028, https://github.com/axios/axios/pull/6091, https://github.com/axios/axios/commit/2755df562b9c194fba6d8b609a383443f6a6e967, https://github.com/axios/axios/commit/96ee232bd3ee4de2e657333d4d2191cd389e14d0, https://github.com/axios/axios, https://github.com/axios/axios/releases/tag/v0.28.0, https://github.com/axios/axios/releases/tag/v1.6.0, https://security.netapp.com/advisory/ntap-20240621-0006, https://security.snyk.io/vuln/SNYK-JS-AXIOS-6032459
- **描述**：Axios Cross-Site Request Forgery Vulnerability
- **漏洞编号**：`GHSA-wf5p-g6vw-rhxx`
- **影响版本**：`&gt;= 0.8.1 &lt; 0.28.0`
- **等级**：中危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2023-45857, https://github.com/axios/axios/issues/6006, https://github.com/axios/axios/issues/6022, https://github.com/axios/axios/pull/6028, https://github.com/axios/axios/pull/6091, https://github.com/axios/axios/commit/2755df562b9c194fba6d8b609a383443f6a6e967, https://github.com/axios/axios/commit/96ee232bd3ee4de2e657333d4d2191cd389e14d0, https://github.com/axios/axios, https://github.com/axios/axios/releases/tag/v0.28.0, https://github.com/axios/axios/releases/tag/v1.6.0, https://security.netapp.com/advisory/ntap-20240621-0006, https://security.snyk.io/vuln/SNYK-JS-AXIOS-6032459

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `body-parser`

**漏洞详情：**

- **描述**：body-parser vulnerable to denial of service when url encoding is enabled
- **漏洞编号**：`GHSA-qwcr-r2fm-qrc7`
- **影响版本**：`&gt;= 0 &lt; 1.20.3`
- **等级**：高危
- **参考链接**：https://github.com/expressjs/body-parser/security/advisories/GHSA-qwcr-r2fm-qrc7, https://nvd.nist.gov/vuln/detail/CVE-2024-45590, https://github.com/expressjs/body-parser/commit/b2695c4450f06ba3b0ccf48d872a229bb41c9bce, https://github.com/expressjs/body-parser

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `cross-spawn`

**漏洞详情：**

- **描述**：Regular Expression Denial of Service (ReDoS) in cross-spawn
- **漏洞编号**：`GHSA-3xgq-45jj-v275`
- **影响版本**：`&gt;= 7.0.0 &lt; 7.0.5`
- **等级**：高危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2024-21538, https://github.com/moxystudio/node-cross-spawn/issues/165, https://github.com/moxystudio/node-cross-spawn/pull/160, https://github.com/moxystudio/node-cross-spawn/commit/5ff3a07d9add449021d806e45c4168203aa833ff, https://github.com/moxystudio/node-cross-spawn/commit/640d391fde65388548601d95abedccc12943374f, https://github.com/moxystudio/node-cross-spawn/commit/d35c865b877d2f9ded7c1ed87521c2fdb689c8dd, https://github.com/moxystudio/node-cross-spawn, https://security.snyk.io/vuln/SNYK-JAVA-ORGWEBJARSNPM-8366349, https://security.snyk.io/vuln/SNYK-JS-CROSSSPAWN-8303230
- **描述**：Regular Expression Denial of Service (ReDoS) in cross-spawn
- **漏洞编号**：`GHSA-3xgq-45jj-v275`
- **影响版本**：`&gt;= 0 &lt; 6.0.6`
- **等级**：高危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2024-21538, https://github.com/moxystudio/node-cross-spawn/issues/165, https://github.com/moxystudio/node-cross-spawn/pull/160, https://github.com/moxystudio/node-cross-spawn/commit/5ff3a07d9add449021d806e45c4168203aa833ff, https://github.com/moxystudio/node-cross-spawn/commit/640d391fde65388548601d95abedccc12943374f, https://github.com/moxystudio/node-cross-spawn/commit/d35c865b877d2f9ded7c1ed87521c2fdb689c8dd, https://github.com/moxystudio/node-cross-spawn, https://security.snyk.io/vuln/SNYK-JAVA-ORGWEBJARSNPM-8366349, https://security.snyk.io/vuln/SNYK-JS-CROSSSPAWN-8303230

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `node-forge`

**漏洞详情：**

- **描述**：node-forge has ASN.1 Unbounded Recursion
- **漏洞编号**：`GHSA-554w-wpv2-vw27`
- **影响版本**：`&gt;= 0 &lt; 1.3.2`
- **等级**：高危
- **参考链接**：https://github.com/digitalbazaar/forge/security/advisories/GHSA-554w-wpv2-vw27, https://github.com/digitalbazaar/forge/commit/260425c6167a38aae038697132483b5517b26451, https://github.com/digitalbazaar/forge
- **描述**：node-forge has an Interpretation Conflict vulnerability via its ASN.1 Validator Desynchronization
- **漏洞编号**：`GHSA-5gfm-wpxj-wjgq`
- **影响版本**：`&gt;= 0 &lt; 1.3.2`
- **等级**：高危
- **参考链接**：https://github.com/digitalbazaar/forge/security/advisories/GHSA-5gfm-wpxj-wjgq, https://github.com/digitalbazaar/forge/pull/1124, https://github.com/digitalbazaar/forge, https://github.com/digitalbazaar/forge/blob/2bb97afb5058285ef09bcf1d04d6bd6b87cffd58/lib/asn1.js#L1153, https://github.com/digitalbazaar/forge/blob/2bb97afb5058285ef09bcf1d04d6bd6b87cffd58/lib/ed25519.js#L81, https://github.com/digitalbazaar/forge/blob/2bb97afb5058285ef09bcf1d04d6bd6b87cffd58/lib/pbe.js#L363, https://github.com/digitalbazaar/forge/blob/2bb97afb5058285ef09bcf1d04d6bd6b87cffd58/lib/pkcs12.js#L328, https://github.com/digitalbazaar/forge/blob/2bb97afb5058285ef09bcf1d04d6bd6b87cffd58/lib/pkcs7.js#L90, https://github.com/digitalbazaar/forge/blob/2bb97afb5058285ef09bcf1d04d6bd6b87cffd58/lib/rsa.js#L1167, https://github.com/digitalbazaar/forge/blob/2bb97afb5058285ef09bcf1d04d6bd6b87cffd58/lib/x509.js#L667, https://kb.cert.org/vuls/id/521113, https://www.kb.cert.org/vuls/id/521113, https://www.npmjs.com/package/node-forge
- **描述**：node-forge is vulnerable to ASN.1 OID Integer Truncation
- **漏洞编号**：`GHSA-65ch-62r8-g69g`
- **影响版本**：`&gt;= 0 &lt; 1.3.2`
- **等级**：中危
- **参考链接**：https://github.com/digitalbazaar/forge/security/advisories/GHSA-65ch-62r8-g69g, https://nvd.nist.gov/vuln/detail/CVE-2025-66030, https://github.com/digitalbazaar/forge/commit/3e0c35ace169cfca529a3e547a7848dc7bf57fdb, https://github.com/digitalbazaar/forge

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `parse-git-config`

**漏洞详情：**

- **描述**：Prototype Pollution Vulnerability in parse-git-config
- **漏洞编号**：`GHSA-8g77-54rh-46hx`
- **影响版本**：`&gt;= 0 `
- **等级**：高危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2025-25975, https://github.com/jonschlinkert/parse-git-config/issues/14, https://github.com/jonschlinkert/parse-git-config

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `path-to-regexp`

**漏洞详情：**

- **描述**：path-to-regexp outputs backtracking regular expressions
- **漏洞编号**：`GHSA-9wv6-86v2-598j`
- **影响版本**：`&gt;= 0.2.0 &lt; 1.9.0`
- **等级**：高危
- **参考链接**：https://github.com/pillarjs/path-to-regexp/security/advisories/GHSA-9wv6-86v2-598j, https://nvd.nist.gov/vuln/detail/CVE-2024-45296, https://github.com/pillarjs/path-to-regexp/commit/29b96b4a1de52824e1ca0f49a701183cc4ed476f, https://github.com/pillarjs/path-to-regexp/commit/60f2121e9b66b7b622cc01080df0aabda9eedee6, https://github.com/pillarjs/path-to-regexp/commit/925ac8e3c5780b02f58cbd4e52f95da8ad2ac485, https://github.com/pillarjs/path-to-regexp/commit/d31670ae8f6e69cbfd56e835742195b7d10942ef, https://github.com/pillarjs/path-to-regexp/commit/f1253b47b347dcb909e3e80b0eb2649109e59894, https://github.com/pillarjs/path-to-regexp, https://github.com/pillarjs/path-to-regexp/releases/tag/v6.3.0, https://security.netapp.com/advisory/ntap-20250124-0001
- **描述**：path-to-regexp outputs backtracking regular expressions
- **漏洞编号**：`GHSA-9wv6-86v2-598j`
- **影响版本**：`&gt;= 0 &lt; 0.1.10`
- **等级**：高危
- **参考链接**：https://github.com/pillarjs/path-to-regexp/security/advisories/GHSA-9wv6-86v2-598j, https://nvd.nist.gov/vuln/detail/CVE-2024-45296, https://github.com/pillarjs/path-to-regexp/commit/29b96b4a1de52824e1ca0f49a701183cc4ed476f, https://github.com/pillarjs/path-to-regexp/commit/60f2121e9b66b7b622cc01080df0aabda9eedee6, https://github.com/pillarjs/path-to-regexp/commit/925ac8e3c5780b02f58cbd4e52f95da8ad2ac485, https://github.com/pillarjs/path-to-regexp/commit/d31670ae8f6e69cbfd56e835742195b7d10942ef, https://github.com/pillarjs/path-to-regexp/commit/f1253b47b347dcb909e3e80b0eb2649109e59894, https://github.com/pillarjs/path-to-regexp, https://github.com/pillarjs/path-to-regexp/releases/tag/v6.3.0, https://security.netapp.com/advisory/ntap-20250124-0001
- **描述**：path-to-regexp outputs backtracking regular expressions
- **漏洞编号**：`GHSA-9wv6-86v2-598j`
- **影响版本**：`&gt;= 7.0.0 &lt; 8.0.0`
- **等级**：高危
- **参考链接**：https://github.com/pillarjs/path-to-regexp/security/advisories/GHSA-9wv6-86v2-598j, https://nvd.nist.gov/vuln/detail/CVE-2024-45296, https://github.com/pillarjs/path-to-regexp/commit/29b96b4a1de52824e1ca0f49a701183cc4ed476f, https://github.com/pillarjs/path-to-regexp/commit/60f2121e9b66b7b622cc01080df0aabda9eedee6, https://github.com/pillarjs/path-to-regexp/commit/925ac8e3c5780b02f58cbd4e52f95da8ad2ac485, https://github.com/pillarjs/path-to-regexp/commit/d31670ae8f6e69cbfd56e835742195b7d10942ef, https://github.com/pillarjs/path-to-regexp/commit/f1253b47b347dcb909e3e80b0eb2649109e59894, https://github.com/pillarjs/path-to-regexp, https://github.com/pillarjs/path-to-regexp/releases/tag/v6.3.0, https://security.netapp.com/advisory/ntap-20250124-0001
- **描述**：path-to-regexp outputs backtracking regular expressions
- **漏洞编号**：`GHSA-9wv6-86v2-598j`
- **影响版本**：`&gt;= 2.0.0 &lt; 3.3.0`
- **等级**：高危
- **参考链接**：https://github.com/pillarjs/path-to-regexp/security/advisories/GHSA-9wv6-86v2-598j, https://nvd.nist.gov/vuln/detail/CVE-2024-45296, https://github.com/pillarjs/path-to-regexp/commit/29b96b4a1de52824e1ca0f49a701183cc4ed476f, https://github.com/pillarjs/path-to-regexp/commit/60f2121e9b66b7b622cc01080df0aabda9eedee6, https://github.com/pillarjs/path-to-regexp/commit/925ac8e3c5780b02f58cbd4e52f95da8ad2ac485, https://github.com/pillarjs/path-to-regexp/commit/d31670ae8f6e69cbfd56e835742195b7d10942ef, https://github.com/pillarjs/path-to-regexp/commit/f1253b47b347dcb909e3e80b0eb2649109e59894, https://github.com/pillarjs/path-to-regexp, https://github.com/pillarjs/path-to-regexp/releases/tag/v6.3.0, https://security.netapp.com/advisory/ntap-20250124-0001
- **描述**：path-to-regexp outputs backtracking regular expressions
- **漏洞编号**：`GHSA-9wv6-86v2-598j`
- **影响版本**：`&gt;= 4.0.0 &lt; 6.3.0`
- **等级**：高危
- **参考链接**：https://github.com/pillarjs/path-to-regexp/security/advisories/GHSA-9wv6-86v2-598j, https://nvd.nist.gov/vuln/detail/CVE-2024-45296, https://github.com/pillarjs/path-to-regexp/commit/29b96b4a1de52824e1ca0f49a701183cc4ed476f, https://github.com/pillarjs/path-to-regexp/commit/60f2121e9b66b7b622cc01080df0aabda9eedee6, https://github.com/pillarjs/path-to-regexp/commit/925ac8e3c5780b02f58cbd4e52f95da8ad2ac485, https://github.com/pillarjs/path-to-regexp/commit/d31670ae8f6e69cbfd56e835742195b7d10942ef, https://github.com/pillarjs/path-to-regexp/commit/f1253b47b347dcb909e3e80b0eb2649109e59894, https://github.com/pillarjs/path-to-regexp, https://github.com/pillarjs/path-to-regexp/releases/tag/v6.3.0, https://security.netapp.com/advisory/ntap-20250124-0001
- **描述**：path-to-regexp contains a ReDoS
- **漏洞编号**：`GHSA-rhx6-c78j-4q9w`
- **影响版本**：`&gt;= 0 &lt; 0.1.12`
- **等级**：高危
- **参考链接**：https://github.com/pillarjs/path-to-regexp/security/advisories/GHSA-rhx6-c78j-4q9w, https://nvd.nist.gov/vuln/detail/CVE-2024-52798, https://github.com/pillarjs/path-to-regexp/commit/f01c26a013b1889f0c217c643964513acf17f6a4, https://blakeembrey.com/posts/2024-09-web-redos, https://github.com/pillarjs/path-to-regexp, https://security.netapp.com/advisory/ntap-20250124-0002

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `qs`

**漏洞详情：**

- **描述**：qs&#39;s arrayLimit bypass in its bracket notation allows DoS via memory exhaustion
- **漏洞编号**：`GHSA-6rw7-vpxm-498p`
- **影响版本**：`&gt;= 0 &lt; 6.14.1`
- **等级**：高危
- **参考链接**：https://github.com/ljharb/qs/security/advisories/GHSA-6rw7-vpxm-498p, https://nvd.nist.gov/vuln/detail/CVE-2025-15284, https://github.com/ljharb/qs/commit/3086902ecf7f088d0d1803887643ac6c03d415b9, https://github.com/ljharb/qs

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `ws`

**漏洞详情：**

- **描述**：ws affected by a DoS when handling a request with many HTTP headers
- **漏洞编号**：`GHSA-3h5v-q93c-6h6q`
- **影响版本**：`&gt;= 2.1.0 &lt; 5.2.4`
- **等级**：高危
- **参考链接**：https://github.com/websockets/ws/security/advisories/GHSA-3h5v-q93c-6h6q, https://github.com/websockets/ws/issues/2230, https://github.com/websockets/ws/pull/2231, https://github.com/websockets/ws/commit/22c28763234aa75a7e1b76f5c01c181260d7917f, https://github.com/websockets/ws/commit/4abd8f6de4b0b65ef80b3ff081989479ed93377e, https://github.com/websockets/ws/commit/e55e5106f10fcbaac37cfa89759e4cc0d073a52c, https://github.com/websockets/ws/commit/eeb76d313e2a00dd5247ca3597bba7877d064a63, https://github.com/websockets/ws
- **描述**：ws affected by a DoS when handling a request with many HTTP headers
- **漏洞编号**：`GHSA-3h5v-q93c-6h6q`
- **影响版本**：`&gt;= 6.0.0 &lt; 6.2.3`
- **等级**：高危
- **参考链接**：https://github.com/websockets/ws/security/advisories/GHSA-3h5v-q93c-6h6q, https://github.com/websockets/ws/issues/2230, https://github.com/websockets/ws/pull/2231, https://github.com/websockets/ws/commit/22c28763234aa75a7e1b76f5c01c181260d7917f, https://github.com/websockets/ws/commit/4abd8f6de4b0b65ef80b3ff081989479ed93377e, https://github.com/websockets/ws/commit/e55e5106f10fcbaac37cfa89759e4cc0d073a52c, https://github.com/websockets/ws/commit/eeb76d313e2a00dd5247ca3597bba7877d064a63, https://github.com/websockets/ws
- **描述**：ws affected by a DoS when handling a request with many HTTP headers
- **漏洞编号**：`GHSA-3h5v-q93c-6h6q`
- **影响版本**：`&gt;= 7.0.0 &lt; 7.5.10`
- **等级**：高危
- **参考链接**：https://github.com/websockets/ws/security/advisories/GHSA-3h5v-q93c-6h6q, https://github.com/websockets/ws/issues/2230, https://github.com/websockets/ws/pull/2231, https://github.com/websockets/ws/commit/22c28763234aa75a7e1b76f5c01c181260d7917f, https://github.com/websockets/ws/commit/4abd8f6de4b0b65ef80b3ff081989479ed93377e, https://github.com/websockets/ws/commit/e55e5106f10fcbaac37cfa89759e4cc0d073a52c, https://github.com/websockets/ws/commit/eeb76d313e2a00dd5247ca3597bba7877d064a63, https://github.com/websockets/ws
- **描述**：ws affected by a DoS when handling a request with many HTTP headers
- **漏洞编号**：`GHSA-3h5v-q93c-6h6q`
- **影响版本**：`&gt;= 8.0.0 &lt; 8.17.1`
- **等级**：高危
- **参考链接**：https://github.com/websockets/ws/security/advisories/GHSA-3h5v-q93c-6h6q, https://github.com/websockets/ws/issues/2230, https://github.com/websockets/ws/pull/2231, https://github.com/websockets/ws/commit/22c28763234aa75a7e1b76f5c01c181260d7917f, https://github.com/websockets/ws/commit/4abd8f6de4b0b65ef80b3ff081989479ed93377e, https://github.com/websockets/ws/commit/e55e5106f10fcbaac37cfa89759e4cc0d073a52c, https://github.com/websockets/ws/commit/eeb76d313e2a00dd5247ca3597bba7877d064a63, https://github.com/websockets/ws

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
## 中危漏洞（10 个）

### `@babel/helpers`

**漏洞详情：**

- **描述**：Babel has inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups
- **漏洞编号**：`GHSA-968p-4wvh-cqc8`
- **影响版本**：`&gt;= 0 &lt; 7.26.10`
- **等级**：中危
- **参考链接**：https://github.com/babel/babel/security/advisories/GHSA-968p-4wvh-cqc8, https://nvd.nist.gov/vuln/detail/CVE-2025-27789, https://github.com/babel/babel/pull/17173, https://github.com/babel/babel/commit/d5952e80c0faa5ec20e35085531b6e572d31dad4, https://github.com/babel/babel
- **描述**：Babel has inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups
- **漏洞编号**：`GHSA-968p-4wvh-cqc8`
- **影响版本**：`&gt;= 8.0.0-alpha.0 &lt; 8.0.0-alpha.17`
- **等级**：中危
- **参考链接**：https://github.com/babel/babel/security/advisories/GHSA-968p-4wvh-cqc8, https://nvd.nist.gov/vuln/detail/CVE-2025-27789, https://github.com/babel/babel/pull/17173, https://github.com/babel/babel/commit/d5952e80c0faa5ec20e35085531b6e572d31dad4, https://github.com/babel/babel

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `@babel/runtime`

**漏洞详情：**

- **描述**：Babel has inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups
- **漏洞编号**：`GHSA-968p-4wvh-cqc8`
- **影响版本**：`&gt;= 0 &lt; 7.26.10`
- **等级**：中危
- **参考链接**：https://github.com/babel/babel/security/advisories/GHSA-968p-4wvh-cqc8, https://nvd.nist.gov/vuln/detail/CVE-2025-27789, https://github.com/babel/babel/pull/17173, https://github.com/babel/babel/commit/d5952e80c0faa5ec20e35085531b6e572d31dad4, https://github.com/babel/babel
- **描述**：Babel has inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups
- **漏洞编号**：`GHSA-968p-4wvh-cqc8`
- **影响版本**：`&gt;= 8.0.0-alpha.0 &lt; 8.0.0-alpha.17`
- **等级**：中危
- **参考链接**：https://github.com/babel/babel/security/advisories/GHSA-968p-4wvh-cqc8, https://nvd.nist.gov/vuln/detail/CVE-2025-27789, https://github.com/babel/babel/pull/17173, https://github.com/babel/babel/commit/d5952e80c0faa5ec20e35085531b6e572d31dad4, https://github.com/babel/babel

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `@babel/runtime-corejs2`

**漏洞详情：**

- **描述**：Babel has inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups
- **漏洞编号**：`GHSA-968p-4wvh-cqc8`
- **影响版本**：`&gt;= 0 &lt; 7.26.10`
- **等级**：中危
- **参考链接**：https://github.com/babel/babel/security/advisories/GHSA-968p-4wvh-cqc8, https://nvd.nist.gov/vuln/detail/CVE-2025-27789, https://github.com/babel/babel/pull/17173, https://github.com/babel/babel/commit/d5952e80c0faa5ec20e35085531b6e572d31dad4, https://github.com/babel/babel
- **描述**：Babel has inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups
- **漏洞编号**：`GHSA-968p-4wvh-cqc8`
- **影响版本**：`&gt;= 8.0.0-alpha.0 &lt; 8.0.0-alpha.17`
- **等级**：中危
- **参考链接**：https://github.com/babel/babel/security/advisories/GHSA-968p-4wvh-cqc8, https://nvd.nist.gov/vuln/detail/CVE-2025-27789, https://github.com/babel/babel/pull/17173, https://github.com/babel/babel/commit/d5952e80c0faa5ec20e35085531b6e572d31dad4, https://github.com/babel/babel

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `@babel/runtime-corejs3`

**漏洞详情：**

- **描述**：Babel has inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups
- **漏洞编号**：`GHSA-968p-4wvh-cqc8`
- **影响版本**：`&gt;= 0 &lt; 7.26.10`
- **等级**：中危
- **参考链接**：https://github.com/babel/babel/security/advisories/GHSA-968p-4wvh-cqc8, https://nvd.nist.gov/vuln/detail/CVE-2025-27789, https://github.com/babel/babel/pull/17173, https://github.com/babel/babel/commit/d5952e80c0faa5ec20e35085531b6e572d31dad4, https://github.com/babel/babel
- **描述**：Babel has inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups
- **漏洞编号**：`GHSA-968p-4wvh-cqc8`
- **影响版本**：`&gt;= 8.0.0-alpha.0 &lt; 8.0.0-alpha.17`
- **等级**：中危
- **参考链接**：https://github.com/babel/babel/security/advisories/GHSA-968p-4wvh-cqc8, https://nvd.nist.gov/vuln/detail/CVE-2025-27789, https://github.com/babel/babel/pull/17173, https://github.com/babel/babel/commit/d5952e80c0faa5ec20e35085531b6e572d31dad4, https://github.com/babel/babel

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `http-proxy-middleware`

**漏洞详情：**

- **描述**：http-proxy-middleware can call writeBody twice because &#34;else if&#34; is not used
- **漏洞编号**：`GHSA-4www-5p9h-95mh`
- **影响版本**：`&gt;= 1.3.0 &lt; 2.0.8`
- **等级**：中危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2025-32996, https://github.com/chimurai/http-proxy-middleware/pull/1089, https://github.com/chimurai/http-proxy-middleware/commit/020976044d113fc0bcbbaf995e91d05e2829a145, https://github.com/chimurai/http-proxy-middleware, https://github.com/chimurai/http-proxy-middleware/releases/tag/v2.0.8, https://github.com/chimurai/http-proxy-middleware/releases/tag/v3.0.4
- **描述**：http-proxy-middleware can call writeBody twice because &#34;else if&#34; is not used
- **漏洞编号**：`GHSA-4www-5p9h-95mh`
- **影响版本**：`&gt;= 3.0.0 &lt; 3.0.4`
- **等级**：中危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2025-32996, https://github.com/chimurai/http-proxy-middleware/pull/1089, https://github.com/chimurai/http-proxy-middleware/commit/020976044d113fc0bcbbaf995e91d05e2829a145, https://github.com/chimurai/http-proxy-middleware, https://github.com/chimurai/http-proxy-middleware/releases/tag/v2.0.8, https://github.com/chimurai/http-proxy-middleware/releases/tag/v3.0.4
- **描述**：http-proxy-middleware allows fixRequestBody to proceed even if bodyParser has failed
- **漏洞编号**：`GHSA-9gqv-wp59-fq42`
- **影响版本**：`&gt;= 1.3.0 &lt; 2.0.9`
- **等级**：中危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2025-32997, https://github.com/chimurai/http-proxy-middleware/pull/1096, https://github.com/chimurai/http-proxy-middleware/commit/1bdccbeec243850f1d2bb50ea0ff2151e725d67e, https://github.com/chimurai/http-proxy-middleware, https://github.com/chimurai/http-proxy-middleware/releases/tag/v2.0.9, https://github.com/chimurai/http-proxy-middleware/releases/tag/v3.0.5
- **描述**：http-proxy-middleware allows fixRequestBody to proceed even if bodyParser has failed
- **漏洞编号**：`GHSA-9gqv-wp59-fq42`
- **影响版本**：`&gt;= 3.0.0 &lt; 3.0.5`
- **等级**：中危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2025-32997, https://github.com/chimurai/http-proxy-middleware/pull/1096, https://github.com/chimurai/http-proxy-middleware/commit/1bdccbeec243850f1d2bb50ea0ff2151e725d67e, https://github.com/chimurai/http-proxy-middleware, https://github.com/chimurai/http-proxy-middleware/releases/tag/v2.0.9, https://github.com/chimurai/http-proxy-middleware/releases/tag/v3.0.5
- **描述**：Denial of service in http-proxy-middleware
- **漏洞编号**：`GHSA-c7qv-q95q-8v27`
- **影响版本**：`&gt;= 0 &lt; 2.0.7`
- **等级**：高危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2024-21536, https://github.com/chimurai/http-proxy-middleware/commit/0b4274e8cc9e9a2c5a06f35fbf456ccfcebc55a5, https://github.com/chimurai/http-proxy-middleware/commit/788b21e4aff38332d6319557d4a5b1b13b1f9a22, https://gist.github.com/mhassan1/28be67266d82a53708ed59ce5dc3c94a, https://github.com/chimurai/http-proxy-middleware, https://security.snyk.io/vuln/SNYK-JS-HTTPPROXYMIDDLEWARE-8229906
- **描述**：Denial of service in http-proxy-middleware
- **漏洞编号**：`GHSA-c7qv-q95q-8v27`
- **影响版本**：`&gt;= 3.0.0 &lt; 3.0.3`
- **等级**：高危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2024-21536, https://github.com/chimurai/http-proxy-middleware/commit/0b4274e8cc9e9a2c5a06f35fbf456ccfcebc55a5, https://github.com/chimurai/http-proxy-middleware/commit/788b21e4aff38332d6319557d4a5b1b13b1f9a22, https://gist.github.com/mhassan1/28be67266d82a53708ed59ce5dc3c94a, https://github.com/chimurai/http-proxy-middleware, https://security.snyk.io/vuln/SNYK-JS-HTTPPROXYMIDDLEWARE-8229906

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `js-yaml`

**漏洞详情：**

- **描述**：js-yaml has prototype pollution in merge (&lt;&lt;)
- **漏洞编号**：`GHSA-mh29-5h37-fv8m`
- **影响版本**：`&gt;= 4.0.0 &lt; 4.1.1`
- **等级**：中危
- **参考链接**：https://github.com/nodeca/js-yaml/security/advisories/GHSA-mh29-5h37-fv8m, https://nvd.nist.gov/vuln/detail/CVE-2025-64718, https://github.com/nodeca/js-yaml/commit/383665ff4248ec2192d1274e934462bb30426879, https://github.com/nodeca/js-yaml/commit/5278870a17454fe8621dbd8c445c412529525266, https://github.com/nodeca/js-yaml
- **描述**：js-yaml has prototype pollution in merge (&lt;&lt;)
- **漏洞编号**：`GHSA-mh29-5h37-fv8m`
- **影响版本**：`&gt;= 0 &lt; 3.14.2`
- **等级**：中危
- **参考链接**：https://github.com/nodeca/js-yaml/security/advisories/GHSA-mh29-5h37-fv8m, https://nvd.nist.gov/vuln/detail/CVE-2025-64718, https://github.com/nodeca/js-yaml/commit/383665ff4248ec2192d1274e934462bb30426879, https://github.com/nodeca/js-yaml/commit/5278870a17454fe8621dbd8c445c412529525266, https://github.com/nodeca/js-yaml

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `micromatch`

**漏洞详情：**

- **描述**：Regular Expression Denial of Service (ReDoS) in micromatch
- **漏洞编号**：`GHSA-952p-6rrq-rcjv`
- **影响版本**：`&gt;= 0 &lt; 4.0.8`
- **等级**：中危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2024-4067, https://github.com/micromatch/micromatch/issues/243, https://github.com/micromatch/micromatch/pull/247, https://github.com/micromatch/micromatch/pull/266, https://github.com/micromatch/micromatch/commit/03aa8052171e878897eee5d7bb2ae0ae83ec2ade, https://github.com/micromatch/micromatch/commit/500d5d6f42f0e8dfa1cb5464c6cb420b1b6aaaa0, https://advisory.checkmarx.net/advisory/CVE-2024-4067, https://devhub.checkmarx.com/cve-details/CVE-2024-4067, https://github.com/micromatch/micromatch, https://github.com/micromatch/micromatch/blob/2c56a8604b68c1099e7bc0f807ce0865a339747a/index.js#L448, https://github.com/micromatch/micromatch/releases/tag/4.0.8

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `nanoid`

**漏洞详情：**

- **描述**：Predictable results in nanoid generation when given non-integer values
- **漏洞编号**：`GHSA-mwcw-c2x4-8c55`
- **影响版本**：`&gt;= 4.0.0 &lt; 5.0.9`
- **等级**：中危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2024-55565, https://github.com/ai/nanoid/pull/510, https://github.com/ai/nanoid, https://github.com/ai/nanoid/compare/3.3.7...3.3.8, https://github.com/ai/nanoid/releases/tag/5.0.9, https://lists.debian.org/debian-lts-announce/2024/12/msg00025.html, https://lists.debian.org/debian-lts-announce/2025/01/msg00006.html
- **描述**：Predictable results in nanoid generation when given non-integer values
- **漏洞编号**：`GHSA-mwcw-c2x4-8c55`
- **影响版本**：`&gt;= 0 &lt; 3.3.8`
- **等级**：中危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2024-55565, https://github.com/ai/nanoid/pull/510, https://github.com/ai/nanoid, https://github.com/ai/nanoid/compare/3.3.7...3.3.8, https://github.com/ai/nanoid/releases/tag/5.0.9, https://lists.debian.org/debian-lts-announce/2024/12/msg00025.html, https://lists.debian.org/debian-lts-announce/2025/01/msg00006.html

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `webpack`

**漏洞详情：**

- **描述**：Webpack&#39;s AutoPublicPathRuntimeModule has a DOM Clobbering Gadget that leads to XSS
- **漏洞编号**：`GHSA-4vvj-4cpr-p986`
- **影响版本**：`&gt;= 5.0.0-alpha.0 &lt; 5.94.0`
- **等级**：中危
- **参考链接**：https://github.com/webpack/webpack/security/advisories/GHSA-4vvj-4cpr-p986, https://nvd.nist.gov/vuln/detail/CVE-2024-43788, https://github.com/webpack/webpack/issues/18718#issuecomment-2326296270, https://github.com/webpack/webpack/commit/955e057abc6cc83cbc3fa1e1ef67a49758bf5a61, https://github.com/webpack/webpack, https://research.securitum.com/xss-in-amp4email-dom-clobbering, https://scnps.co/papers/sp23_domclob.pdf

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `webpack-dev-server`

**漏洞详情：**

- **描述**：webpack-dev-server users&#39; source code may be stolen when they access a malicious web site
- **漏洞编号**：`GHSA-4v9v-hfq4-rm2v`
- **影响版本**：`&gt;= 0 &lt; 5.2.1`
- **等级**：中危
- **参考链接**：https://github.com/webpack/webpack-dev-server/security/advisories/GHSA-4v9v-hfq4-rm2v, https://nvd.nist.gov/vuln/detail/CVE-2025-30359, https://github.com/webpack/webpack-dev-server/commit/5c9378bb01276357d7af208a0856ca2163db188e, https://github.com/webpack/webpack-dev-server/commit/d2575ad8dfed9207ed810b5ea0ccf465115a2239, https://github.com/webpack/webpack-dev-server
- **描述**：webpack-dev-server users&#39; source code may be stolen when they access a malicious web site with non-Chromium based browser
- **漏洞编号**：`GHSA-9jgg-88mc-972h`
- **影响版本**：`&gt;= 0 &lt; 5.2.1`
- **等级**：中危
- **参考链接**：https://github.com/webpack/webpack-dev-server/security/advisories/GHSA-9jgg-88mc-972h, https://nvd.nist.gov/vuln/detail/CVE-2025-30360, https://github.com/webpack/webpack-dev-server/commit/5c9378bb01276357d7af208a0856ca2163db188e, https://github.com/webpack/webpack-dev-server/commit/72efaab83381a0e1c4914adf401cbd210b7de7eb, https://github.com/webpack/webpack-dev-server/commit/d2575ad8dfed9207ed810b5ea0ccf465115a2239, https://github.com/webpack/webpack-dev-server, https://github.com/webpack/webpack-dev-server/blob/55220a800ba4e30dbde2d98785ecf4c80b32f711/lib/Server.js#L3113-L3127

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
## 低危漏洞（8 个）

### `brace-expansion`

**漏洞详情：**

- **描述**：brace-expansion Regular Expression Denial of Service vulnerability
- **漏洞编号**：`GHSA-v6h2-p8h4-qcjw`
- **影响版本**：`&gt;= 2.0.0 &lt; 2.0.2`
- **等级**：低危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2025-5889, https://github.com/juliangruber/brace-expansion/pull/65/commits/a5b98a4f30d7813266b221435e1eaaf25a1b0ac5, https://github.com/juliangruber/brace-expansion/commit/0b6a9781e18e9d2769bb2931f4856d1360243ed2, https://github.com/juliangruber/brace-expansion/commit/15f9b3c75ebf5988198241fecaebdc45eff28a9f, https://github.com/juliangruber/brace-expansion/commit/36603d5f3599a37af9e85eda30acd7d28599c36e, https://github.com/juliangruber/brace-expansion/commit/c3c73c8b088defc70851843be88ccc3af08e7217, https://gist.github.com/mmmsssttt404/37a40ce7d6e5ca604858fe30814d9466, https://github.com/juliangruber/brace-expansion, https://vuldb.com/?ctiid.311660, https://vuldb.com/?id.311660, https://vuldb.com/?submit.585717
- **描述**：brace-expansion Regular Expression Denial of Service vulnerability
- **漏洞编号**：`GHSA-v6h2-p8h4-qcjw`
- **影响版本**：`&gt;= 1.0.0 &lt; 1.1.12`
- **等级**：低危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2025-5889, https://github.com/juliangruber/brace-expansion/pull/65/commits/a5b98a4f30d7813266b221435e1eaaf25a1b0ac5, https://github.com/juliangruber/brace-expansion/commit/0b6a9781e18e9d2769bb2931f4856d1360243ed2, https://github.com/juliangruber/brace-expansion/commit/15f9b3c75ebf5988198241fecaebdc45eff28a9f, https://github.com/juliangruber/brace-expansion/commit/36603d5f3599a37af9e85eda30acd7d28599c36e, https://github.com/juliangruber/brace-expansion/commit/c3c73c8b088defc70851843be88ccc3af08e7217, https://gist.github.com/mmmsssttt404/37a40ce7d6e5ca604858fe30814d9466, https://github.com/juliangruber/brace-expansion, https://vuldb.com/?ctiid.311660, https://vuldb.com/?id.311660, https://vuldb.com/?submit.585717
- **描述**：brace-expansion Regular Expression Denial of Service vulnerability
- **漏洞编号**：`GHSA-v6h2-p8h4-qcjw`
- **影响版本**：`3.0.0`
- **等级**：低危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2025-5889, https://github.com/juliangruber/brace-expansion/pull/65/commits/a5b98a4f30d7813266b221435e1eaaf25a1b0ac5, https://github.com/juliangruber/brace-expansion/commit/0b6a9781e18e9d2769bb2931f4856d1360243ed2, https://github.com/juliangruber/brace-expansion/commit/15f9b3c75ebf5988198241fecaebdc45eff28a9f, https://github.com/juliangruber/brace-expansion/commit/36603d5f3599a37af9e85eda30acd7d28599c36e, https://github.com/juliangruber/brace-expansion/commit/c3c73c8b088defc70851843be88ccc3af08e7217, https://gist.github.com/mmmsssttt404/37a40ce7d6e5ca604858fe30814d9466, https://github.com/juliangruber/brace-expansion, https://vuldb.com/?ctiid.311660, https://vuldb.com/?id.311660, https://vuldb.com/?submit.585717
- **描述**：brace-expansion Regular Expression Denial of Service vulnerability
- **漏洞编号**：`GHSA-v6h2-p8h4-qcjw`
- **影响版本**：`4.0.0`
- **等级**：低危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2025-5889, https://github.com/juliangruber/brace-expansion/pull/65/commits/a5b98a4f30d7813266b221435e1eaaf25a1b0ac5, https://github.com/juliangruber/brace-expansion/commit/0b6a9781e18e9d2769bb2931f4856d1360243ed2, https://github.com/juliangruber/brace-expansion/commit/15f9b3c75ebf5988198241fecaebdc45eff28a9f, https://github.com/juliangruber/brace-expansion/commit/36603d5f3599a37af9e85eda30acd7d28599c36e, https://github.com/juliangruber/brace-expansion/commit/c3c73c8b088defc70851843be88ccc3af08e7217, https://gist.github.com/mmmsssttt404/37a40ce7d6e5ca604858fe30814d9466, https://github.com/juliangruber/brace-expansion, https://vuldb.com/?ctiid.311660, https://vuldb.com/?id.311660, https://vuldb.com/?submit.585717

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `cookie`

**漏洞详情：**

- **描述**：cookie accepts cookie name, path, and domain with out of bounds characters
- **漏洞编号**：`GHSA-pxg6-pf52-xh8x`
- **影响版本**：`&gt;= 0 &lt; 0.7.0`
- **等级**：低危
- **参考链接**：https://github.com/jshttp/cookie/security/advisories/GHSA-pxg6-pf52-xh8x, https://github.com/jshttp/cookie/pull/167, https://github.com/jshttp/cookie/commit/e10042845354fea83bd8f34af72475eed1dadf5c, https://github.com/jshttp/cookie

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `express`

**漏洞详情：**

- **描述**：express vulnerable to XSS via response.redirect()
- **漏洞编号**：`GHSA-qw6h-vgh9-j6wx`
- **影响版本**：`&gt;= 0 &lt; 4.20.0`
- **等级**：低危
- **参考链接**：https://github.com/expressjs/express/security/advisories/GHSA-qw6h-vgh9-j6wx, https://nvd.nist.gov/vuln/detail/CVE-2024-43796, https://github.com/expressjs/express/commit/54271f69b511fea198471e6ff3400ab805d6b553, https://github.com/expressjs/express
- **描述**：express vulnerable to XSS via response.redirect()
- **漏洞编号**：`GHSA-qw6h-vgh9-j6wx`
- **影响版本**：`&gt;= 5.0.0-alpha.1 &lt; 5.0.0`
- **等级**：低危
- **参考链接**：https://github.com/expressjs/express/security/advisories/GHSA-qw6h-vgh9-j6wx, https://nvd.nist.gov/vuln/detail/CVE-2024-43796, https://github.com/expressjs/express/commit/54271f69b511fea198471e6ff3400ab805d6b553, https://github.com/expressjs/express

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `on-headers`

**漏洞详情：**

- **描述**：on-headers is vulnerable to http response header manipulation
- **漏洞编号**：`GHSA-76c9-3jph-rj3q`
- **影响版本**：`&gt;= 0 &lt; 1.1.0`
- **等级**：低危
- **参考链接**：https://github.com/jshttp/on-headers/security/advisories/GHSA-76c9-3jph-rj3q, https://nvd.nist.gov/vuln/detail/CVE-2025-7339, https://github.com/expressjs/morgan/issues/315, https://github.com/jshttp/on-headers/issues/15, https://github.com/jshttp/on-headers/commit/c6e384908c9c6127d18831d16ab0bd96e1231867, https://cna.openjsf.org/security-advisories.html, https://github.com/jshttp/on-headers

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `send`

**漏洞详情：**

- **描述**：send vulnerable to template injection that can lead to XSS
- **漏洞编号**：`GHSA-m6fv-jmcg-4jfg`
- **影响版本**：`&gt;= 0 &lt; 0.19.0`
- **等级**：低危
- **参考链接**：https://github.com/pillarjs/send/security/advisories/GHSA-m6fv-jmcg-4jfg, https://nvd.nist.gov/vuln/detail/CVE-2024-43799, https://github.com/pillarjs/send/commit/ae4f2989491b392ae2ef3b0015a019770ae65d35, https://github.com/pillarjs/send, https://lists.debian.org/debian-lts-announce/2025/06/msg00022.html

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `serve-static`

**漏洞详情：**

- **描述**：serve-static vulnerable to template injection that can lead to XSS
- **漏洞编号**：`GHSA-cm22-4g7w-348p`
- **影响版本**：`&gt;= 0 &lt; 1.16.0`
- **等级**：低危
- **参考链接**：https://github.com/expressjs/serve-static/security/advisories/GHSA-cm22-4g7w-348p, https://nvd.nist.gov/vuln/detail/CVE-2024-43800, https://github.com/expressjs/serve-static/commit/0c11fad159898cdc69fd9ab63269b72468ecaf6b, https://github.com/expressjs/serve-static/commit/ce730896fddce1588111d9ef6fdf20896de5c6fa, https://github.com/expressjs/serve-static
- **描述**：serve-static vulnerable to template injection that can lead to XSS
- **漏洞编号**：`GHSA-cm22-4g7w-348p`
- **影响版本**：`&gt;= 2.0.0 &lt; 2.1.0`
- **等级**：低危
- **参考链接**：https://github.com/expressjs/serve-static/security/advisories/GHSA-cm22-4g7w-348p, https://nvd.nist.gov/vuln/detail/CVE-2024-43800, https://github.com/expressjs/serve-static/commit/0c11fad159898cdc69fd9ab63269b72468ecaf6b, https://github.com/expressjs/serve-static/commit/ce730896fddce1588111d9ef6fdf20896de5c6fa, https://github.com/expressjs/serve-static

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `tmp`

**漏洞详情：**

- **描述**：tmp allows arbitrary temporary file / directory write via symbolic link `dir` parameter
- **漏洞编号**：`GHSA-52f5-9888-hmc6`
- **影响版本**：`&gt;= 0 &lt; 0.2.4`
- **等级**：低危
- **参考链接**：https://github.com/raszi/node-tmp/security/advisories/GHSA-52f5-9888-hmc6, https://nvd.nist.gov/vuln/detail/CVE-2025-54798, https://github.com/raszi/node-tmp/issues/207, https://github.com/raszi/node-tmp/commit/188b25e529496e37adaf1a1d9dccb40019a08b1b, https://github.com/raszi/node-tmp, https://lists.debian.org/debian-lts-announce/2025/08/msg00007.html

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
### `vue`

**漏洞详情：**

- **描述**：ReDoS vulnerability in vue package that is exploitable through inefficient regex evaluation in the parseHTML function
- **漏洞编号**：`GHSA-5j4c-8p2g-v4jx`
- **影响版本**：`&gt;= 2.0.0-alpha.1 &lt; 3.0.0-alpha.0`
- **等级**：低危
- **参考链接**：https://nvd.nist.gov/vuln/detail/CVE-2024-9506, https://github.com/vuejs/core, https://www.herodevs.com/vulnerability-directory/cve-2024-9506

**依赖路径：**

- 当前工程

**漏洞包位置：**


---
