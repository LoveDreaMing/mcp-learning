import fs from 'fs';
import path from 'path';
import os from 'os';
import { randomUUID } from 'crypto';
import { generateLock } from '../index.js';

async function runTest() {
  console.log('🚀 开始测试 generateLock');

  // 1️⃣ 创建一个临时工作目录
  const tempDir = path.join(os.tmpdir(), 'lock-test-' + randomUUID());
  await fs.promises.mkdir(tempDir, { recursive: true });

  console.log('📁 临时工作目录:', tempDir);

  // 2️⃣ 构造一个最小 package.json
  const packageJson = {
    name: 'lock-test',
    version: '1.0.0',
    private: true,
    dependencies: {
      lodash: '^4.17.21'
    }
  };

  // 3️⃣ 生成 lock 文件
  await generateLock(tempDir, packageJson);
  console.log('🔒 generateLock 执行完成');

  // 4️⃣ 校验 package.json 是否存在
  const pkgPath = path.join(tempDir, 'package.json');
  if (!fs.existsSync(pkgPath)) {
    throw new Error('❌ package.json 未生成');
  }

  console.log('✅ package.json 已生成');

  // 5️⃣ 校验 package-lock.json 是否存在
  const lockPath = path.join(tempDir, 'package-lock.json');
  if (!fs.existsSync(lockPath)) {
    throw new Error('❌ package-lock.json 未生成');
  }

  console.log('✅ package-lock.json 已生成');

  // 6️⃣ 简单校验 lock 内容
  const lock = JSON.parse(await fs.promises.readFile(lockPath, 'utf8'));
  if (!lock.dependencies || !lock.dependencies.lodash) {
    throw new Error('❌ lock 文件内容不正确');
  }

  console.log('🧪 lock 文件内容校验通过');

  // 7️⃣ 清理
  await fs.promises.rm(tempDir, { recursive: true, force: true });
  console.log('🧹 临时目录已清理');

  console.log('🎉 generateLock 测试通过');
}

runTest().catch((err) => {
  console.error('💥 测试失败:', err);
  process.exit(1);
});
