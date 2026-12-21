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
| T7 | 자동 테마 SVG와 README 적용 | Codex | Codex | GPT-6 | medium | T5, T6 | B | README.md, docs/assets/profile/ | 원본과 색상·경로 비교, 링크와 분기 확인 | done |

독립적인 사례 조사와 자산 확인을 병행하고 README와 생성기는 동일한 파일명을 사용하도록 함께 수정했다. 기존 디자인을 유지하는 소규모 호환성 수정이다.

- GitHub 웹에서 기존 불일치와 URL 조각을 사용한 시안의 중복 표시를 확인했다. 최종본은 SVG 내부에서 테마를 처리한다.
- 자동 SVG 6개의 XML을 파싱하고 각 테마의 색상 변수를 해석한 결과를 기존 SVG 12개와 대조했다. 생성 스크립트의 문법과 README 링크도 확인했다.
