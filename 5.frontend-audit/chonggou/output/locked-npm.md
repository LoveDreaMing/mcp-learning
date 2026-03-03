
# `locked-npm` 安全审计报告

## 📊 漏洞概览

共发现 **3** 个安全漏洞：

- **严重漏洞**：0 个
- **高危漏洞**：1 个
- **中危漏洞**：2 个
- **低危漏洞**：0 个

---

## 高危漏洞（1 个）

### `lodash@4.17.20`

**漏洞详情：**
- **漏洞 ID**：`GHSA-35jh-r3h4-6jhm`
- **描述**：Command Injection in lodash
- **风险等级**：高危

- **参考链接**：
  - https://nvd.nist.gov/vuln/detail/CVE-2021-23337
  - https://github.com/lodash/lodash/commit/3469357cff396a26c363f8c1b5a91dde28ba4b1c
  - https://www.oracle.com/security-alerts/cpuoct2021.html
  - https://www.oracle.com/security-alerts/cpujul2022.html
  - https://www.oracle.com/security-alerts/cpujan2022.html
  - https://www.oracle.com//security-alerts/cpujul2021.html
  - https://snyk.io/vuln/SNYK-JS-LODASH-1040724
  - https://snyk.io/vuln/SNYK-JAVA-ORGWEBJARSNPM-1074929
  - https://snyk.io/vuln/SNYK-JAVA-ORGWEBJARSBOWERGITHUBLODASH-1074931
  - https://snyk.io/vuln/SNYK-JAVA-ORGWEBJARSBOWER-1074928
  - https://snyk.io/vuln/SNYK-JAVA-ORGWEBJARS-1074930
  - https://snyk.io/vuln/SNYK-JAVA-ORGFUJIONWEBJARS-1074932
  - https://security.netapp.com/advisory/ntap-20210312-0006
  - https://github.com/rubysec/ruby-advisory-db/blob/master/gems/lodash-rails/CVE-2021-23337.yml
  - https://github.com/lodash/lodash/blob/ddfd9b11a0126db2302cb70ec9973b66baec0975/lodash.js#L14851
  - https://github.com/lodash/lodash
  - https://cert-portal.siemens.com/productcert/pdf/ssa-637483.pdf

**依赖路径：**
- `node_modules/lodash`

---
## 中危漏洞（2 个）

### `lodash@4.17.20`

**漏洞详情：**
- **漏洞 ID**：`GHSA-29mw-wpgm-hmr9`
- **描述**：Regular Expression Denial of Service (ReDoS) in lodash
- **风险等级**：中危

- **参考链接**：
  - https://nvd.nist.gov/vuln/detail/CVE-2020-28500
  - https://github.com/github/advisory-database/pull/6139
  - https://github.com/lodash/lodash/pull/5065
  - https://github.com/lodash/lodash/pull/5065/commits/02906b8191d3c100c193fe6f7b27d1c40f200bb7
  - https://github.com/lodash/lodash/commit/c4847ebe7d14540bb28a8b932a9ce1b9ecbfee1a
  - https://www.oracle.com/security-alerts/cpuoct2021.html
  - https://www.oracle.com/security-alerts/cpujul2022.html
  - https://www.oracle.com/security-alerts/cpujan2022.html
  - https://www.oracle.com//security-alerts/cpujul2021.html
  - https://snyk.io/vuln/SNYK-JS-LODASH-1018905
  - https://snyk.io/vuln/SNYK-JAVA-ORGWEBJARSNPM-1074893
  - https://snyk.io/vuln/SNYK-JAVA-ORGWEBJARSBOWERGITHUBLODASH-1074895
  - https://snyk.io/vuln/SNYK-JAVA-ORGWEBJARSBOWER-1074892
  - https://snyk.io/vuln/SNYK-JAVA-ORGWEBJARS-1074894
  - https://snyk.io/vuln/SNYK-JAVA-ORGFUJIONWEBJARS-1074896
  - https://security.netapp.com/advisory/ntap-20210312-0006
  - https://github.com/rubysec/ruby-advisory-db/blob/master/gems/lodash-rails/CVE-2020-28500.yml
  - https://github.com/lodash/lodash/blob/npm/trimEnd.js%23L8
  - https://github.com/lodash/lodash
  - https://cert-portal.siemens.com/productcert/pdf/ssa-637483.pdf

**依赖路径：**
- `node_modules/lodash`

---
### `lodash@4.17.20`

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
- `node_modules/lodash`

---
