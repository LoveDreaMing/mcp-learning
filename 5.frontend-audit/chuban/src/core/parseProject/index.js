import parseLocalProject from './modules/parseLocalProject.js';
import parseRemoteProject from './modules/parseRemoteProject.js';

export function parseProject(projectPath) {
  if (projectPath.startsWith('http://') || projectPath.startsWith('https://')) {
    return parseRemoteProject(projectPath);
  }
  return parseLocalProject(projectPath);
}
