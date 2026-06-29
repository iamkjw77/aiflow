---
description: 새 블록 타입 하나를 끝까지 스캐폴딩한다
argument-hint: <블록이름> <한 줄 설명>
---

너는 이 프로젝트에 새 블록 타입을 추가한다. CLAUDE.md의 데이터 모델·실행 모델·컨벤션·완료 루브릭을 반드시 먼저 읽고 그대로 따른다.

추가할 블록: $ARGUMENTS

다음을 한 번에 만든다:

1. `src/nodes/<type>/Node.tsx` — @xyflow/react 노드 컴포넌트. 입력/출력 핸들 포함.
2. `src/nodes/<type>/Panel.tsx` — 우측 설정 패널 UI. config를 읽고 쓴다.
3. `src/engine/handlers/<type>.ts` — 실행 핸들러. 입력을 받아 출력을 반환하는 순수 함수에 가깝게. 빈 입력·에러 입력 처리.
4. `src/nodes/registry.ts`에 블록 등록(서랍에 나타나도록).
5. `src/engine/handlers/<type>.test.ts` — 정상 입력 1개 + 엣지케이스 1개 단위 테스트.

규칙:
- CLAUDE.md의 타입(`Node`, `BlockType` 등)을 그대로 쓴다. 모델을 임의로 바꾸지 않는다.
- 새 의존성이 필요하면 설치하기 전에 먼저 물어본다.
- 끝나면 완료 루브릭 6개 항목을 스스로 체크리스트로 확인하고, 그 다음 `/verify`를 실행하라고 안내한다.
