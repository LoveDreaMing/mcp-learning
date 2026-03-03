import fetch from 'node-fetch';

const BATCH_SIZE = 100; // 每批请求 100 个依赖，可根据实际情况调

function buildOSVQueries(deps) {
  return {
    queries: deps.map((dep) => ({
      package: {
        name: dep.name,
        ecosystem: dep.ecosystem
      },
      version: dep.version.replace(/^[~^]/, '') // 去掉 ^ ~ 前缀
    }))
  };
}

export default async function queryOSVBatch(deps) {
  const allResults = [];

  for (let i = 0; i < deps.length; i += BATCH_SIZE) {
    const batch = deps.slice(i, i + BATCH_SIZE);
    const body = buildOSVQueries(batch);

    const res = await fetch('https://api.osv.dev/v1/querybatch', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!res.ok) {
      const text = await res.text();
      console.error('Failed batch query:', text);
      throw new Error(`OSV querybatch failed: ${res.status}`);
    }

    const data = await res.json();
    allResults.push(...data.results);
  }

  return { results: allResults };
}
