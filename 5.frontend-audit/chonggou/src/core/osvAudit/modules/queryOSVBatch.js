import fetch from 'node-fetch';
import { HttpsProxyAgent } from 'https-proxy-agent';

const OSV_BATCH_API = 'https://api.osv.dev/v1/querybatch'; // OSV 批量查询 API
const DEFAULT_BATCH_SIZE = 100; // 每个子数组的长度
const DEFAULT_CONCURRENCY = 4; // 并发请求数
const DEFAULT_RETRIES = 3; // 重试次数
const HTTP_PROXY = 'http://127.0.0.1:1087'; // 代理服务器地址

/**
 * 将数组arr分割成多个子数组，每个子数组的长度为size。
 * @param {Array} arr - 需要分割的数组
 * @param {number} size - 子数组的长度
 * @returns {Array<Array>} - 分割后的子数组列表
 */
function chunkArray(arr, size) {
  const res = [];
  for (let i = 0; i < arr.length; i += size) {
    res.push(arr.slice(i, i + size));
  }
  return res;
}

/**
 * 根据给定的包管理器确定生态系统。
 * 目前仅支持“npm”，其他管理器将默认使用“npm”。
 * @param {'npm'|'yarn'|'pnpm'} manager - 包管理器的名称。
 * @returns {'npm'} - 确定的生态系统名称。
 */
function resolveEcosystem(manager) {
  switch (manager) {
    case 'npm':
    case 'yarn':
    case 'pnpm':
      return 'npm';
    default:
      return 'npm';
  }
}

/**
 * 批量请求 OSV API
 * @param {Array} flatDeps - 扁平依赖列表
 * @param {Object} options - 配置项
 * @param {number} options.batchSize - 每批依赖数量
 * @param {number} options.concurrency - 并发请求数
 * @param {number} options.retries - 重试次数
 * @param {'npm'|'yarn'|'pnpm'} options.manager - 包管理器
 */
export default async function queryOSVBatch(
  flatDeps,
  {
    batchSize = DEFAULT_BATCH_SIZE,
    concurrency = DEFAULT_CONCURRENCY,
    retries = DEFAULT_RETRIES,
    manager = 'npm'
  } = {}
) {
  const ecosystem = resolveEcosystem(manager);
  const batches = chunkArray(flatDeps, batchSize);

  const results = [];
  let index = 0;

  // 代理支持
  const agent = HTTP_PROXY ? new HttpsProxyAgent(HTTP_PROXY) : undefined;

  // 并发 worker
  async function worker() {
    while (index < batches.length) {
      const batch = batches[index++];
      let attempt = 0;

      while (attempt < retries) {
        attempt++;
        try {
          const res = await fetch(OSV_BATCH_API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              queries: batch.map((dep) => ({
                package: { name: dep.name, ecosystem },
                version: dep.version
              }))
            }),
            agent
          });

          if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
          }

          const json = await res.json();
          results.push(...json.results);
          break; // 成功就跳出重试循环
        } catch (err) {
          if (attempt >= retries) {
            throw new Error(
              `[OSV] Batch request failed after ${retries} attempts: ${err.message}`
            );
          }
          console.warn(
            `[OSV] Batch request attempt ${attempt} failed, retrying...`
          );
          await new Promise((r) => setTimeout(r, 1000 * attempt)); // 指数退避
        }
      }
    }
  }

  // 启动并发 worker
  await Promise.all(Array.from({ length: concurrency }).map(worker));

  return results;
}
