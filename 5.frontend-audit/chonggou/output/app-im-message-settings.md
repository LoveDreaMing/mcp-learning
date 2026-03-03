
# `app-im-message-settings` 安全审计报告

## 📊 漏洞概览

共发现 **33** 个安全漏洞：

- **严重漏洞**：1 个
- **高危漏洞**：12 个
- **中危漏洞**：12 个
- **低危漏洞**：8 个

---

## 严重漏洞（1 个）

### `nanoid@3.3.7`

**漏洞详情：**
- **漏洞 ID**：`GHSA-fjxv-7rqg-78g4`
- **描述**：form-data uses unsafe random function in form-data for choosing boundary
- **风险等级**：严重

- **参考链接**：
  - https://github.com/form-data/form-data/security/advisories/GHSA-fjxv-7rqg-78g4
  - https://nvd.nist.gov/vuln/detail/CVE-2025-7783
  - https://github.com/form-data/form-data/commit/3d1723080e6577a66f17f163ecd345a21d8d0fd0
  - https://github.com/benweissmann/CVE-2025-7783-poc
  - https://github.com/form-data/form-data
  - https://lists.debian.org/debian-lts-announce/2025/07/msg00023.html

**依赖路径：**
- `node_modules/nanoid`

---
## 高危漏洞（12 个）

### `axios@0.26.1`

**漏洞详情：**
- **漏洞 ID**：`GHSA-43fc-jf86-j433`
- **描述**：Axios is Vulnerable to Denial of Service via __proto__ Key in mergeConfig
- **风险等级**：高危

- **参考链接**：
  - https://github.com/axios/axios/security/advisories/GHSA-43fc-jf86-j433
  - https://nvd.nist.gov/vuln/detail/CVE-2026-25639
  - https://github.com/axios/axios/pull/7369
  - https://github.com/axios/axios/pull/7388
  - https://github.com/axios/axios/commit/28c721588c7a77e7503d0a434e016f852c597b57
  - https://github.com/axios/axios/commit/d7ff1409c68168d3057fc3891f911b2b92616f9e
  - https://github.com/axios/axios
  - https://github.com/axios/axios/releases/tag/v0.30.0
  - https://github.com/axios/axios/releases/tag/v1.13.5

**依赖路径：**
- `node_modules/axios`

---
### `axios@0.26.1`

**漏洞详情：**
- **漏洞 ID**：`GHSA-jr5f-v2jv-69x6`
- **描述**：axios Requests Vulnerable To Possible SSRF and Credential Leakage via Absolute URL
- **风险等级**：高危

- **参考链接**：
  - https://github.com/axios/axios/security/advisories/GHSA-jr5f-v2jv-69x6
  - https://nvd.nist.gov/vuln/detail/CVE-2025-27152
  - https://github.com/axios/axios/issues/6463
  - https://github.com/axios/axios/pull/6829
  - https://github.com/axios/axios/commit/02c3c69ced0f8fd86407c23203835892313d7fde
  - https://github.com/axios/axios/commit/fb8eec214ce7744b5ca787f2c3b8339b2f54b00f
  - https://github.com/axios/axios
  - https://github.com/axios/axios/releases/tag/v1.8.2

**依赖路径：**
- `node_modules/axios`

---
### `cross-spawn@7.0.3`

**漏洞详情：**
- **漏洞 ID**：`GHSA-3xgq-45jj-v275`
- **描述**：Regular Expression Denial of Service (ReDoS) in cross-spawn
- **风险等级**：高危

- **参考链接**：
  - https://nvd.nist.gov/vuln/detail/CVE-2024-21538
  - https://github.com/moxystudio/node-cross-spawn/issues/165
  - https://github.com/moxystudio/node-cross-spawn/pull/160
  - https://github.com/moxystudio/node-cross-spawn/commit/5ff3a07d9add449021d806e45c4168203aa833ff
  - https://github.com/moxystudio/node-cross-spawn/commit/640d391fde65388548601d95abedccc12943374f
  - https://github.com/moxystudio/node-cross-spawn/commit/d35c865b877d2f9ded7c1ed87521c2fdb689c8dd
  - https://github.com/moxystudio/node-cross-spawn
  - https://security.snyk.io/vuln/SNYK-JAVA-ORGWEBJARSNPM-8366349
  - https://security.snyk.io/vuln/SNYK-JS-CROSSSPAWN-8303230

