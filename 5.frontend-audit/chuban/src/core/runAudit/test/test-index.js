/**
 * test-index.js
 * 测试 runAudit 函数
 */

import fs from 'fs';
import os from 'os';
import path from 'path';
import { randomUUID } from 'crypto';
import assert from 'assert';
import { runAudit } from '../index.js'; // 引入你的 runAudit 模块
import { generateLock } from '../../lockFile/index.js'; // 可选，如果想生成 lock 文件

async function runTest() {
  console.log('🧪 开始测试 runAudit');

  // 1️⃣ 创建临时工作目录
  const tempDir = path.join(os.tmpdir(), 'audit-test-' + randomUUID());
  await fs.promises.mkdir(tempDir, { recursive: true });
  console.log('📁 临时工作目录:', tempDir);

  // 2️⃣ 构造最小 package.json
  const packageJson = {
    name: 'audit-test',
    version: '1.0.0',
    private: true,
    dependencies: {
      lodash: '^4.17.21'
    }
  };

  // 3️⃣ 可选：生成 lock 文件
  await generateLock(tempDir, packageJson);

  // 4️⃣ 执行 runAudit
  const auditResult = await runAudit(tempDir, packageJson);

  // 5️⃣ 校验返回结果结构
  assert(auditResult, 'auditResult 不应为空');
  assert(auditResult.vulnerabilities, 'auditResult.vulnerabilities 不应为空');
  assert(auditResult.summary, 'auditResult.summary 不应为空');

  console.log('✅ auditResult.summary:', auditResult.summary);

  // 6️⃣ 检查 critical/high/moderate/low 是否存在数组
  ['critical', 'high', 'moderate', 'low'].forEach((level) => {
    assert(
      Array.isArray(auditResult.vulnerabilities[level]),
      `${level} 应为数组`
    );
  });

  // 7️⃣ 简单输出部分审计结果，方便检查
  console.log(
    '🔍 部分漏洞示例:',
    auditResult.vulnerabilities.high?.[0] || '无高危漏洞'
  );

  // 8️⃣ 清理临时目录
  await fs.promises.rm(tempDir, { recursive: true, force: true });
  console.log('🧹 临时目录已清理');

  console.log('🎉 runAudit 测试完成');
}

// 执行测试
runTest().catch((err) => {
  console.error('💥 测试失败:', err);
  process.exit(1);
});
