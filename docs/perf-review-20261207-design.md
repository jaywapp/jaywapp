# 성능 점검 설계 (2026-12-07)

## 확인된 요구사항
동작을 바꾸지 않고 불필요한 반복 탐색·순차 대기·반복 할당을 줄인다.

## 변경 내용

- `Jaywapp.Infrastructure/Jaywapp.Common/Extensions/TaskExtensions.cs` `WithTimeout`(두 오버로드): 작업이 먼저 끝나면 타임아웃용 `Task.Delay`를 취소한다. 전에는 타이머가 제한 시간이 끝날 때까지 남아 이미 끝난 작업과 결과를 붙잡고 있었다. 시그니처, 반환값, `TimeoutException` 조건과 메시지는 같다.

## 인터페이스
공개 인터페이스, 데이터 형식, 설정은 바뀌지 않는다.

## 대안과 트레이드오프
더 큰 효과가 있는 구조 변경(아래 "제외" 항목)은 동작이나 데이터 흐름이 달라질 수 있어 이번에는 하지 않았다.

- `EnumHelper`, `EnumExtensions`의 enum 설명 조회는 호출마다 리플렉션을 쓴다. 캐시를 두면 줄지만 정적 상태가 추가된다.
- `FileHelper.GetFiles`는 항목마다 `File.Exists`를 부른다. 열거 API로 바꾸면 반환 순서가 달라진다.

## 보안·호환성
권한, 인증, 데이터 범위에 영향이 없다.

## 검증 전략

- `dotnet test Jaywapp.Infrastructure/UnitTest/Jaywapp.Common.Tests/Jaywapp.Common.Tests.csproj`: 118개 통과.
