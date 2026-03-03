import assert from 'assert';
import { normalizeAuditResult } from '../modules/normalizeAuditResult.js';

console.log('🧪 开始测试 normalizeAuditResult');

/**
 * 构造一个最小可用的 mock npm audit(v2) 结果
 */
const mockAuditResult = {
  vulnerabilities: {
    lodash: {
      name: 'lodash',
      severity: 'high',
      via: [
        {
          source: 123,
          name: 'lodash',
          title: 'Prototype Pollution',
          severity: 'high',
          range: '<4.17.21'
        }
      ],
      effects: [],
      nodes: ['node_modules/lodash']
    },

    axios: {
      name: 'axios',
      severity: 'moderate',
      via: [
        {
          source: 456,
          name: 'axios',
          title: 'SSRF',
          severity: 'moderate',
          range: '<0.21.2'
        }
      ],
      effects: ['follow-redirects'],
      nodes: ['node_modules/axios']
    },

    // ✅ 补齐依赖节点
    'follow-redirects': {
      name: 'follow-redirects',
      severity: 'low',
      via: [],
      effects: [],
      nodes: ['node_modules/follow-redirects']
    }
  }
};

function runTests() {
  const result = normalizeAuditResult(mockAuditResult);

  assert.ok(result);
  assert.ok(result.vulnerabilities);

  const { vulnerabilities } = result;

  // 1️⃣ 分组是否存在
  assert.ok(Array.isArray(vulnerabilities.high));
  assert.ok(Array.isArray(vulnerabilities.moderate));
  assert.ok(Array.isArray(vulnerabilities.low));
  assert.ok(Array.isArray(vulnerabilities.critical));

  // 2️⃣ lodash → high
  assert.strictEqual(vulnerabilities.high.length, 1);
  assert.strictEqual(vulnerabilities.high[0].name, 'lodash');

  // 3️⃣ axios → moderate
  assert.strictEqual(vulnerabilities.moderate.length, 1);
  assert.strictEqual(vulnerabilities.moderate[0].name, 'axios');

  // 4️⃣ debug 被过滤（没有 object via）
  assert.strictEqual(vulnerabilities.low.length, 0);

  // 5️⃣ problems 只包含 object via
  const axiosProblems = vulnerabilities.moderate[0].problems;
  assert.strictEqual(axiosProblems.length, 1);
  assert.strictEqual(axiosProblems[0].name, 'axios');

  // 6️⃣ depChains 生成
  const depChains = vulnerabilities.moderate[0].depChains;
  assert.ok(Array.isArray(depChains));
  assert.ok(depChains.length > 0);

  console.log('✅ 所有 normalizeAuditResult 测试通过');
}

try {
  runTests();
} catch (err) {
  console.error('❌ normalizeAuditResult 测试失败');
  console.error(err);
  process.exit(1);
}
