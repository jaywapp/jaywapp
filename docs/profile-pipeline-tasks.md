# profile-pipeline — 작업

- orchestrator: Claude

| id | 작업 | owner | model | effort | depends_on | parallel_group | files | verification | status |
|---|---|---|---|---|---|---|---|---|---|
| T1 | 시안 5종 제작·제시 | Claude | opus | high | - | A | `docs/ux-concepts/profile-pipeline/` | 사용자 선택(시안 2) | done |
| T2 | 배너·버튼 SVG와 생성 스크립트 | Claude | opus | medium | T1 | B | `docs/assets/profile/pipeline-v1-*`, `link-*-v2-*`, `src/generate-pipeline.js` | XML 파싱 12개 통과 | done |
| T3 | README 재구성 | Claude | opus | medium | T2 | C | `README.md` | 상대 경로 존재, 네 조합 렌더 확인 | done |
| T4 | github.com 실제 화면 확인 | 사용자 | - | - | T3 | - | - | 라이트·다크, 데스크톱·모바일 | pending |

- T2→T3는 같은 자산에 의존해 순차로 처리했다. 변경량이 작아 서브에이전트 위임은 하지 않았다.

## 검증 결과 (2026-12-10)

- SVG 12개 XML 파싱 통과. README가 참조하는 상대 경로 12개 모두 존재.
- Chromium 렌더: 900px 라이트/다크 → `pipeline-v1-light/dark`, 375px 라이트/다크 → `pipeline-v1-mobile-light/dark` 선택. 버튼도 테마별로 선택. 가로 넘침 0.
- 미검증: github.com 실제 렌더, GitHub 모바일 앱의 테마 처리.
- 남은 일(선택): 계정 Website 설정이 아직 `https://jaywapp.github.io/ko/`다. `https://jaywapp.com/ko/`로 바꾸려면 GitHub 프로필 설정에서 직접 수정한다.

## 2026-12-21 · 테마 표시 수정

| id | 작업 | orchestrator | owner | model | effort | depends_on | parallel_group | files | verification | status |
|---|---|---|---|---|---|---|---|---|---|---|
| T5 | GitHub 테마 처리 방식 검토 | Codex | Codex | GPT-6 | medium | - | A | README.md | 공개 재현 사례 대조 | done |
| T6 | 자산 및 경로 대조 | Codex | Codex | GPT-6 | medium | - | A | docs/assets/profile/ | 원본 12개 확인 | done |
| T7 | 이미지 선택과 링크 검증 | Codex | Codex | GPT-6 | medium | T5, T6 | B | README.md | 테마별 표시 개수·너비 경계·링크 | done |

독립적인 사례 조사와 자산 확인을 병행하고 README 수정은 한 번에 진행한다. 기존 디자인을 유지하는 소규모 호환성 수정이다.

- 원본 SVG 12개 XML과 링크 4개를 확인했다. 색상별 숨김 규칙과 화면 폭(320, 375, 600, 601, 900, 1392px)을 조합한 정적 검사 24건에서 배너 1개와 버튼 4개가 선택됐다. 이 검사는 GitHub 웹이나 네이티브 앱의 실제 렌더링을 대체하지 않는다.
