import type { BlockType } from "@/nodes/registry";
import { handleInput } from "./input";
import { handleOutput } from "./output";
import { handleAi } from "./ai";
import { handleFetch } from "./fetch";

type HandlerFn = (
  config: Record<string, unknown>,
  inputs: string[]
) => { output: string } | Promise<{ output: string }>;

export const handlers: Record<BlockType, HandlerFn> = {
  input: handleInput,
  output: handleOutput,
  ai: handleAi,
  fetch: handleFetch,
};