**依赖路径：**
- `node_modules/cross-spawn`

---
### `is-glob@4.0.3`

**漏洞详情：**
- **漏洞 ID**：`GHSA-23c5-xmqv-rm74`
- **描述**：minimatch ReDoS: nested *() extglobs generate catastrophically backtracking regular expressions
- **风险等级**：高危

- **参考链接**：
  - https://github.com/isaacs/minimatch/security/advisories/GHSA-23c5-xmqv-rm74
  - https://nvd.nist.gov/vuln/detail/CVE-2026-27904
  - https://github.com/isaacs/minimatch/commit/11d0df6165d15a955462316b26d52e5efae06fce
  - https://github.com/isaacs/minimatch

**依赖路径：**
- `node_modules/is-glob`

---
### `is-glob@4.0.3`

**漏洞详情：**
- **漏洞 ID**：`GHSA-3ppc-4f35-3m26`
- **描述**：minimatch has a ReDoS via repeated wildcards with non-matching literal in pattern
- **风险等级**：高危

- **参考链接**：
  - https://github.com/isaacs/minimatch/security/advisories/GHSA-3ppc-4f35-3m26
  - https://nvd.nist.gov/vuln/detail/CVE-2026-26996
  - https://github.com/isaacs/minimatch/commit/2e111f3a79abc00fa73110195de2c0f2351904f5
  - https://github.com/isaacs/minimatch

**依赖路径：**
- `node_modules/is-glob`

---
### `is-glob@4.0.3`

**漏洞详情：**
- **漏洞 ID**：`GHSA-7r86-cg39-jmmj`
- **描述**：minimatch has ReDoS: matchOne() combinatorial backtracking via multiple non-adjacent GLOBSTAR segments
- **风险等级**：高危

- **参考链接**：
  - https://github.com/isaacs/minimatch/security/advisories/GHSA-7r86-cg39-jmmj
  - https://nvd.nist.gov/vuln/detail/CVE-2026-27903
  - https://github.com/isaacs/minimatch/commit/0bf499aa45f5059b56809cc3b75ff3eafeb8d748
  - https://github.com/isaacs/minimatch

**依赖路径：**
- `node_modules/is-glob`

---
### `jest-worker@27.5.1`

**漏洞详情：**
- **漏洞 ID**：`GHSA-554w-wpv2-vw27`
- **描述**：node-forge has ASN.1 Unbounded Recursion
- **风险等级**：高危

- **参考链接**：
  - https://github.com/digitalbazaar/forge/security/advisories/GHSA-554w-wpv2-vw27
  - https://github.com/digitalbazaar/forge/commit/260425c6167a38aae038697132483b5517b26451
  - https://github.com/digitalbazaar/forge

**依赖路径：**
- `node_modules/jest-worker`

---
### `jest-worker@27.5.1`

**漏洞详情：**
- **漏洞 ID**：`GHSA-5gfm-wpxj-wjgq`
- **描述**：node-forge has an Interpretation Conflict vulnerability via its ASN.1 Validator Desynchronization
- **风险等级**：高危

- **参考链接**：
  - https://github.com/digitalbazaar/forge/security/advisories/GHSA-5gfm-wpxj-wjgq
  - https://github.com/digitalbazaar/forge/pull/1124
  - https://github.com/digitalbazaar/forge
  - https://github.com/digitalbazaar/forge/blob/2bb97afb5058285ef09bcf1d04d6bd6b87cffd58/lib/asn1.js#L1153
  - https://github.com/digitalbazaar/forge/blob/2bb97afb5058285ef09bcf1d04d6bd6b87cffd58/lib/ed25519.js#L81
  - https://github.com/digitalbazaar/forge/blob/2bb97afb5058285ef09bcf1d04d6bd6b87cffd58/lib/pbe.js#L363
  - https://github.com/digitalbazaar/forge/blob/2bb97afb5058285ef09bcf1d04d6bd6b87cffd58/lib/pkcs12.js#L328
  - https://github.com/digitalbazaar/forge/blob/2bb97afb5058285ef09bcf1d04d6bd6b87cffd58/lib/pkcs7.js#L90
  - https://github.com/digitalbazaar/forge/blob/2bb97afb5058285ef09bcf1d04d6bd6b87cffd58/lib/rsa.js#L1167
  - https://github.com/digitalbazaar/forge/blob/2bb97afb5058285ef09bcf1d04d6bd6b87cffd58/lib/x509.js#L667
  - https://kb.cert.org/vuls/id/521113
  - https://www.kb.cert.org/vuls/id/521113
  - https://www.npmjs.com/package/node-forge

