import { describe, it, expect } from "vitest";
import { runWorkflow } from "./run";
import type { Workflow } from "@/types";

describe("runWorkflow", () => {
  it("input → output 워크플로우를 실행한다", async () => {
    const wf: Workflow = {
      id: "wf1",
      name: "테스트",
      nodes: [
        { id: "n1", type: "input", config: { value: "hello" }, position: { x: 0, y: 0 } },
        { id: "n2", type: "output", config: {}, position: { x: 0, y: 1 } },
      ],
      edges: [{ id: "e1", source: "n1", target: "n2" }],
    };

    const result = await runWorkflow(wf);
    expect(result.outputs.n1).toBe("hello");
    expect(result.outputs.n2).toBe("hello");
  });

  it("input → ai(summarize) → output 워크플로우를 실행한다", async () => {
    const wf: Workflow = {
      id: "wf2",
      name: "요약 테스트",
      nodes: [
        { id: "n1", type: "input", config: { value: "a".repeat(100) }, position: { x: 0, y: 0 } },
        { id: "n2", type: "ai", config: { task: "summarize" }, position: { x: 0, y: 1 } },
        { id: "n3", type: "output", config: {}, position: { x: 0, y: 2 } },
      ],
      edges: [
        { id: "e1", source: "n1", target: "n2" },
        { id: "e2", source: "n2", target: "n3" },
      ],
    };

    const result = await runWorkflow(wf);
    expect(result.outputs.n3.length).toBeLessThan(100);
    expect(result.outputs.n3.length).toBeGreaterThan(0);
  });

  it("사이클이 있으면 에러를 던진다", async () => {
    const wf: Workflow = {
      id: "wf3",
      name: "사이클",
      nodes: [
        { id: "n1", type: "input", config: { value: "x" }, position: { x: 0, y: 0 } },
        { id: "n2", type: "output", config: {}, position: { x: 0, y: 1 } },
      ],
      edges: [
        { id: "e1", source: "n1", target: "n2" },
        { id: "e2", source: "n2", target: "n1" },
      ],
    };

    await expect(runWorkflow(wf)).rejects.toThrow("순환");
  });
});
