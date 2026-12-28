/* planA · 스터디 플래너 v1.3.0
   앱 껍데기(HTML·아이콘·글꼴)만 캐시하고, 화면(navigation)은 항상 네트워크를 먼저 본다.
   → 새 버전을 올리면 다음에 열 때 바로 반영되고, 오프라인에서는 마지막 화면이 열린다.
   r9 — 보던 탭·날짜·주를 sessionStorage 에만 기억 — 같은 창 새로고침은 그대로, 앱을 닫았다 열면 `오늘` 탭 (index.html 캐시 갱신)
   r10 — 매니페스트 orientation 필드를 아예 제거해 안드로이드 폰 세로 고정 시에도 센서 회전(auto-rotate)이 먹도록 함 (화면 버전 그대로, 캐시만 갱신)
   r11 — 순공시간 쪼개서 더하기(총합 아래 `+ 시간 분 [더하기]` 한 줄) + 주간 날짜 팝업 바로 입력칸 — `+ 공부 추가` 버튼 대신 늘 보이는 입력칸 (index.html 캐시 갱신)
   r12 — 바로 입력칸을 단일 한 줄로 통합(`과목 / 내용 / 50분`, 내용만 쓸 땐 `/내용/`) + 순공시간 `더하기` 버튼 제거·Enter 로 바로 합산 (index.html 캐시 갱신)
   r13 — 바로 입력칸 placeholder 에서 `(내용만: /내용/)` 설명을 빼고 `과목 / 내용 / 분` 만 표시 (index.html 캐시 갱신)
   r1  — v1.1.0 : 왼쪽 `목표` 메뉴(목표 · 데드라인 : 핵심 마감일 · 단계별 학습 체크리스트) + 오늘 화면 오른쪽 데드라인 연동 + 한능검 3급 계획 1회 채우기 (index.html 캐시 갱신)
   r2  — v1.1.0 : 단계별 학습 마감일을 오늘(`이번 단계`) · 주간(날짜별 마감 배지 · `이번 주 단계` 기간 바) · 주간 날짜 팝업에 연동 (index.html 캐시 갱신)
   r3  — v1.1.0 : 화면 문구 `데드라인` → `중간 목표` (오늘 오른쪽 라벨 · 목표 화면 제목) (index.html 캐시 갱신)
   r4  — v1.1.0 : 오늘 화면 오른쪽(모바일 하단) `메모` 블록 제거 — 저장·동기화(`memo`)와 주간 날짜 팝업 메모는 그대로 (index.html 캐시 갱신)
   r5  — v1.1.0 : 순공시간을 수동 입력에서 체크리스트 자동 합산으로 개편 — 완료(체크)한 항목의 시간(`min`)을 더해 큰 숫자 읽기 전용 표시, 오늘·주간·주간 날짜 팝업·보관본 모두 같은 합산값 (index.html 캐시 갱신)
   r6  — v1.1.0 : 순공시간 아래 보조 문구 `완료한 공부 시간 자동 합산` 제거 · 미사용 `.study-note` 스타일 정리 (index.html 캐시 갱신)
   r7  — v1.1.0 : 주간 화면을 4칸(월~목) + 3칸(금·토·일) + `이번 주 요약` 카드 그리드로 개편 — 날짜 칸 안에서 바로 체크·수정·삭제·바로 입력(Enter·포커스 아웃 즉시 저장)·메모 펼침, 날짜별 상세 팝업 제거 (index.html 캐시 갱신)
   r8  — v1.1.0 : 주간 바로 입력칸 앞 `+` 표시 제거 (index.html 캐시 갱신)
   r9  — v1.1.0 : 오늘 목록 각 줄 `×` 바로 왼쪽에 분 입력칸 — 숫자를 적으면 그 자리에서 저장·순공시간 자동 합산 갱신·동기화 (index.html 캐시 갱신)
   r1  — v1.2.0 : 한능검 새 계획(시드 v2 · `seedV2At` 1회 — 옛 시드 교체) + 할 일 인강/자습 구분(`kind`)·시간 분리 집계
                  + 목표 탭 `📊 전체 진척률` · `📝 기출 풀이 · 누적 오답`(`quizLogs`) + 오늘 탭 `밀린 학습 N건 오늘로 옮기기`
                  + HTML 보관본에 인강/자습·기출 풀이 포함 (index.html 캐시 갱신)
   r6  — v1.2.0 : 오늘 못한 공부를 다른 날짜로 복사 — 오늘 탭 `못한 공부 다른 날로 복사` 모달(다중 선택 · 날짜 선택 · 중복 건너뛰기) + 수정 대화상자 `다른 날로 복사` (index.html 캐시 갱신)
   r5  — v1.2.0 : 오늘·주간 체크박스 ↔ 인강/자습 배지 간격 확대(터치 오터치 방지) · 할 일 제목·배지 글씨 한 단계 크게 (index.html 캐시 갱신)
   r4  — v1.2.0 : 12/28 할 일을 인강·자습 3줄로 분리 — `조선 전기(정치) 인강`(23분) · `조선 전기(정치) 복습`(0분) · `고려 기출pdf 10문제`(15분) — 시드 v5(`seedV5At` 1회) (index.html 캐시 갱신)
   r3  — v1.2.0 : 12/27 `고려 기출 10문제` → 12/28 이동 · 12/28 할 일 2건(`조선 전기 정치 인강+복습` 23분 · `고려 기출 10문제` 15분) — 시드 v4(`seedV4At` 1회) (index.html 캐시 갱신)
   r2  — v1.2.0 : 12-26 수정된 한능검 학습계획 반영(시드 v3 · `seedV3At` 1회 — 옛 v1·v2 시드 항목 교체,
                  사용자가 넣은 목표·중간 목표·단계·할 일·기출 오답은 보존) · 12/26~1/6 예열 기간 매일 한 줄 · 단계별 17단계 (index.html 캐시 갱신)
   r1  — v1.3.0 : `현황` 탭 신설 — 주간(월~일)·월간(달력) 공부 현황 모아보기 + 요약 바 + 과목·구분별 누적 + `이 화면 출력 / PDF 저장`(A4 인쇄용 CSS)
                  + 단계별 학습(한능검 진도표) `＋` → 오늘 할 일에 담기 · 밀린 학습 `다른 날로 배치`(옮기기/복사) (index.html 캐시 갱신) */
const CACHE = 'plana-v1.3.0-r1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-180.png?v=1',
  './icons/icon-192.png?v=1',
  './icons/icon-512.png?v=1',
  './icons/icon-maskable-192.png?v=1',
  './icons/icon-maskable-512.png?v=1',
  './fonts/busanM.woff2',
  './fonts/busanB.woff2',
  './paper.webp'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin && !req.url.includes('script.google.com')) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit);
      return hit || net;
    })
  );
});
