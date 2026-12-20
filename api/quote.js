// 랜덤 명언 API (Vercel Function)
// 주소: /api/quote                → 아무 명언 하나
//       /api/quote?category=용기  → 그 분류에서 하나
//       /api/quote?id=3           → 3번 명언
//       /api/quote?list=1         → 분류 목록과 개수

const QUOTES = [
  { quote: "천 리 길도 한 걸음부터.", author: "노자", category: "시작" },
  { quote: "시작이 반이다.", author: "아리스토텔레스", category: "시작" },
  { quote: "오늘 할 수 있는 일을 내일로 미루지 마라.", author: "벤저민 프랭클린", category: "시작" },
  { quote: "가장 좋은 때는 20년 전이었다. 두 번째로 좋은 때는 바로 지금이다.", author: "중국 속담", category: "시작" },
  { quote: "용기란 두려움이 없는 것이 아니라, 두려움을 이겨내는 것이다.", author: "넬슨 만델라", category: "용기" },
  { quote: "실패는 성공의 어머니이다.", author: "토머스 에디슨", category: "용기" },
  { quote: "넘어지는 것은 부끄러운 일이 아니다. 일어나지 않는 것이 부끄러운 일이다.", author: "공자", category: "용기" },
  { quote: "우리가 두려워해야 할 유일한 것은 두려움 그 자체다.", author: "프랭클린 루스벨트", category: "용기" },
  { quote: "배우고 때때로 익히면 또한 기쁘지 아니한가.", author: "공자", category: "공부" },
  { quote: "아는 것이 힘이다.", author: "프랜시스 베이컨", category: "공부" },
  { quote: "내일 죽을 것처럼 살고, 영원히 살 것처럼 배워라.", author: "마하트마 간디", category: "공부" },
  { quote: "배움에는 왕도가 없다.", author: "유클리드", category: "공부" },
  { quote: "너 자신을 알라.", author: "소크라테스", category: "삶" },
  { quote: "인생은 자전거를 타는 것과 같다. 균형을 잡으려면 계속 움직여야 한다.", author: "알베르트 아인슈타인", category: "삶" },
  { quote: "행복은 이미 만들어진 것이 아니라, 나의 행동에서 나온다.", author: "달라이 라마", category: "삶" },
  { quote: "삶이 있는 한 희망은 있다.", author: "키케로", category: "삶" },
  { quote: "노력 없이 얻을 수 있는 것은 없다.", author: "호라티우스", category: "노력" },
  { quote: "천재는 1%의 영감과 99%의 노력으로 이루어진다.", author: "토머스 에디슨", category: "노력" },
  { quote: "물방울이 바위를 뚫는 것은 힘이 아니라 꾸준함 때문이다.", author: "오비디우스", category: "노력" },
  { quote: "위대한 일은 갑자기 이루어지지 않는다.", author: "에픽테토스", category: "노력" },
  { quote: "친구란 두 몸에 깃든 하나의 영혼이다.", author: "아리스토텔레스", category: "관계" },
  { quote: "남에게 대접받고자 하는 대로 남을 대접하라.", author: "마태복음", category: "관계" },
  { quote: "웃음은 두 사람 사이의 가장 가까운 거리이다.", author: "빅터 보르게", category: "관계" },
  { quote: "백지장도 맞들면 낫다.", author: "한국 속담", category: "관계" },
  // ---- 추가한 명언 (25번부터) ----
  { quote: "작은 기회로부터 종종 위대한 업적이 시작된다.", author: "데모스테네스", category: "시작" },
  { quote: "늦었다고 생각할 때가 가장 빠른 때이다.", author: "한국 속담", category: "시작" },
  { quote: "첫술에 배부르랴.", author: "한국 속담", category: "시작" },
  { quote: "오늘은 남은 인생의 첫날이다.", author: "찰스 디드리히", category: "시작" },
  { quote: "운명은 용기 있는 자의 편이다.", author: "테렌티우스", category: "용기" },
  { quote: "할 수 있다고 믿든 할 수 없다고 믿든, 믿는 대로 된다.", author: "헨리 포드", category: "용기" },
  { quote: "일곱 번 넘어져도 여덟 번 일어난다.", author: "속담", category: "용기" },
  { quote: "고난의 때에 흔들리지 않는 것, 이것이 뛰어난 사람의 증거다.", author: "베토벤", category: "용기" },
  { quote: "하루라도 책을 읽지 않으면 입안에 가시가 돋는다.", author: "안중근", category: "공부" },
  { quote: "배우기만 하고 생각하지 않으면 얻는 것이 없고, 생각만 하고 배우지 않으면 위태롭다.", author: "공자", category: "공부" },
  { quote: "나는 내가 아무것도 모른다는 것을 안다.", author: "소크라테스", category: "공부" },
  { quote: "교육은 세상을 바꿀 수 있는 가장 강력한 무기다.", author: "넬슨 만델라", category: "공부" },
  { quote: "인생은 짧고 예술은 길다.", author: "히포크라테스", category: "삶" },
  { quote: "오늘을 붙잡아라. 내일은 최소한만 믿어라.", author: "호라티우스", category: "삶" },
  { quote: "생각하는 대로 살지 않으면, 사는 대로 생각하게 된다.", author: "폴 부르제", category: "삶" },
  { quote: "웃지 않은 하루는 낭비한 하루다.", author: "찰리 채플린", category: "삶" },
  { quote: "티끌 모아 태산.", author: "한국 속담", category: "노력" },
  { quote: "연습이 완벽을 만든다.", author: "서양 속담", category: "노력" },
  { quote: "성공은 매일 반복한 작은 노력들의 합이다.", author: "로버트 콜리어", category: "노력" },
  { quote: "참을성 있는 사람은 원하는 것을 얻을 수 있다.", author: "벤저민 프랭클린", category: "노력" },
  { quote: "말 한마디로 천 냥 빚을 갚는다.", author: "한국 속담", category: "관계" },
  { quote: "가는 말이 고와야 오는 말이 곱다.", author: "한국 속담", category: "관계" },
  { quote: "친구를 얻는 유일한 방법은 스스로 친구가 되는 것이다.", author: "랄프 왈도 에머슨", category: "관계" },
  { quote: "혼자 가면 빨리 가고, 함께 가면 멀리 간다.", author: "아프리카 속담", category: "관계" },
].map((q, i) => ({ id: i + 1, ...q }));

