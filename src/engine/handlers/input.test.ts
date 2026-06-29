import { describe, it, expect } from "vitest";
import { handleInput } from "./input";

describe("handleInput", () => {
  it("config.value 문자열을 그대로 출력한다", () => {
    const result = handleInput({ value: "안녕하세요" }, []);
    expect(result.output).toBe("안녕하세요");
  });

  it("빈 문자열도 정상 처리한다", () => {
    const result = handleInput({ value: "" }, []);
    expect(result.output).toBe("");
  });

  it("config.value가 없으면 빈 문자열을 반환한다", () => {
    const result = handleInput({}, []);
    expect(result.output).toBe("");
  });

  it("config.value가 문자열이 아니면 빈 문자열을 반환한다", () => {
    const result = handleInput({ value: 123 }, []);
    expect(result.output).toBe("");
  });

  it("긴 텍스트도 그대로 통과한다", () => {
    const longText = "a".repeat(10000);
    const result = handleInput({ value: longText }, []);
    expect(result.output).toBe(longText);
  });
});
