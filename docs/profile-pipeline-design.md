# profile-pipeline — 설계

## 시각 언어

- CI 실행 화면 모양의 카드. 색은 GitHub 자체 팔레트(글자·테두리·subtle 배경, 성공 초록, 진행 중 호박색)만 쓴다. 테마별로 따로 그려 페이지 배경과 이어지게 한다.
- 단계: Tools(통과) → Systems(통과) → AI(진행 중). 꼬리말은 경력 시작 시점 `started 2017.03`.
- 글꼴은 JetBrains Mono(OFL). 글자를 path로 변환해 넣었으므로 외부 폰트 로드가 없다.

## 자산

- 배너: `pipeline-v1-{light,dark}.svg`(846×300), `pipeline-v1-mobile-{light,dark}.svg`(360×328).
- 버튼: `link-{portfolio,writing,linkedin,email}-v2-{light,dark}.svg`, 표시 크기 144×44.
- 생성: `docs/assets/profile/src/generate-pipeline.js`. 문구·색을 바꿀 때 이 스크립트를 고쳐 다시 만든다.
- 이전 자산(`editorial-v1*`, `link-*-v1`)은 이력 보존을 위해 남긴다.

## 최초 README 구조 (2026-12-10)

1. 배너: `picture`에 source 4개(다크+600px 이하, 라이트+600px 이하, 다크, 라이트)와 라이트 `img` 대체.
2. 한국어 소개 두 줄
3. 링크 버튼 4개(테마별 `picture`)
4. `Stage / What ships` 표(기존 Focus 표 내용 그대로)
5. `Experience · Stack` details(기술 배경, 경력)
6. `projects`, `sites` 링크 줄

## 최초 검토한 대안

- 테마 전환에 `#gh-dark-mode-only` URL 조각을 쓰는 방법: GitHub가 폐기 예정으로 안내해 쓰지 않았다.
- SVG 내부 `prefers-color-scheme`: GitHub 테마 설정이 아닌 OS 설정을 따라가 어긋날 수 있어 쓰지 않았다.

## 검증 전략

- SVG XML 파싱, README 상대 경로 존재 확인.
- Chromium에서 README를 렌더링해 900px·375px × 라이트·다크 네 조합의 선택 이미지와 가로 넘침을 확인한다.
- 게시 후 실제 github.com 화면과 GitHub 모바일 앱 확인은 사용자 몫으로 남긴다(작업 환경에서 github.com 접속 불가).

## 2026-12-21 · GitHub 테마에 맞춘 이미지 선택

- GitHub가 현재 테마에 맞게 이미지를 숨기도록 `img`의 `src` 끝에 `#gh-light-mode-only` 또는 `#gh-dark-mode-only`를 붙인다. 이미지 파일은 바꾸지 않는다.
- 배너의 두 `picture`는 각각 너비가 600px 이하일 때만 모바일 파일을 선택한다. 테마와 화면 너비를 독립적으로 처리한다.
- 각 버튼은 링크 하나에 밝은 이미지와 어두운 이미지를 나란히 둔다. 링크 주소와 표시 크기를 유지한다.
- 이 방식은 GitHub 전용이다. 두 이미지가 모두 다운로드될 수 있고, GitHub 스타일이 적용되지 않는 뷰어나 향후 지원 종료 시 두 버전이 함께 보일 수 있다. [관련 논의](https://github.com/orgs/community/discussions/210983)
