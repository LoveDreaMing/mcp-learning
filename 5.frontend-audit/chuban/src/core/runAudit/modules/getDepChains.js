/**
 * 从某个漏洞节点出发，获取所有依赖链
 * 遇到环时，直接终止该路径
 *
 * @param {Object} startNode 当前漏洞节点
 * @param {Record<string, Object>} nodeMap 所有漏洞节点映射
 * @returns {string[][]} 依赖路径数组
 */
export function getDependencyChains(startNode, nodeMap) {
  const results = [];
  const path = [];
  const visited = new Set();

  function dfs(node) {
    if (!node) return;

    // 检测环
    if (visited.has(node.name)) {
      results.push([...path, node.name]);
      return;
    }

    visited.add(node.name);
    path.push(node.name);

    const effects = node.effects || [];

    if (effects.length === 0) {
      results.push([...path]);
    } else {
      for (const depName of effects) {
        dfs(nodeMap[depName]);
      }
    }

    // 回溯
    path.pop();
    visited.delete(node.name);
  }

  dfs(startNode);
  return results;
}
