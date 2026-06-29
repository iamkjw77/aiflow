export interface FetchHandlerResult {
  output: string;
}

/**
 * Fetch 블록 핸들러 (임시 mock).
 * 실제 HTTP 요청은 다음 단계에서 구현한다.
 */
export async function handleFetch(
  config: Record<string, unknown>,
  inputs: string[]
): Promise<FetchHandlerResult> {
  const url = (config.url as string) ?? inputs[0] ?? "";

  if (!url) {
    return { output: "" };
  }

  // mock: URL을 그대로 반환
  return { output: `[fetched from ${url}]` };
}
