# jaywapp 문서 규칙

이 디렉터리는 `D:\\work\\jaywapp\\docs\\`에 있는 프로젝트 관련 문서의 기준 위치입니다.

## 문서 작성 규칙

- 요구사항이 부족하거나 모호하면 구현 전에 질문을 모아 확인하고, 답변·근거·가정을 `*-analysis.md`에 기록합니다.
- 확정 설계는 `*-design.md`, 실행 순서는 `*-tasks.md`에 기록합니다.
- `*-tasks.md`의 모든 작업에는 `owner`, `model`, `effort`, `depends_on`, `parallel_group`, `verification`, `status`를 지정합니다.
- 독립 작업은 같은 오케스트레이터의 Codex 서브에이전트로 병렬 실행하고, 공유 파일·스키마를 변경하는 작업은 순차 실행합니다.
- 웹 페이지나 주요 UX/UI 변경은 `docs/ux-concepts/<slug>/concept-01..03`의 서로 다른 콘셉트 샘플을 먼저 제시하고 사용자 선택을 받은 뒤 구현합니다.
- UX/UI 작업에는 `impeccable`과 `design-taste-frontend` 스킬을 적용합니다.
- Vercel은 웹 프리뷰·호스팅 기본값이며, 동적 데이터·인증·스토리지는 Supabase를 우선 검토합니다. 실제 배포는 명시적 요청이 있을 때만 수행합니다.
- 시크릿·토큰·키·`.env` 값은 문서·로그·커밋에 기록하지 않습니다.

이 저장소의 기존 문서 인덱스와 생성 규칙이 있으면 그 규칙을 우선하며, 기존 파일을 덮어쓰지 않습니다.

## 프로필 개편 (2026-11-06)

- [요구사항과 범위](profile-overhaul-analysis.md)
- [콘텐츠·시각 설계](profile-overhaul-design.md)
- [작업과 검증 상태](profile-overhaul-tasks.md)
- [Bio·고정 저장소·메타데이터 적용안](profile-settings.md)
- [이전 프로필 원문](archive/profile-before-20261106.md)
- 성능 점검(2026-12-07): [분석](perf-review-20261207-analysis.md), [설계](perf-review-20261207-design.md), [작업](perf-review-20261207-tasks.md)

## 프로필 파이프라인 디자인 (2026-12-10)

- [분석](profile-pipeline-analysis.md) · [설계](profile-pipeline-design.md) · [작업](profile-pipeline-tasks.md)
- [시안 5종 기록](ux-concepts/profile-pipeline/README.md)

## AI 엔지니어링 프로필 (2026-12-22)

- [분석](ai-profile-analysis.md) · [설계](ai-profile-design.md) · [작업](ai-profile-tasks.md)

## 프로필 링크 카드 (2026-12-22)

- [분석](link-cards-analysis.md) · [설계](link-cards-design.md) · [작업](link-cards-tasks.md)