**依赖路径：**
- `node_modules/jest-worker`

---
### `listr2/node_modules/slice-ansi@3.0.0`

**漏洞详情：**
- **漏洞 ID**：`GHSA-8g77-54rh-46hx`
- **描述**：Prototype Pollution Vulnerability in parse-git-config
- **风险等级**：高危

- **参考链接**：
  - https://nvd.nist.gov/vuln/detail/CVE-2025-25975
  - https://github.com/jonschlinkert/parse-git-config/issues/14
  - https://github.com/jonschlinkert/parse-git-config

**依赖路径：**
- `node_modules/listr2/node_modules/slice-ansi`

---
### `lodash.memoize@4.1.2`

**漏洞详情：**
- **漏洞 ID**：`GHSA-rhx6-c78j-4q9w`
- **描述**：path-to-regexp contains a ReDoS
- **风险等级**：高危

- **参考链接**：
  - https://github.com/pillarjs/path-to-regexp/security/advisories/GHSA-rhx6-c78j-4q9w
  - https://nvd.nist.gov/vuln/detail/CVE-2024-52798
  - https://github.com/pillarjs/path-to-regexp/commit/f01c26a013b1889f0c217c643964513acf17f6a4
  - https://blakeembrey.com/posts/2024-09-web-redos
  - https://github.com/pillarjs/path-to-regexp
  - https://security.netapp.com/advisory/ntap-20250124-0002

**依赖路径：**
- `node_modules/lodash.memoize`

---
### `postcss-normalize-string@5.1.0`

**漏洞详情：**
- **漏洞 ID**：`GHSA-5c6j-r48x-rmvq`
- **描述**：Serialize JavaScript is Vulnerable to RCE via RegExp.flags and Date.prototype.toISOString()
- **风险等级**：高危

- **参考链接**：
  - https://github.com/yahoo/serialize-javascript/security/advisories/GHSA-5c6j-r48x-rmvq
  - https://nvd.nist.gov/vuln/detail/CVE-2020-7660
  - https://github.com/yahoo/serialize-javascript/commit/2e609d0a9f4f5b097f0945af88bd45b9c7fb48d9
  - https://github.com/advisories/GHSA-hxcc-f52p-wc94
  - https://github.com/yahoo/serialize-javascript
  - https://github.com/yahoo/serialize-javascript/releases/tag/v7.0.3

**依赖路径：**
- `node_modules/postcss-normalize-string`

---
### `strip-bom@4.0.0`

**漏洞详情：**
- **漏洞 ID**：`GHSA-6rw7-vpxm-498p`
- **描述**：qs&#39;s arrayLimit bypass in its bracket notation allows DoS via memory exhaustion
- **风险等级**：高危

- **参考链接**：
  - https://github.com/ljharb/qs/security/advisories/GHSA-6rw7-vpxm-498p
  - https://nvd.nist.gov/vuln/detail/CVE-2025-15284
  - https://github.com/ljharb/qs/commit/3086902ecf7f088d0d1803887643ac6c03d415b9
  - https://github.com/ljharb/qs

**依赖路径：**
- `node_modules/strip-bom`

---
## 中危漏洞（12 个）

### `@eslint/eslintrc/node_modules/globals@13.24.0`

**漏洞详情：**
- **漏洞 ID**：`GHSA-968p-4wvh-cqc8`
- **描述**：Babel has inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups
- **风险等级**：中危

- **参考链接**：
  - https://github.com/babel/babel/security/advisories/GHSA-968p-4wvh-cqc8
  - https://nvd.nist.gov/vuln/detail/CVE-2025-27789
  - https://github.com/babel/babel/pull/17173
  - https://github.com/babel/babel/commit/d5952e80c0faa5ec20e35085531b6e572d31dad4
  - https://github.com/babel/babel

