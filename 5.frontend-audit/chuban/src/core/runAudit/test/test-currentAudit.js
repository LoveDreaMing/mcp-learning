import assert from 'assert';
import { currentAudit } from '../modules/currentAudit.js';

async function runTests() {
  console.log('🧪 开始测试 currentAudit（真实 npm registry）');

  const result = await currentAudit('react', '16.8.0');

  if (result === null) {
    console.log('ℹ️ 当前包没有安全公告（这是合法结果）');
    return;
  }

  assert(result.name === 'react');
  assert(Array.isArray(result.problems));
  assert(typeof result.severity === 'string');

  console.log('✅ currentAudit 测试通过（存在 advisory）');
}

runTests().catch((err) => {
  console.error('💥 currentAudit 测试失败', err);
  process.exit(1);
});
