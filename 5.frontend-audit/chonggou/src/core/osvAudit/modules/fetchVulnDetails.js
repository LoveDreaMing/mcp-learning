import fetch from 'node-fetch';
import { HttpsProxyAgent } from 'https-proxy-agent';

const HTTP_PROXY = 'http://127.0.0.1:1087'; // 代理服务器地址

/**
 * 根据 OSV 查询结果和依赖项列表，fetch 完整的漏洞信息。
 * @param {Array<object>} queryResults - OSV 查询结果，一个对象数组，每个对象都包含 `vulns` 属性，表示漏洞信息列表。
 * @param {Array<object>} flatDeps - 一个对象数组，每个对象都包含 `name` 和 `version` 属性，表示依赖项名称和版本号。
 * @returns {Promise<Array<object>>} 一个 Promise 对象，resolve 后的值是一个对象数组，每个对象都包含 `dep` 和 `vuln` 属性，表示依赖项信息和漏洞信息。
 */
export default async function fetchVulnDetails(queryResults, flatDeps) {
  const results = [];

  for (let i = 0; i < queryResults.length; i++) {
    const { vulns } = queryResults[i] || {};
    const dep = flatDeps[i]; // 用 flatDeps 对应索引获取 dep 信息

    if (!vulns || !dep) continue;

    for (const vuln of vulns) {
      // 如果已有完整信息
      if (vuln.details && vuln.affected) {
        results.push({ dep, vuln });
        continue;
      }

      // 拉取完整信息
      try {
        // 代理支持
        const agent = HTTP_PROXY ? new HttpsProxyAgent(HTTP_PROXY) : undefined;
        const res = await fetch(`https://api.osv.dev/v1/vulns/${vuln.id}`, {
          agent
        });
        if (!res.ok) continue;
        const full = await res.json();
        results.push({ dep, vuln: full });
      } catch (err) {
        console.error(`[OSV] fetch vuln ${vuln.id} failed`, err.message);
      }
    }
  }

  return results;
}
