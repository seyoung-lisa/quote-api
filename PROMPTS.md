# 「오늘의 한 줄」 랜덤 명언 API 제작 기록 (6주차 2번 과제 · 🔥도전 레벨)

> Claude Code(데스크톱 앱)로 만들었습니다.

---

## 프롬프트 1: 과제 전달
6주차 과제 공지 전체를 그대로 붙여넣었습니다.

## 프롬프트 2: 주제 정하기
"2번 과제 예시 중에 랜덤 명언으로 해줘"

## 프롬프트 3: 나머지 과제
"1번 과제, 3번 과제도 해줘"

## 프롬프트 4: 기능 추가
"명언 개수 추가하고, 좋아요 기능 추가해줘"
→ 명언을 24개에서 **48개**(분류마다 8개)로 늘리고, **좋아요(♥) 기능**을 추가했습니다.

---

## 만든 것

### 1) 나만의 API: `/api/quote`
Vercel Functions 방식으로 `api/quote.js` 파일 하나에 만들었습니다. 명언 48개(6개 분류 × 8개)가 들어 있어요.

| 주소 | 하는 일 |
|---|---|
| `/api/quote` | 아무 명언 하나를 랜덤으로 |
| `/api/quote?category=용기` | 그 분류(시작·용기·공부·삶·노력·관계)에서 랜덤으로 |
| `/api/quote?id=3` | 3번 명언 |
| `/api/quote?list=1` | 분류 목록과 분류별 개수 |

응답 예시 (JSON):
```json
{
  "id": 11,
  "quote": "내일 죽을 것처럼 살고, 영원히 살 것처럼 배워라.",
  "author": "마하트마 간디",
  "category": "공부"
}
```

- 없는 번호나 분류를 넣으면 404와 함께 안내 메시지를 돌려줌
- `Access-Control-Allow-Origin: *` 를 넣어서 **다른 사람 사이트에서도 이 API를 불러 쓸 수 있음** (3번 과제용)
- `Cache-Control: no-store` 로 매번 새 명언이 나오게 함

### 2) API를 쓰는 사이트: `index.html`
- 화면을 열면 `/api/quote`를 불러와 명언 카드에 표시
- 위쪽 분류 버튼은 `/api/quote?list=1`로 받아 와서 자동으로 만듦
- [다른 명언 보기] 버튼: 같은 명언이 연달아 나오지 않게 다시 뽑기
- [복사] 버튼: "명언" — 저자 형태로 클립보드에 복사
- **좋아요**: 카드 오른쪽 위 ♡를 누르거나 카드를 두 번 누르면 ♥로 바뀌고 아래 "좋아요 모음"에 쌓임. ✕로 취소 가능
  - 브라우저의 localStorage에 저장돼서 새로고침해도 남아 있음 (내 브라우저에만 저장되는 "나만의 좋아요")
- 아래 "JSON 보기"를 펼치면 API가 실제로 돌려준 JSON과 API 주소가 보임

### 파일 구조
```
week6-quote-api/
├─ api/quote.js     ← API (Vercel이 자동으로 /api/quote 주소로 만들어 줌)
├─ index.html       ← API를 쓰는 사이트
├─ package.json
└─ dev-server.js    ← 내 컴퓨터에서 테스트할 때만 쓰는 서버 (배포와 무관)
```

## 테스트로 확인한 것 (로컬)
- 화면 접속 시 명언 카드, 분류 버튼(전체 48 / 분류별 8) 정상 표시
- ♡ 클릭, 카드 두 번 누르기로 좋아요 → 좋아요 모음에 추가, 새로고침 후에도 유지, ✕로 삭제 확인
- "용기" 버튼을 누르면 용기 분류 명언만 나옴
- `?id=3` → 200, `?id=99` → 404 안내, `?category=없음` → 404 + 분류 목록
- 모든 응답에 CORS 헤더(`*`)가 붙음

---

## 배포 방법 (Vercel)

### 방법 A: GitHub에 올리고 Vercel에서 가져오기 (2주차 방식)
1. GitHub에 새 저장소(예: `quote-api`)를 만들고 `week6-quote-api` 폴더 안의 파일을 올리기
2. [vercel.com](https://vercel.com) → **Add New → Project** → 방금 만든 저장소 **Import**
3. 설정은 건드리지 않고 **Deploy**
4. 1분쯤 뒤 `https://프로젝트이름.vercel.app` 주소가 생김

### 방법 B: 터미널에서 바로 배포
```powershell
cd C:\Users\lisa5\claude\week6-quote-api
npx vercel
```
처음이면 로그인 → 질문에 엔터 몇 번 → 미리보기 주소가 나옴. 정식 주소는 `npx vercel --prod`.

## 프롬프트 5: 배포
"두 방식 중 과제에 더 부합한 식으로 vercel 배포해줘"
→ 방법 A(GitHub → Vercel Import)로 배포. GitHub 로그인, Vercel 로그인, Vercel GitHub 앱 설치는 직접 했습니다.

## 제출물

- GitHub 저장소: https://github.com/seyoung-lisa/quote-api

1. **내가 만든 API 주소**: https://quote-api-ecru.vercel.app/api/quote
   + 브라우저에서 열었을 때 JSON이 보이는 캡처
2. **API를 쓰는 사이트**: https://quote-api-ecru.vercel.app
   + 캡처

💡 단톡방(3번 과제)에는 `https://quote-api-ecru.vercel.app/api/quote` 주소를 공유하면 됩니다.
다른 분들은 이렇게 불러 쓸 수 있어요:
```js
const res = await fetch("https://quote-api-ecru.vercel.app/api/quote");
const data = await res.json();
console.log(data.quote, data.author);
```
