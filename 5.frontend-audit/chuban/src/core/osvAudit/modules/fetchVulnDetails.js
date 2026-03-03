import fetch from 'node-fetch';

function collectVulnIds(queryResult) {
  const ids = new Set();
  for (const r of queryResult.results) {
    if (!r.vulns) continue; // 没有漏洞就跳过
    if (r.vulns) {
      r.vulns.forEach((v) => ids.add(v.id));
    }
  }
  return [...ids];
}

export default async function fetchVulnDetails(queryResult) {
  const ids = collectVulnIds(queryResult);
  // console.log('ids===>', ids.length, ids);

  return Promise.all(
    ids.map(async (id) => {
      const res = await fetch(`https://api.osv.dev/v1/vulns/${id}`);
      if (!res.ok) {
        throw new Error(`Fetch vuln ${id} failed`);
      }
      return res.json();
    })
  );
}
