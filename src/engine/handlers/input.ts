export interface InputHandlerResult {
  output: string;
}

/**
 * Input 블록 핸들러.
 * config.value를 그대로 출력으로 내보낸다.
 * 빈 입력이면 빈 문자열을 반환한다 (앱이 죽지 않도록).
 */
export function handleInput(
  config: Record<string, unknown>,
  _inputs: string[]
): InputHandlerResult {
  const value = config.value;

  if (typeof value === "string") {
    return { output: value };
  }

  return { output: "" };
}
