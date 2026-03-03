import { createWorkDir, deleteWorkDir } from '../index.js';
import fs from 'fs';

async function runTest() {
  console.log('🚀 开始测试 workDir 模块');

  // 1️⃣ 创建工作目录
  const workDir = await createWorkDir();
  console.log('✅ 创建的工作目录:', workDir);

  // 2️⃣ 验证目录是否存在
  const exists = fs.existsSync(workDir);
  console.log('📂 目录是否存在:', exists);

  if (!exists) {
    throw new Error('❌ 工作目录未成功创建');
  }

  // 3️⃣ 在工作目录中写一个测试文件
  const testFile = `${workDir}/test.txt`;
  await fs.promises.writeFile(testFile, 'hello workspace');
  console.log('📝 测试文件已创建:', testFile);

  // 4️⃣ 删除工作目录
  await deleteWorkDir(workDir);
  console.log('🗑️ 工作目录已删除');

  // 5️⃣ 验证目录是否已删除
  const stillExists = fs.existsSync(workDir);
  console.log('📂 删除后是否存在:', stillExists);

  if (stillExists) {
    throw new Error('❌ 工作目录未成功删除');
  }

  console.log('🎉 所有测试通过');
}

// 执行
runTest().catch((err) => {
  console.error('💥 测试失败:', err);
  process.exit(1);
});