**依赖路径：**
- `node_modules/@eslint/eslintrc/node_modules/globals`

---
### `@vue/babel-helper-vue-jsx-merge-props@1.4.0`

**漏洞详情：**
- **漏洞 ID**：`GHSA-968p-4wvh-cqc8`
- **描述**：Babel has inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups
- **风险等级**：中危

- **参考链接**：
  - https://github.com/babel/babel/security/advisories/GHSA-968p-4wvh-cqc8
  - https://nvd.nist.gov/vuln/detail/CVE-2025-27789
  - https://github.com/babel/babel/pull/17173
  - https://github.com/babel/babel/commit/d5952e80c0faa5ec20e35085531b6e572d31dad4
  - https://github.com/babel/babel

**依赖路径：**
- `node_modules/@vue/babel-helper-vue-jsx-merge-props`

---
### `ajv@6.12.6`

**漏洞详情：**
- **漏洞 ID**：`GHSA-2g4f-4pwh-qvx6`
- **描述**：ajv has ReDoS when using `$data` option
- **风险等级**：中危

- **参考链接**：
  - https://nvd.nist.gov/vuln/detail/CVE-2025-69873
  - https://github.com/ajv-validator/ajv/pull/2586
  - https://github.com/ajv-validator/ajv/pull/2588
  - https://github.com/ajv-validator/ajv/commit/720a23fa453ffae8340e92c9b0fe886c54cfe0d5
  - https://github.com/EthanKim88/ethan-cve-disclosures/blob/main/CVE-2025-69873-ajv-ReDoS.md
  - https://github.com/advisories/GHSA-2g4f-4pwh-qvx6
  - https://github.com/ajv-validator/ajv
  - https://github.com/ajv-validator/ajv/releases/tag/v6.14.0
  - https://github.com/ajv-validator/ajv/releases/tag/v8.18.0

**依赖路径：**
- `node_modules/ajv`

---
### `axios@0.26.1`

**漏洞详情：**
- **漏洞 ID**：`GHSA-wf5p-g6vw-rhxx`
- **描述**：Axios Cross-Site Request Forgery Vulnerability
- **风险等级**：中危

- **参考链接**：
  - https://nvd.nist.gov/vuln/detail/CVE-2023-45857
  - https://github.com/axios/axios/issues/6006
  - https://github.com/axios/axios/issues/6022
  - https://github.com/axios/axios/pull/6028
  - https://github.com/axios/axios/pull/6091
  - https://github.com/axios/axios/commit/2755df562b9c194fba6d8b609a383443f6a6e967
  - https://github.com/axios/axios/commit/96ee232bd3ee4de2e657333d4d2191cd389e14d0
  - https://github.com/axios/axios
  - https://github.com/axios/axios/releases/tag/v0.28.0
  - https://github.com/axios/axios/releases/tag/v1.6.0
  - https://security.netapp.com/advisory/ntap-20240621-0006
  - https://security.snyk.io/vuln/SNYK-JS-AXIOS-6032459

**依赖路径：**
- `node_modules/axios`

---
### `estree-walker@2.0.2`

**漏洞详情：**
- **漏洞 ID**：`GHSA-4www-5p9h-95mh`
- **描述**：http-proxy-middleware can call writeBody twice because &#34;else if&#34; is not used
- **风险等级**：中危

- **参考链接**：
  - https://nvd.nist.gov/vuln/detail/CVE-2025-32996
  - https://github.com/chimurai/http-proxy-middleware/pull/1089
  - https://github.com/chimurai/http-proxy-middleware/commit/020976044d113fc0bcbbaf995e91d05e2829a145
  - https://github.com/chimurai/http-proxy-middleware
  - https://github.com/chimurai/http-proxy-middleware/releases/tag/v2.0.8
  - https://github.com/chimurai/http-proxy-middleware/releases/tag/v3.0.4

**依赖路径：**
- `node_modules/estree-walker`

---
### `estree-walker@2.0.2`

