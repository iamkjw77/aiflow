export const BlockType = {
  INPUT: "input",
  FETCH: "fetch",
  AI: "ai",
  OUTPUT: "output",
} as const;

export type BlockType = (typeof BlockType)[keyof typeof BlockType];

export interface BlockDefinition {
  type: BlockType;
  label: string;
  description: string;
}

export const blockRegistry: BlockDefinition[] = [
  { type: BlockType.INPUT, label: "Input", description: "텍스트/URL 입력" },
  { type: BlockType.FETCH, label: "Fetch", description: "HTTP 요청 또는 자막 가져오기" },
  { type: BlockType.AI, label: "AI", description: "LLM 호출 (요약/번역/분류 등)" },
  { type: BlockType.OUTPUT, label: "Output", description: "결과 표시/저장" },
];
