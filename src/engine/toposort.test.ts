import { describe, it, expect } from "vitest";
import { toposort } from "./toposort";

describe("toposort", () => {
  it("일자형 그래프를 올바른 순서로 정렬한다", () => {
    const result = toposort(
      ["a", "b", "c"],
      [
        { id: "e1", source: "a", target: "b" },
        { id: "e2", source: "b", target: "c" },
      ]
    );
    expect(result).toEqual(["a", "b", "c"]);
  });

  it("fan-in 그래프를 처리한다", () => {
    // a → c, b → c
    const result = toposort(
      ["a", "b", "c"],
      [
        { id: "e1", source: "a", target: "c" },
        { id: "e2", source: "b", target: "c" },
      ]
    );
    expect(result).toContain("a");
    expect(result).toContain("b");
    expect(result.indexOf("c")).toBe(2); // c는 마지막
  });

  it("사이클이 있으면 에러를 던진다", () => {
    expect(() =>
      toposort(
        ["a", "b"],
        [
          { id: "e1", source: "a", target: "b" },
          { id: "e2", source: "b", target: "a" },
        ]
      )
    ).toThrow("순환");
  });

  it("엣지 없는 단일 노드를 처리한다", () => {
    const result = toposort(["a"], []);
    expect(result).toEqual(["a"]);
  });
});
