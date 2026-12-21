# 프로필 링크 작업

| 작업 | orchestrator | owner | model | effort | depends_on | parallel_group | files | verification | status |
|---|---|---|---|---|---|---|---|---|---|
| 설명 검토 | Codex | Codex | GPT-6 | low | - | A | 공개 README | 기능과 포크 표시 확인 | done |
| 기존 링크 조사 | Codex | Codex | GPT-6 | low | - | A | README.md | 5개 분류와 URL 18개 대조 | done |
| 카드 생성 및 검증 | Codex | Codex | GPT-6 | medium | A | B | README.md, docs/assets/profile | 두 크기와 두 테마, 재생성, 접근 가능한 이름과 URL 검사 | done |

각 저장소 설명과 프로필 링크는 독립적으로 확인한다. 생성기와 출력은 서로 의존하므로 순차적으로 확인한다.
