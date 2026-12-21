// Run with Node.js (no packages required). Keep the checked-in SVGs and README in sync.
const fs = require('node:fs');
const path = require('node:path');
const dir = path.join(__dirname, '../cards');
const readme = path.resolve(__dirname, '../../../../README.md');
const start = '<!-- profile-cards:start -->';
const end = '<!-- profile-cards:end -->';
const groups = [
  ['AI & Agents', '#167247', '#57d495', [
    ['p4-harness', 'p4-harness', 'Perforce 작업 인계와 검증', 'https://github.com/jaywapp/p4-harness',
      'M6 8v8m3 2c6 0 9-3 9-10 M6 2a3 3 0 1 0 0 6 3 3 0 1 0 0-6 M18 2a3 3 0 1 0 0 6 3 3 0 1 0 0-6 M6 16a3 3 0 1 0 0 6 3 3 0 1 0 0-6'],
    ['gc-mcp', '경충FC MCP', '운영진 승인형 AI 연동', 'https://github.com/jaywapp/gyungchung-mcp',
      'M12 2 3.5 5.5v6c0 5 4.4 8.7 8.5 10.5 4.1-1.8 8.5-5.5 8.5-10.5v-6Z M8 12l2.6 2.6L16 9'],
    ['timetree', 'TimeTree MCP', '일정 조회와 관리', 'https://github.com/jaywapp/TimeTree-MCP',
      'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z M8 3v4m8-4v4M3 10h18M8 14h2m4 0h2m-8 3.5h2', 'fork'],
    ['debate', 'AI Debate', 'Claude·Codex 토론 기록', 'https://github.com/jaywapp/ai-debate',
      'M5 3h9a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2Z M8 8h3m9 0q1 0 1 2v11l-5-4h-5q-2 0-2-1'],
  ]],
  ['Developer Tools', '#0969da', '#79baff', [
    ['jsonl', 'CC JSONL Monitor', 'Claude Code 로그 뷰어', 'https://github.com/jaywapp/cc-jsonl-monitor',
      'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2Z M7 9l3 3-3 3m6 0h4'],
    ['usage', 'AI Usage Dashboard', '모델별 토큰 사용량 비교', 'https://github.com/jaywapp/AiUsageWidget',
      'M3 3v16q0 2 2 2h16M8 16v-4m5 4V5m5 11V9'],
    ['meter', 'Task Token Meter', '작업별 토큰 사용량 측정', 'https://github.com/jaywapp/task-token-meter',
      'M3 18a10 10 0 1 1 18 0ZM12 15l5-6M5 12h1m1-5 1 1m4-3v1m6 6h1M13 15a1 1 0 1 0-2 0 1 1 0 1 0 2 0'],
    ['keyman', 'KeyMan', '로컬 API 키·토큰 보관함', 'https://github.com/jaywapp/key-man',
      'M9.4 11.6a6.5 6.5 0 1 1 4.9 3.3L12 17H9v3H6v2H2v-3Z M17.8 7.3a1.1 1.1 0 1 0-2.2 0 1.1 1.1 0 1 0 2.2 0'],
  ]],
  ['Projects', '#7442bb', '#c3a1ff', [
    ['bridge', 'UnrealEditorBridge', 'UE5와 .NET 실시간 연동', 'https://github.com/jaywapp/UnrealEditorBridge',
      'M12 2 2.8 7v10l9.2 5 9.2-5V7Z M3 7l9 5 9-5m-9 5v10 M7.5 4.5l9.2 5'],
    ['libs', 'jaywapp-libs', 'C# 공용 라이브러리 모음', 'https://github.com/jaywapp/jaywapp-libs',
      'M12 2 2 7l10 5 10-5Z M2 12l10 5 10-5M2 17l10 5 10-5'],
  ]],
  ['Sites', '#a74c17', '#ffab72', [
    ['marvelog', 'Marvelog', '마블 시리즈 감상 기록', 'https://marvelog.kr/',
      'M4 4h16q1 0 1 1v14q0 1-1 1H4q-1 0-1-1V5q0-1 1-1Z M3 9h18M8 4 5 9m9-5-3 5m9-5-3 5 M10 12l5 2.5-5 2.5Z'],
    ['gc', 'Gyungchung FC', '축구팀 일정과 운영', 'https://gyungchung.vercel.app',
      'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM12 7l5 3.6-2 5.5H9l-2-5.5Z M12 7V2m5 8.6 4.5-1.4M15 16l2.8 4M9 16l-2.8 4M7 10.6 2.5 9.2'],
    ['kleague', 'K리그 이적현황', '구단별 영입과 방출', 'https://k-league-transfers.kr/',
      'M3 7h17l-4-4m4 4-4 4m5 6H4l4-4m-4 4 4 4'],
    ['blessbox', '축의함', '축의금과 예식 비용 계산', 'https://blessbox.vercel.app/',
      'M3 5h18v14H3ZM3 6l9 7 9-7M3 19l6-8m12 8-6-8'],
    ['map', '동네화폐 지도', '성남사랑상품권 가맹점', 'https://gift-certificate-map.vercel.app/',
      'M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM12 7a3 3 0 1 0 0 6 3 3 0 1 0 0-6Z'],
    ['archive', 'Project archive', '전체 프로젝트 모음', 'https://github.com/jaywapp/projects',
      'M3 4h18v5H3ZM5 9v11h14V9m-9 4h4'],
  ]],
  ['Writing', '#087482', '#5ed6dd', [
    ['blog', '블로그', '개발 경험과 기록', 'https://jaywapp.tistory.com/',
      'M15 5l4 4m-16 12 5-1L21 7q1-1 0-2l-2-2q-1-1-2 0L4 16ZM4 16l4 4M14 21h7'],
    ['wiki', '기술 위키', 'AI 활용과 기술 노트', 'https://jaywapp-wiki.vercel.app/',
      'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M5 9q2-.5 4 .4M15 9.4q2-.9 4-.4'],
  ]],
];

