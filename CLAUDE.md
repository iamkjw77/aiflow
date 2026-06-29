# CLAUDE.md — 프로젝트 컨텍스트

> 이 파일은 AI가 매 작업마다 참고하는 "프로젝트의 고정 지식"이다.
> 새 결정이 생기면 여기에 반영하고, 큰 결정은 `docs/decisions/`에 ADR로 남긴다.

## 제품 한 줄 요약

사용자가 블록을 끌어다 연결해 자기만의 자동화를 만드는 노코드 워크플로우 빌더.
각 블록 안에는 AI(LLM)가 들어갈 수 있다.

## 핵심 데이터 모델 (절대 임의로 바꾸지 말 것)

워크플로우는 JSON 하나로 표현한다.

```ts
type Workflow = { id: string; name: string; nodes: Node[]; edges: Edge[] };
type Node = { id: string; type: BlockType; config: Record<string, unknown>; position: { x: number; y: number } };
type Edge = { id: string; source: string; target: string };
```

- `nodes`/`edges`가 저장 단위이자 실행 입력이다.
- `BlockType`은 블록 레지스트리(`src/nodes/registry.ts`)에 등록된 값만 허용한다.

## 실행 모델

- 노드를 **위상정렬(topological sort)** 한 뒤 순서대로 실행한다.
- 각 노드의 입력 = 자신에게 들어오는 edge의 출발 노드들의 출력.
- 사이클(순환)은 실행 거부 + 명확한 에러 메시지.

## v1 블록 (이 4종으로 시작)

1. `input` — 텍스트/URL 입력
2. `fetch` — HTTP 요청 또는 자막 가져오기
3. `ai` — LLM 호출 (config로 요약/번역/분류 등 프롬프트 지정)
4. `output` — 결과 표시/저장

분기·반복은 v1 이후에 얹는다. 지금은 일자형 + 단순 fan-in까지만.

## 폴더 구조

```
src/
  editor/   캔버스, 블록 서랍, 노드 설정 패널 (@xyflow/react)
  nodes/    블록별 컴포넌트 + 설정 패널 + registry.ts
  engine/   위상정렬 + 실행기 + 블록 핸들러
  lib/      LLM 클라이언트, supabase 클라이언트, 공용 유틸
scripts/    verify-workflow.mjs 등 검증 하네스
docs/decisions/  ADR
```

## 기술 스택

Next.js + TypeScript, `@xyflow/react`(에디터), Zustand(노드/엣지 상태),
Supabase(인증·DB), Tailwind. 테스트는 Vitest.

## 코딩 컨벤션

- TypeScript strict. `any` 금지(불가피하면 주석으로 사유).
- 컴포넌트는 함수형 + 명시적 props 타입.
- 에러는 삼키지 말고 사용자에게 보이는 메시지로 변환.
- 새 의존성 추가 전 먼저 물어볼 것.

## 블록 "완료" 루브릭 (Definition of Done)

블록은 아래를 모두 만족해야 완료로 친다. `/review`와 `/verify`가 이 기준을 본다.

1. 타입 에러 없이 컴파일된다.
2. 빈 입력·에러 입력을 처리한다(앱이 죽지 않는다).
3. 단위 테스트가 통과한다.
4. 설정 패널에서 값을 바꾸면 실제 실행 결과에 반영된다.
5. `src/nodes/registry.ts`에 등록되어 에디터 서랍에 나타난다.
6. 위 컨벤션을 지킨다.

## 작업 흐름 (이 순서를 지킨다)

구현 → `/verify` → `/review` → (고치기) → 통과 시 `/worklog`.
