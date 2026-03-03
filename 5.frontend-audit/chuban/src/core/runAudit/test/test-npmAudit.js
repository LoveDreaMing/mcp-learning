/**
 * test-npmAudit.js
 * 测试 npmAudit 函数
 */

import fs from 'fs';
import path from 'path';
import os from 'os';
import { randomUUID } from 'crypto';
import assert from 'assert';
import { npmAudit } from '../modules/npmAudit.js';
import { generateLock } from '../../lockFile/index.js'; // 用于生成 package-lock.json

async function runTest() {
  console.log('🧪 开始测试 npmAudit');

  // 1️⃣ 创建临时工作目录
  const tempDir = path.join(os.tmpdir(), 'npmAudit-test-' + randomUUID());
  await fs.promises.mkdir(tempDir, { recursive: true });
  console.log('📁 临时工作目录:', tempDir);

  // 2️⃣ 写入最小 package.json
  const packageJson = {
    name: 'npmAudit-test',
    version: '1.0.0',
    private: true,
    dependencies: {
      lodash: '^4.17.21', // 保证有依赖可审计
    },
  };
  const pkgPath = path.join(tempDir, 'package.json');
  await fs.promises.writeFile(pkgPath, JSON.stringify(packageJson, null, 2), 'utf8');

  // 3️⃣ 生成 package-lock.json
  await generateLock(tempDir, packageJson);

  // 4️⃣ 调用 npmAudit
  const auditResult = await npmAudit(tempDir);

  // 5️⃣ 校验返回结果
  assert(auditResult, 'auditResult 不应为空');
  assert(typeof auditResult === 'object', 'auditResult 应该是对象');
  assert(auditResult.vulnerabilities, 'auditResult.vulnerabilities 不应为空');

  console.log('✅ npmAudit 返回结果结构校验通过');
  console.log('🔍 部分漏洞示例:', auditResult.vulnerabilities.lodash || 'lodash 无漏洞');

  // 6️⃣ 清理临时目录
  await fs.promises.rm(tempDir, { recursive: true, force: true });
  console.log('🧹 临时目录已清理');

  console.log('🎉 npmAudit 测试完成');
}

runTest().catch((err) => {
  console.error('💥 测试失败:', err);
  process.exit(1);
});