const CATEGORIES = [...new Set(QUOTES.map((q) => q.category))];

// 다른 사이트에서도 이 API를 불러 쓸 수 있게 허용 (3번 과제: 서로의 API 써보기)
const HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "no-store", // 매번 새로운 명언이 나오도록 캐시하지 않음
};

function reply(body, status = 200) {
  return Response.json(body, { status, headers: HEADERS });
}

export function GET(request) {
  const params = new URL(request.url).searchParams;

  if (params.has("list")) {
    return reply({
      total: QUOTES.length,
      categories: CATEGORIES.map((name) => ({
        name,
        count: QUOTES.filter((q) => q.category === name).length,
      })),
    });
  }

  if (params.has("id")) {
    const found = QUOTES.find((q) => q.id === Number(params.get("id")));
    if (!found) {
      return reply({ error: `id는 1부터 ${QUOTES.length}까지 입력해 주세요.` }, 404);
    }
    return reply(found);
  }

  let pool = QUOTES;
  const category = params.get("category");
  if (category) {
    pool = QUOTES.filter((q) => q.category === category);
    if (pool.length === 0) {
      return reply({ error: "없는 분류예요.", categories: CATEGORIES }, 404);
    }
  }

  return reply(pool[Math.floor(Math.random() * pool.length)]);
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: HEADERS });
}