**漏洞详情：**
- **漏洞 ID**：`GHSA-9gqv-wp59-fq42`
- **描述**：http-proxy-middleware allows fixRequestBody to proceed even if bodyParser has failed
- **风险等级**：中危

- **参考链接**：
  - https://nvd.nist.gov/vuln/detail/CVE-2025-32997
  - https://github.com/chimurai/http-proxy-middleware/pull/1096
  - https://github.com/chimurai/http-proxy-middleware/commit/1bdccbeec243850f1d2bb50ea0ff2151e725d67e
  - https://github.com/chimurai/http-proxy-middleware
  - https://github.com/chimurai/http-proxy-middleware/releases/tag/v2.0.9
  - https://github.com/chimurai/http-proxy-middleware/releases/tag/v3.0.5

**依赖路径：**
- `node_modules/estree-walker`

---
### `get-intrinsic@1.2.4`

**漏洞详情：**
- **漏洞 ID**：`GHSA-mh29-5h37-fv8m`
- **描述**：js-yaml has prototype pollution in merge (&lt;&lt;)
- **风险等级**：中危

- **参考链接**：
  - https://github.com/nodeca/js-yaml/security/advisories/GHSA-mh29-5h37-fv8m
  - https://nvd.nist.gov/vuln/detail/CVE-2025-64718
  - https://github.com/nodeca/js-yaml/issues/730#issuecomment-3549635876
  - https://github.com/nodeca/js-yaml/commit/383665ff4248ec2192d1274e934462bb30426879
  - https://github.com/nodeca/js-yaml/commit/5278870a17454fe8621dbd8c445c412529525266
  - https://github.com/advisories/GHSA-mh29-5h37-fv8m
  - https://github.com/nodeca/js-yaml

**依赖路径：**
- `node_modules/get-intrinsic`

---
### `hosted-git-info/node_modules/lru-cache@6.0.0`

**漏洞详情：**
- **漏洞 ID**：`GHSA-xxjr-mmjv-4gpg`
- **描述**：Lodash has Prototype Pollution Vulnerability in `_.unset` and `_.omit` functions
- **风险等级**：中危

- **参考链接**：
  - https://github.com/lodash/lodash/security/advisories/GHSA-xxjr-mmjv-4gpg
  - https://nvd.nist.gov/vuln/detail/CVE-2025-13465
  - https://github.com/lodash/lodash/commit/edadd452146f7e4bad4ea684e955708931d84d81
  - https://github.com/lodash/lodash

**依赖路径：**
- `node_modules/hosted-git-info/node_modules/lru-cache`

---
### `is-windows@1.0.2`

**漏洞详情：**
- **漏洞 ID**：`GHSA-mwcw-c2x4-8c55`
- **描述**：Predictable results in nanoid generation when given non-integer values
- **风险等级**：中危

- **参考链接**：
  - https://nvd.nist.gov/vuln/detail/CVE-2024-55565
  - https://github.com/ai/nanoid/pull/510
  - https://github.com/ai/nanoid
  - https://github.com/ai/nanoid/compare/3.3.7...3.3.8
  - https://github.com/ai/nanoid/releases/tag/5.0.9
  - https://lists.debian.org/debian-lts-announce/2024/12/msg00025.html
  - https://lists.debian.org/debian-lts-announce/2025/01/msg00006.html

**依赖路径：**
- `node_modules/is-windows`

---
### `jest-worker@27.5.1`

**漏洞详情：**
- **漏洞 ID**：`GHSA-65ch-62r8-g69g`
- **描述**：node-forge is vulnerable to ASN.1 OID Integer Truncation
- **风险等级**：中危

- **参考链接**：
  - https://github.com/digitalbazaar/forge/security/advisories/GHSA-65ch-62r8-g69g
  - https://nvd.nist.gov/vuln/detail/CVE-2025-66030
  - https://github.com/digitalbazaar/forge/commit/3e0c35ace169cfca529a3e547a7848dc7bf57fdb
  - https://github.com/digitalbazaar/forge

**依赖路径：**
- `node_modules/jest-worker`

---
### `webpack-dev-server/node_modules/ws@8.18.0`

