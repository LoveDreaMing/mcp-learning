import path from 'path';
import fs from 'fs';

export default async function parseLocalProject(projectPath) {
  const packageJsonPath = path.join(projectPath, 'package.json');

  let content;
  try {
    content = await fs.promises.readFile(packageJsonPath, 'utf8');
  } catch (err) {
    if (err.code === 'ENOENT') {
      throw new Error(`package.json not found in ${projectPath}`);
    }
    throw err;
  }

  try {
    return JSON.parse(content);
  } catch (err) {
    throw new Error(`Invalid package.json in ${projectPath}: ${err.message}`);
  }
}