const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const alt = ([, name, summary, , , tag]) => escape(name + (tag ? ' (' + tag + ')' : '') + ' — ' + summary);

function render(card, light, dark, compact) {
  const [, title, summary, , icon, tag] = card;
  const [w, h] = compact ? [176, 101] : [412, 88];
  const [x, y, size] = compact ? [13, 11, 28] : [18, 21, 44];
  const textX = compact ? 13 : 77;
  const nameSize = compact ? (title.length >= 16 ? 14 : 15.5) : 17.5;
  const heading = compact ? 61 : 37;
  const desc = compact ? 82 : 61;
  const badgeX = compact ? 48 : 216;
  const badgeY = compact ? 16 : 22;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt(card)}">
  <title>${alt(card)}</title>
  <style>
    text { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans CJK KR", sans-serif }
    @media (prefers-color-scheme: dark) {
      .panel { fill: #151b23; stroke: #343d48 }
      .heading { fill: #f0f6fc }
      .muted { fill: #a3afbd }
      .accent { fill: ${dark} }
      .line { stroke: ${dark} }
      .arrow { stroke: #919eac }
    }
  </style>
  <rect class="panel" x=".6" y=".6" width="${w-1.2}" height="${h-3.2}" rx="${compact ? 11 : 13}" fill="#f8fafc" stroke="#d6dee6" stroke-width="1.2"/>
  <rect class="accent" x="${x}" y="${y}" width="${size}" height="${size}" rx="${compact ? 8 : 12}" fill="${light}" fill-opacity=".12"/>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path class="line" d="${icon}" transform="${compact ? 'translate(18 16) scale(.75)' : 'translate(28 31)'}" stroke="${light}" stroke-width="${compact ? 2 : 1.8}"/>
    <path class="arrow" d="M0 10 10 0M1 0h9v9" transform="translate(${w-(compact ? 26 : 32)} ${compact ? 20 : 23})" stroke="#637382" stroke-width="1.7"/>
  </g>
  <text class="heading" x="${textX}" y="${heading}" fill="#18212b" font-weight="700" font-size="${nameSize}" letter-spacing="-.3">${escape(title)}</text>
  <text class="muted" x="${textX}" y="${desc}" fill="#526170" font-size="${compact ? 12.6 : 14.5}">${escape(summary)}</text>
${tag ? `  <g transform="translate(${badgeX} ${badgeY})"><rect class="accent" width="37" height="18" rx="6" fill="${light}" fill-opacity=".12"/><text class="accent" x="18.5" y="12.7" text-anchor="middle" font-size="11" font-weight="600" fill="${light}">${escape(tag)}</text></g>` : ''}
</svg>\n`;
}

const original = fs.readFileSync(readme, 'utf8');
if (original.split(start).length !== 2 || original.split(end).length !== 2 || original.indexOf(end) < original.indexOf(start)) {
  throw new Error('Expected one pair of profile card markers');
}

fs.mkdirSync(dir, { recursive: true });
const ids = new Set();
const body = groups.map(([title, light, dark, cards]) => {
  const links = cards.map(card => {
    const [id, , , href] = card;
    if (ids.has(id) || !/^[a-z0-9-]+$/.test(id) || !href.startsWith('https://')) throw new Error(id);
    ids.add(id);
    for (const compact of [false, true]) {
      fs.writeFileSync(path.join(dir, id + (compact ? '-compact' : '') + '.svg'), render(card, light, dark, compact));
    }
    const src = 'docs/assets/profile/cards/' + id;
    return `<a href="${escape(href)}"><picture><source media="(max-width: 960px)" srcset="${src}-compact.svg" /><img width="49%" src="${src}.svg" alt="${alt(card)}" /></picture></a>`;
  });
  const rows = [];
  for (let i = 0; i < links.length; i += 2) rows.push(links.slice(i, i+2).join(' '));
  return '#### ' + title + '\n\n<p>\n  ' + rows.join('<br>\n  ') + '\n</p>';
}).join('\n\n');
fs.writeFileSync(readme, original.slice(0, original.indexOf(start)) + start + '\n\n' + body + '\n\n' + original.slice(original.indexOf(end)));
