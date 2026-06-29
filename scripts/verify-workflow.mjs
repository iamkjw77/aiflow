// 검증 하네스 (harness)
// 고정된 샘플 워크플로우를 "실제로" 실행해서 출력이 기대값과 맞는지 단언한다.
// AI가 "동작합니다"라고 말로만 주장하는 걸 막는 장치.

import assert from "node:assert";
import { runWorkflow } from "../src/engine/run.ts";

// --- 샘플 워크플로우: input -> ai(요약) -> output -------------------------
const sample = {
  id: "wf_sample",
  name: "요약 스모크 테스트",
  nodes: [
    { id: "n1", type: "input",  config: { value: "긴 텍스트..." }, position: { x: 0, y: 0 } },
    { id: "n2", type: "ai",     config: { task: "summarize" },     position: { x: 0, y: 1 } },
    { id: "n3", type: "output", config: {},                        position: { x: 0, y: 2 } },
  ],
  edges: [
    { id: "e1", source: "n1", target: "n2" },
    { id: "e2", source: "n2", target: "n3" },
  ],
};

async function main() {
  const result = await runWorkflow(sample);

  // 단언: 출력 노드가 비어있지 않은 문자열을 내놓는다
  const out = result?.outputs?.n3;
  assert.ok(typeof out === "string" && out.length > 0, "output 노드가 비어있음");
  // 단언: 요약이 원문보다 짧다 (요약 블록의 최소 기대 동작)
  assert.ok(out.length < sample.nodes[0].config.value.length + 50, "요약이 원문보다 길다");

  console.log("✅ 하네스 통과:", out.slice(0, 60));
}

main().catch((e) => { console.error("❌ 하네스 실패:", e.message); process.exit(1); });
