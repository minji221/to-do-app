# DESIGN — 캘린더 TO DO LIST

shadcn/ui의 기본(Zinc) 룩을 순수 CSS로 재현한다. 라이브러리는 설치하지 않는다.
원칙: 흰 바탕, 얇은 회색 테두리, 검은 기본 버튼, 8px 둥근 모서리, 장식 없음.

## 1. 디자인 토큰 (`src/index.css`의 `:root`에 정의)

```css
:root {
  --background: #ffffff;
  --foreground: #09090b;      /* zinc-950 */
  --card: #ffffff;
  --muted: #f4f4f5;           /* zinc-100 */
  --muted-foreground: #71717a;/* zinc-500 */
  --border: #e4e4e7;          /* zinc-200 */
  --input: #e4e4e7;
  --primary: #18181b;         /* zinc-900 */
  --primary-foreground: #fafafa;
  --destructive: #ef4444;     /* red-500 */
  --ring: #a1a1aa;            /* zinc-400 */
  --radius: 8px;
}
```

## 2. 타이포그래피
- 글꼴: `Pretendard, "Noto Sans KR", system-ui, sans-serif` (설치 없이 시스템 폰트 사용 가능)
- 크기: 제목 16px/600, 본문 14px/400, 보조 설명 13px/400 (`--muted-foreground`)
- 줄 간격 1.5. 자간 기본.

## 3. 레이아웃
- 페이지 배경 `--background`. 콘텐츠는 가로 최대 760px, 가운데 정렬, 위쪽 여백 48px.
- 카드 하나에 전부 담는다: 테두리 `1px solid var(--border)`, 모서리 `--radius`, 패딩 24px, 그림자 `0 1px 2px rgba(0,0,0,.05)`.
- 카드 안은 좌우 2단: **왼쪽 달력(폭 292px 고정) | 오른쪽 할 일 영역(남는 폭 전부)**.
  두 단 사이는 간격 24px + 세로 구분선 `1px solid var(--border)` + 간격 24px.
- 오른쪽 할 일 영역(위→아래): 날짜 제목 행 → 입력 행 → 목록 → (빈 상태). 최소 높이 300px.

## 4. 컴포넌트

### 4.1 달력 (Calendar)
- 머리 행: 왼쪽에 "2026년 11월" (16px/600). 오른쪽에 [오늘] [‹] [›] 버튼.
  - ‹ › 버튼: 32×32, 테두리 `1px solid var(--border)`, 모서리 `--radius`, 배경 흰색, hover 시 배경 `--muted`.
  - 오늘 버튼: 높이 32px, 패딩 0 10px, 13px, 나머지는 ‹ ›와 동일.
- 요일 행: 일 월 화 수 목 금 토. 13px, `--muted-foreground`, 가운데 정렬, 높이 32px.
- 날짜 격자: 7열, 칸 하나 40×40px, 칸 사이 간격 2px. 그 달에 없는 칸은 빈 칸.
- 날짜 칸(버튼): 숫자 14px 가운데, 모서리 `--radius`, 배경 없음.
  - hover: 배경 `--muted`
  - 오늘: 배경 `--muted`, 굵기 600
  - 선택됨: 배경 `--primary`, 글자 `--primary-foreground` (오늘보다 우선)
- 점: 할 일이 있는 날짜의 숫자 아래, 칸 바닥에서 5px 위에 지름 4px 원.
  - 남은 할 일이 있음: `--foreground` (선택된 칸에서는 `--primary-foreground`)
  - 모두 완료: `--ring`

### 4.2 날짜 제목 행
- 왼쪽에 선택한 날짜 "11월 26일 (목)" (16px/600), 오른쪽에 "남은 할 일 N개" (13px, muted).
- 높이 32px(달력 머리 행과 맞춤). 아래 12px 여백.

### 4.3 입력 행 (TodoInput)
- 텍스트 입력 + 버튼을 한 줄에 배치, 간격 8px.
- 입력: 높이 40px, 패딩 0 12px, 테두리 `1px solid var(--input)`, 모서리 `--radius`, 배경 흰색.
  - placeholder: "할 일을 입력하세요" (muted)
  - focus: 테두리는 그대로, 바깥에 `box-shadow: 0 0 0 2px var(--background), 0 0 0 4px var(--ring)`
- 버튼 "추가": 높이 40px, 패딩 0 16px, 배경 `--primary`, 글자 `--primary-foreground`, 14px/500, 모서리 `--radius`.
  - hover: 배경 투명도 90%. disabled(입력 비었을 때): 투명도 50%, 커서 not-allowed.

### 4.4 항목 (TodoItem)
- 한 줄 높이 44px, 좌우 패딩 8px, 항목 사이 구분선 `--border`.
- 구성: [체크박스 16px] 12px [텍스트, 남는 공간 전부] 12px [삭제 버튼 32px]
- 체크박스: 16×16, 테두리 `1px solid var(--primary)`, 모서리 4px. 체크 시 배경 `--primary`, 흰색 체크 표시.
- 텍스트: 14px. 길면 한 줄에서 말줄임(...). 완료 시 `text-decoration: line-through`, 색 `--muted-foreground`.
- 삭제 버튼: 32×32 고스트 버튼(배경 없음), 휴지통 아이콘 16px(인라인 SVG), 색 muted.
  - hover: 배경 `--muted`, 아이콘 색 `--destructive`.
- 항목 hover: 배경 `--muted` 살짝.

### 4.5 빈 상태 (EmptyState)
- 목록 자리에 가운데 정렬, 상하 여백 40px. 아이콘 없이 텍스트만.
- "이 날은 할 일이 없어요." (14px, foreground) / "첫 번째 할 일을 추가해 보세요." (13px, muted)

### 4.6 토스트 (Toast)
- 화면 아래 가운데, 바닥에서 24px. 배경 `--primary`, 글자 `--primary-foreground`, 패딩 12px 16px, 모서리 `--radius`, 그림자 `0 4px 12px rgba(0,0,0,.15)`.
- 내용: "삭제됨" + 오른쪽에 "되돌리기" 텍스트 버튼(밑줄). 3초 후 자동으로 사라진다.

## 5. 동작과 상태
- 날짜를 누르면 오른쪽 영역이 즉시 그 날짜의 내용으로 바뀐다. 애니메이션은 넣지 않는다.
- 달을 넘겨도 선택한 날짜는 유지된다(다른 달이면 달력에 선택 표시가 안 보일 뿐이다).
- 모든 전환은 `transition: background-color .15s, color .15s` 정도만 허용.

## 6. 반응형
- 720px 이하: 2단을 위아래로 쌓는다. 위에 달력(가운데 정렬), 아래에 할 일 영역.
  세로 구분선 대신 두 영역 사이에 가로 구분선 `1px solid var(--border)`, 위아래 간격 16px.
- 720px 이하: 페이지 좌우 여백 16px, 위쪽 여백 24px, 카드 패딩 16px.

## 7. 하지 않는 것
- 그라데이션, 그림자 남용, 이모지 아이콘, 다크 모드(실습 과제), 애니메이션 라이브러리
- 주말·공휴일 색 구분(실습 과제로 남겨 둔다)
