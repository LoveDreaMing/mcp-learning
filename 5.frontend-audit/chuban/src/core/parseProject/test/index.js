import { parseProject } from '../index.js';

async function testLocalProject() {
  console.log('\n🧪 测试本地项目解析');

  // 使用当前项目自身作为测试对象
  const localPath = process.cwd();

  const pkg = await parseProject(localPath);

  console.log('📦 本地 package.json name:', pkg.name);

  if (!pkg.name) {
    throw new Error('❌ 本地项目解析失败：缺少 name 字段');
  }

  console.log('✅ 本地项目解析通过');
}

async function testRemoteProject() {
  console.log('\n🌐 测试远程项目解析');

  // 选一个稳定、有 package.json 的 GitHub 仓库
  const repoUrl = 'https://github.com/lodash/lodash';

  const pkg = await parseProject(repoUrl);

  console.log('📦 远程 package.json name:', pkg.name);

  if (!pkg.name) {
    throw new Error('❌ 远程项目解析失败：缺少 name 字段');
  }

  console.log('✅ 远程项目解析通过');
}

async function run() {
  console.log('🚀 开始测试 parseProject');

  await testLocalProject();
  await testRemoteProject();

  console.log('\n🎉 所有测试通过');
}

run().catch((err) => {
  console.error('\n💥 测试失败:', err);
  process.exit(1);
});
