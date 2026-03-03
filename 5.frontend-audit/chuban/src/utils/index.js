// import { exec } from 'child_process';
// import { promisify } from 'util';

// const execAsync = promisify(exec); // 将 exec 转换为返回 Promise 的函数
// /**
//  * 在指定目录中执行命令
//  * @param {string} cmd - 要执行的命令
//  * @param {string} cwd - 工作目录
//  * @returns {Promise<string>} stdout 输出
//  */
// async function runCommand(cmd, cwd) {
//   try {
//     const { stdout, stderr } = await execAsync(cmd, {
//       cwd,
//       encoding: 'utf8',
//       maxBuffer: 10 * 1024 * 1024 // 10MB，防止大输出导致进程崩溃
//     });

//     // npm 有时会把 warning 打到 stderr，但不代表失败
//     if (stderr) {
//       console.warn('[command stderr]', stderr.trim());
//     }

//     return stdout;
//   } catch (err) {
//     // npm audit / install 失败时，stdout 里可能仍有 JSON
//     if (err.stdout) {
//       return err.stdout.toString();
//     }

//     const message = [
//       'Command execution failed',
//       `cmd: ${cmd}`,
//       `cwd: ${cwd}`,
//       err.stderr ? `stderr: ${err.stderr}` : ''
//     ]
//       .filter(Boolean)
//       .join('\n');

//     throw new Error(message);
//   }
// }

// export { runCommand };

import { spawn } from 'child_process';

export function runCommand(cmd, cwd) {
  return new Promise((resolve, reject) => {
    const parts = cmd.split(' ');
    const proc = spawn(parts[0], parts.slice(1), {
      cwd,
      stdio: ['ignore', 'pipe', 'pipe'],
      shell: true
    });

    let stdout = '';
    let stderr = '';

    proc.stdout.on('data', (chunk) => {
      stdout += chunk.toString();
      process.stdout.write(chunk); // 可选：打印实时输出
    });

    proc.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
      process.stderr.write(chunk); // 可选：打印实时错误
    });

    proc.on('error', (err) => reject(err));

    proc.on('close', (code) => {
      if (code === 0 || code === 1) {
        resolve(stdout);
      } else {
        const message = [
          `Command failed with code ${code}`,
          `cmd: ${cmd}`,
          `cwd: ${cwd}`,
          stderr ? `stderr: ${stderr}` : ''
        ]
          .filter(Boolean)
          .join('\n');
        reject(new Error(message));
      }
    });
  });
}