**漏洞详情：**
- **漏洞 ID**：`GHSA-4v9v-hfq4-rm2v`
- **描述**：webpack-dev-server users&#39; source code may be stolen when they access a malicious web site
- **风险等级**：中危

- **参考链接**：
  - https://github.com/webpack/webpack-dev-server/security/advisories/GHSA-4v9v-hfq4-rm2v
  - https://nvd.nist.gov/vuln/detail/CVE-2025-30359
  - https://github.com/webpack/webpack-dev-server/commit/5c9378bb01276357d7af208a0856ca2163db188e
  - https://github.com/webpack/webpack-dev-server/commit/d2575ad8dfed9207ed810b5ea0ccf465115a2239
  - https://github.com/webpack/webpack-dev-server

**依赖路径：**
- `node_modules/webpack-dev-server/node_modules/ws`

---
### `webpack-dev-server/node_modules/ws@8.18.0`

**漏洞详情：**
- **漏洞 ID**：`GHSA-9jgg-88mc-972h`
- **描述**：webpack-dev-server users&#39; source code may be stolen when they access a malicious web site with non-Chromium based browser
- **风险等级**：中危

- **参考链接**：
  - https://github.com/webpack/webpack-dev-server/security/advisories/GHSA-9jgg-88mc-972h
  - https://nvd.nist.gov/vuln/detail/CVE-2025-30360
  - https://github.com/webpack/webpack-dev-server/commit/5c9378bb01276357d7af208a0856ca2163db188e
  - https://github.com/webpack/webpack-dev-server/commit/72efaab83381a0e1c4914adf401cbd210b7de7eb
  - https://github.com/webpack/webpack-dev-server/commit/d2575ad8dfed9207ed810b5ea0ccf465115a2239
  - https://github.com/webpack/webpack-dev-server
  - https://github.com/webpack/webpack-dev-server/blob/55220a800ba4e30dbde2d98785ecf4c80b32f711/lib/Server.js#L3113-L3127

**依赖路径：**
- `node_modules/webpack-dev-server/node_modules/ws`

---
## 低危漏洞（8 个）

### `brace-expansion@1.1.11`

**漏洞详情：**
- **漏洞 ID**：`GHSA-v6h2-p8h4-qcjw`
- **描述**：brace-expansion Regular Expression Denial of Service vulnerability
- **风险等级**：低危

- **参考链接**：
  - https://nvd.nist.gov/vuln/detail/CVE-2025-5889
  - https://github.com/juliangruber/brace-expansion/pull/65/commits/a5b98a4f30d7813266b221435e1eaaf25a1b0ac5
  - https://github.com/juliangruber/brace-expansion/commit/0b6a9781e18e9d2769bb2931f4856d1360243ed2
  - https://github.com/juliangruber/brace-expansion/commit/15f9b3c75ebf5988198241fecaebdc45eff28a9f
  - https://github.com/juliangruber/brace-expansion/commit/36603d5f3599a37af9e85eda30acd7d28599c36e
  - https://github.com/juliangruber/brace-expansion/commit/c3c73c8b088defc70851843be88ccc3af08e7217
  - https://gist.github.com/mmmsssttt404/37a40ce7d6e5ca604858fe30814d9466
  - https://github.com/juliangruber/brace-expansion
  - https://vuldb.com/?ctiid.311660
  - https://vuldb.com/?id.311660
  - https://vuldb.com/?submit.585717

**依赖路径：**
- `node_modules/brace-expansion`

---
### `diff@4.0.2`

**漏洞详情：**
- **漏洞 ID**：`GHSA-73rr-hh4g-fpgx`
- **描述**：jsdiff has a Denial of Service vulnerability in parsePatch and applyPatch
- **风险等级**：低危

- **参考链接**：
  - https://github.com/kpdecker/jsdiff/security/advisories/GHSA-73rr-hh4g-fpgx
  - https://nvd.nist.gov/vuln/detail/CVE-2026-24001
  - https://github.com/kpdecker/jsdiff/issues/653
  - https://github.com/kpdecker/jsdiff/pull/649
  - https://github.com/kpdecker/jsdiff/commit/15a1585230748c8ae6f8274c202e0c87309142f5
  - https://github.com/kpdecker/jsdiff

**依赖路径：**
- `node_modules/diff`

