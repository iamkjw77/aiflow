export interface AiHandlerResult {
  output: string;
}

/**
 * AI 블록 핸들러 (임시 mock).
 * LLM 연동 전까지는 task에 따라 단순 변환을 수행한다.
 * 실제 LLM 연동은 다음 단계에서 이 함수를 교체한다.
 */
export async function handleAi(
  config: Record<string, unknown>,
  inputs: string[]
): Promise<AiHandlerResult> {
  const task = (config.task as string) ?? "";
  const text = inputs.join("\n");

  if (!text) {
    return { output: "" };
  }

  switch (task) {
    case "summarize":
      // mock: 앞 50자만 잘라서 반환
      return { output: text.slice(0, 50) };
    case "translate":
      return { output: `[번역] ${text}` };
    default:
      return { output: text };
  }
}
