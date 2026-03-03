import fs from 'fs';
import path from 'path';
import os from 'os';
import { randomUUID } from 'crypto';
import auditProject from '../index.js'; // 根据你的入口文件调整路径

async function runTest() {
  console.log('🚀 开始测试 auditProject 全流程');

  // 1️⃣ 创建临时“被审计项目”
  const projectDir = path.join(os.tmpdir(), 'audit-project-' + randomUUID());
  await fs.promises.mkdir(projectDir, { recursive: true });

  console.log('📁 被审计项目目录:', projectDir);

  // 2️⃣ 构造一个最小 package.json（包含已知依赖）
  const packageJson = {
    name: 'audit-test-project',
    version: '1.0.0',
    private: true,
    dependencies: {
      lodash: '^4.17.21'
    }
  };

  await fs.promises.writeFile(
    path.join(projectDir, 'package.json'),
    JSON.stringify(packageJson, null, 2),
    'utf8'
  );

  console.log('📦 package.json 已创建');

  // 3️⃣ 设置输出 Markdown 路径
  const outputPath = path.join(os.tmpdir(), `audit-report-${randomUUID()}.md`);

  console.log('📝 审计报告输出路径:', outputPath);

  // 4️⃣ 执行完整审计流程
  await auditProject(projectDir, outputPath);

  console.log('🔍 auditProject 执行完成');

  // 5️⃣ 校验输出文件是否存在
  if (!fs.existsSync(outputPath)) {
    throw new Error('❌ 审计报告未生成');
  }

  console.log('✅ 审计报告已生成');

  // 6️⃣ 简单校验内容
  const report = await fs.promises.readFile(outputPath, 'utf8');

  if (!report || report.length < 50) {
    throw new Error('❌ 审计报告内容异常（内容过短）');
  }

  console.log('📄 审计报告内容示例（前 300 字）：\n');
  console.log(report.slice(0, 300));
  console.log('\n---');

  // 7️⃣ 清理测试产物
  await fs.promises.rm(projectDir, { recursive: true, force: true });
  await fs.promises.rm(outputPath, { force: true });

  console.log('🧹 测试文件已清理');
  console.log('🎉 auditProject 全流程测试通过');
}

runTest().catch((err) => {
  console.error('💥 测试失败');
  console.error(err);
  process.exit(1);
});