---
### `JSONStream@1.3.5`

**漏洞详情：**
- **漏洞 ID**：`GHSA-76c9-3jph-rj3q`
- **描述**：on-headers is vulnerable to http response header manipulation
- **风险等级**：低危

- **参考链接**：
  - https://github.com/jshttp/on-headers/security/advisories/GHSA-76c9-3jph-rj3q
  - https://nvd.nist.gov/vuln/detail/CVE-2025-7339
  - https://github.com/expressjs/morgan/issues/315
  - https://github.com/jshttp/on-headers/issues/15
  - https://github.com/jshttp/on-headers/commit/c6e384908c9c6127d18831d16ab0bd96e1231867
  - https://cna.openjsf.org/security-advisories.html
  - https://github.com/jshttp/on-headers

**依赖路径：**
- `node_modules/JSONStream`

---
### `strip-bom@4.0.0`

**漏洞详情：**
- **漏洞 ID**：`GHSA-w7fw-mjwx-w883`
- **描述**：qs&#39;s arrayLimit bypass in comma parsing allows denial of service
- **风险等级**：低危

- **参考链接**：
  - https://github.com/ljharb/qs/security/advisories/GHSA-w7fw-mjwx-w883
  - https://nvd.nist.gov/vuln/detail/CVE-2026-2391
  - https://github.com/ljharb/qs/commit/f6a7abff1f13d644db9b05fe4f2c98ada6bf8482
  - https://github.com/ljharb/qs

**依赖路径：**
- `node_modules/strip-bom`

---
### `trim-newlines@3.0.1`

**漏洞详情：**
- **漏洞 ID**：`GHSA-52f5-9888-hmc6`
- **描述**：tmp allows arbitrary temporary file / directory write via symbolic link `dir` parameter
- **风险等级**：低危

- **参考链接**：
  - https://github.com/raszi/node-tmp/security/advisories/GHSA-52f5-9888-hmc6
  - https://nvd.nist.gov/vuln/detail/CVE-2025-54798
  - https://github.com/raszi/node-tmp/issues/207
  - https://github.com/raszi/node-tmp/commit/188b25e529496e37adaf1a1d9dccb40019a08b1b
  - https://github.com/raszi/node-tmp
  - https://lists.debian.org/debian-lts-announce/2025/08/msg00007.html

**依赖路径：**
- `node_modules/trim-newlines`

---
### `vue-eslint-parser/node_modules/semver@7.6.3`

**漏洞详情：**
- **漏洞 ID**：`GHSA-5j4c-8p2g-v4jx`
- **描述**：ReDoS vulnerability in vue package that is exploitable through inefficient regex evaluation in the parseHTML function
- **风险等级**：低危

- **参考链接**：
  - https://nvd.nist.gov/vuln/detail/CVE-2024-9506
  - https://github.com/vuejs/core
  - https://www.herodevs.com/vulnerability-directory/cve-2024-9506

**依赖路径：**
- `node_modules/vue-eslint-parser/node_modules/semver`

---
### `webpack-chain@6.5.1`

**漏洞详情：**
- **漏洞 ID**：`GHSA-38r7-794h-5758`
- **描述**：webpack buildHttp HttpUriPlugin allowedUris bypass via HTTP redirects → SSRF + cache persistence
- **风险等级**：低危

- **参考链接**：
  - https://github.com/webpack/webpack/security/advisories/GHSA-38r7-794h-5758
  - https://nvd.nist.gov/vuln/detail/CVE-2025-68157
  - https://github.com/webpack/webpack

**依赖路径：**
- `node_modules/webpack-chain`

---
### `webpack-chain@6.5.1`

**漏洞详情：**
- **漏洞 ID**：`GHSA-8fgc-7cc6-rx7x`
- **描述**：webpack buildHttp: allowedUris allow-list bypass via URL userinfo (@) leading to build-time SSRF behavior
- **风险等级**：低危

- **参考链接**：
  - https://github.com/webpack/webpack/security/advisories/GHSA-8fgc-7cc6-rx7x
  - https://nvd.nist.gov/vuln/detail/CVE-2025-68458
  - https://github.com/webpack/webpack

**依赖路径：**
- `node_modules/webpack-chain`

---
