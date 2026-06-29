export interface OutputHandlerResult {
  output: string;
}

/**
 * Output 블록 핸들러.
 * 들어온 입력을 그대로 출력한다 (결과 표시용).
 */
export function handleOutput(
  _config: Record<string, unknown>,
  inputs: string[]
): OutputHandlerResult {
  const combined = inputs.join("\n");
  return { output: combined };
}
