import type { Workflow } from "@/types";
import { toposort } from "./toposort";
import { handlers } from "./handlers";
import type { BlockType } from "@/nodes/registry";

export interface RunResult {
  outputs: Record<string, string>;
}

/**
 * 워크플로우를 실행한다.
 * 1. 노드를 위상정렬
 * 2. 순서대로 각 노드의 핸들러를 실행
 * 3. 각 노드의 출력을 다음 노드의 입력으로 전달
 */
export async function runWorkflow(workflow: Workflow): Promise<RunResult> {
  const { nodes, edges } = workflow;

  const nodeIds = nodes.map((n) => n.id);
  const sorted = toposort(nodeIds, edges);

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const outputs: Record<string, string> = {};

  for (const nodeId of sorted) {
    const node = nodeMap.get(nodeId);
    if (!node) {
      throw new Error(`노드를 찾을 수 없습니다: ${nodeId}`);
    }

    // 이 노드로 들어오는 엣지의 출발 노드 출력을 입력으로 수집
    const inputs = edges
      .filter((e) => e.target === nodeId)
      .map((e) => outputs[e.source] ?? "");

    const handler = handlers[node.type as BlockType];
    if (!handler) {
      throw new Error(`핸들러가 없는 블록 타입입니다: ${node.type}`);
    }

    const result = await handler(node.config, inputs);
    outputs[nodeId] = result.output;
  }

  return { outputs };
}
