// OTT 콘텐츠 모의 데이터셋 (16개 작품)
const CONTENTS_DATA = [
  {
    id: 1,
    title: "기생충 (Parasite)",
    genre: "action_thriller",
    moods: ["tense", "mystery", "moving"],
    rating: 4.9,
    matchRate: 99,
    director: "봉준호",
    writer: "봉준호, 한진원",
    summary: "전원백수로 살아가던 기택 네 장남 기우가 고액 과외 면접을 위해 박사장 네 집에 발을 들이면서 시작되는 두 가족의 걷잡을 수 없는 만남을 그린 영화.",
    famousLine: "“제시카 외동딸 일리노이 시카고, 과 선배는 김진모 그는 네 사촌~”",
    famousScene: "기택의 가족이 폭우 속에서 박사장의 집을 탈출해 계단을 내려오는 처절한 롱테이크 장면.",
    posterGradient: "linear-gradient(135deg, #2c3e50, #000000)",
    reviews: [
      { user: "시네필99", rating: 5, content: "현대 사회의 계급 갈등을 이토록 유머러스하고 긴장감 넘치게 풀어내다니, 역시 봉테일!" },
      { user: "영화광", rating: 4, content: "볼 때마다 새로운 상징이 보여서 최소 3번은 봐야 하는 영화." }
    ]
  },
  {
    id: 2,
    title: "오징어 게임 (Squid Game)",
    genre: "action_thriller",
    moods: ["tense", "moving"],
    rating: 4.8,
    matchRate: 96,
    director: "황동혁",
    writer: "황동혁",
    summary: "456억 원의 상금이 걸린 의문의 서바이벌에 참가한 사람들이 최후의 승자가 되기 위해 목숨을 걸고 극한의 게임에 도전하는 이야기.",
    famousLine: "“우린 깐부잖아. 깐부끼리는 네 거 내 거가 없는 거야.”",
    famousScene: "첫 번째 게임인 '무궁화 꽃이 피었습니다'에서 거대 인형 영희의 기괴한 눈빛과 긴장감 넘치는 사격 장면.",
    posterGradient: "linear-gradient(135deg, #ff007f, #111111)",
    reviews: [
      { user: "넷플덕후", rating: 5, content: "동심의 게임이 잔혹한 생존 경쟁이 되는 연출이 소름 돋았습니다." },
      { user: "K-드라마마니아", rating: 4, content: "깐부 할아버지 반전 부분에서 펑펑 울었어요." }
    ]
  },
  {
    id: 3,
    title: "미스터 션샤인 (Mr. Sunshine)",
    genre: "romance",
    moods: ["moving", "touching", "fluttering"],
    rating: 4.9,
    matchRate: 98,
    director: "이응복",
    writer: "김은숙",
    summary: "신미양요(1871년) 때 군함에 승선해 미국에 떨어진 한 소년이 미국 군인 신분으로 자신을 버린 조국인 조선으로 돌아와 주둔하며 벌어지는 일을 그린 드라마.",
    famousLine: "“러브가 쉬운 줄 알았는데 꽤 어렵구려. 싱크대, 악수, 그리고... 허그.”",
    famousScene: "유진 초이와 고애신이 붉은 바람막이를 입고 눈 내리는 거리에서 마주치는 아련한 재회 장면.",
    posterGradient: "linear-gradient(135deg, #8b0000, #1a1a1a)",
    reviews: [
      { user: "조선인", rating: 5, content: "역사의 아픔과 숭고한 사랑을 담아낸 인생 명작 드라마." },
      { user: "드라마콜렉터", rating: 5, content: "김은숙 작가 대사의 진수. 주연들의 연기 합이 눈부셨습니다." }
    ]
  },
  {
    id: 4,
    title: "어바웃 타임 (About Time)",
    genre: "romance",
    moods: ["fluttering", "moving", "cheerful"],
    rating: 4.7,
    matchRate: 95,
    director: "리차드 커티스",
    writer: "리차드 커티스",
    summary: "성인이 되자마자 시간 여행 능력이 있다는 가문의 비밀을 알게 된 팀이, 첫눈에 반한 메리와의 완벽한 사랑을 이루기 위해 특별한 능력을 사용하며 벌어지는 로맨스 영화.",
    famousLine: "“인생은 모두가 함께하는 시간 여행이다. 매일매일 사는 동안 우리가 할 수 있는 최선은 이 아름다운 여행을 즐기는 것뿐이다.”",
    famousScene: "폭우와 바람이 휘몰아치는 야외 결혼식에서 신부 메리가 빨간 드레스를 입고 활짝 웃는 행복한 명장면.",
    posterGradient: "linear-gradient(135deg, #e67e22, #f1c40f)",
    reviews: [
      { user: "로맨틱가이", rating: 5, content: "단순한 남녀의 사랑 이야기를 넘어, 하루하루 일상의 소중함을 깨닥게 해주는 따뜻한 영화." },
      { user: "봄날의햇살", rating: 4, content: "빨간 드레스의 레이첼 맥아담스는 언제 봐도 사랑스럽네요." }
    ]
  },
  {
    id: 5,
    title: "극한직업 (Extreme Job)",
    genre: "comedy",
    moods: ["cheerful", "touching"],
    rating: 4.6,
    matchRate: 92,
    director: "이병헌",
    writer: "배세영",
    summary: "해체 위기의 마약반 5인방이 범죄조직 소탕을 위해 위장창업한 '마약치킨'이 일약 맛집으로 입소문을 타면서 벌어지는 기상천외한 코미디 영화.",
    famousLine: "“지금까지 이런 맛은 없었다. 이것은 갈비인가 통닭인가. 예, 수원왕갈비통닭입니다.”",
    famousScene: "잠복근무 도중 예상치 못하게 단체 손님을 맞이해 허겁지겁 주방에서 닭을 튀기는 마약반원들의 우왕좌왕 장면.",
    posterGradient: "linear-gradient(135deg, #f39c12, #d35400)",
    reviews: [
      { user: "웃음사냥꾼", rating: 5, content: "처음부터 끝까지 배꼽 잡고 웃었습니다. 대사 티키타카가 예술!" },
      { user: "치킨러버", rating: 4, content: "영화 보고 나면 무조건 갈비치킨 시키게 되는 치명적인 단점이 있음." }
    ]
  },
  {
    id: 6,
    title: "인터스텔라 (Interstellar)",
    genre: "sf_fantasy",
    moods: ["moving", "tense", "mystery"],
    rating: 4.9,
    matchRate: 97,
    director: "크리스토퍼 놀란",
    writer: "조나단 놀란, 크리스토퍼 놀란",
    summary: "세계 각국의 정부와 경제가 완전히 붕괴된 미래, 시들어가는 인류의 운명을 구하기 위해 시공간의 틈을 찾아 우주로 떠나는 탐험가들의 경이로운 여정.",
    famousLine: "“우리는 답을 찾을 것이다. 늘 그랬듯이.”",
    famousScene: "웜홀과 블랙홀 '가르강튀아'를 통과할 때의 압도적인 영상미와 5차원 큐브(테서랙트) 공간에서 딸에게 메시지를 전하려는 아비의 눈물.",
    posterGradient: "linear-gradient(135deg, #0f172a, #020617)",
    reviews: [
      { user: "우주덕후", rating: 5, content: "상대성이론을 시각적, 감성적으로 완벽히 풀어낸 놀란 감독의 마스터피스." },
      { user: "SF성애자", rating: 5, content: "한스 짐버의 웅장한 오르간 음악이 온몸에 소름을 돋우네요." }
    ]
  },
  {
    id: 7,
    title: "더 글로리 (The Glory)",
    genre: "action_thriller",
    moods: ["tense", "mystery", "touching"],
    rating: 4.8,
    matchRate: 96,
    director: "안길호",
    writer: "김은숙",
    summary: "유년 시절 폭력으로 영혼까지 부서진 한 여자가 온 생을 걸어 치밀하게 준비한 처절한 복수와 그 소용돌이에 빠져드는 이들의 이야기를 그린 넷플릭스 시리즈.",
    famousLine: "“멋지다 연진아! 브라보! 박연진!”",
    famousScene: "체육관에서 연진을 마주한 동은이 박수를 치며 연진의 이름을 소리 높여 부르는 섬뜩하고 카타르시스 넘치는 명장면.",
    posterGradient: "linear-gradient(135deg, #2c3e50, #1e272c)",
    reviews: [
      { user: "복수극홀릭", rating: 5, content: "송혜교의 연기 변신이 대단했습니다. 몰입감이 최고라 한 번에 몰아봤네요." },
      { user: "사이다원츄", rating: 4, content: "치밀하고 가혹한 복수지만 마지막엔 가슴 뭉클한 위로를 줍니다." }
    ]
  },
  {
    id: 8,
    title: "시그널 (Signal)",
    genre: "action_thriller",
    moods: ["tense", "mystery", "moving"],
    rating: 4.9,
    matchRate: 97,
    director: "김원석",
    writer: "김은희",
    summary: "과거로부터 걸려온 간절한 신호(무전)로 연결된 현재와 과거의 형사들이 오래된 미제 사건들을 다시 파헤치는 스릴러 드라마.",
    famousLine: "“과거는 바뀔 수 있습니다. 절대 포기하지 말아요.”",
    famousScene: "폐기 직전의 무전기에서 치이익 소리와 함께 이재한 형사의 목소리가 흘러나오며 현재의 박해영 경위가 소스라치게 놀라는 명장면.",
    posterGradient: "linear-gradient(135deg, #34495e, #1a252f)",
    reviews: [
      { user: "인생드라마", rating: 5, content: "웰메이드 장르물의 정석. 대본, 연출, 연기 삼박자가 완벽하게 들어맞음." },
      { user: "장르물러버", rating: 5, content: "제발 시즌 2 제작해주시면 안 될까요? 무전 소리만 들어도 설렙니다." }
    ]
  },
  {
    id: 9,
    title: "웰컴투 삼달리 (Welcome to Samdal-ri)",
    genre: "romance",
    moods: ["moving", "touching", "cheerful"],
    rating: 4.5,
    matchRate: 90,
    director: "차영훈",
    writer: "권혜주",
    summary: "한라산 자락 어느 개천에서 난 용 삼달이 어느 날 모든 것을 잃고 추락한 뒤, 개천을 지켜온 용필과 고향의 품으로 돌아와 숨을 고르며 사랑을 찾는 힐링 로맨스.",
    famousLine: "“개천에서 난 용도 지치면 개천으로 돌아와서 숨 고르는 법이야.”",
    famousScene: "제주의 아름다운 바다를 배경으로 동네 오형제들이 모여 삼달이를 맞이하며 요란하지만 따스하게 위로해주는 장면.",
    posterGradient: "linear-gradient(135deg, #5dade2, #2980b9)",
    reviews: [
      { user: "힐링이필요해", rating: 5, content: "자극적이지 않고 제주도 풍경과 함께 마음이 몽글몽글 힐링되는 웰메이드 로맨스." },
      { user: "조삼달화이팅", rating: 4, content: "고향 친구들의 우정과 따스한 가족애에 가슴 뭉클해졌습니다." }
    ]
  },
  {
    id: 10,
    title: "라라랜드 (La La Land)",
    genre: "romance",
    moods: ["fluttering", "moving", "touching"],
    rating: 4.8,
    matchRate: 94,
    director: "데미언 셔젤",
    writer: "데미언 셔젤",
    summary: "인생의 가장 빛나는 순간, 서로의 꿈을 응원하며 사랑에 빠진 재즈 피아니스트 세바스찬과 배우 지망생 미아가 현실의 벽 앞에서 겪는 꿈과 사랑의 교차점.",
    famousLine: "“우리는 지금 어디쯤 있는 걸까? 그냥 흘러가는 대로 가보자.”",
    famousScene: "보랏빛 노을이 짙게 깔린 언덕 위에서 두 주인공이 탭댄스를 추며 교감하는 황홀하고 시각적인 명장면.",
    posterGradient: "linear-gradient(135deg, #3f2b96, #a8c0ff)",
    reviews: [
      { user: "재즈러버", rating: 5, content: "마지막 10분의 이프(If) 시퀀스는 영화 역사상 가장 아름답고 쓸쓸한 명장면입니다." },
      { user: "꿈꾸는바보", rating: 4, content: "색채감과 사운드트랙이 미쳤습니다. 극장에서 못 본 게 한이네요." }
    ]
  },
  {
    id: 11,
    title: "멜로가 체질 (Be Melodramatic)",
    genre: "comedy",
    moods: ["cheerful", "fluttering", "touching"],
    rating: 4.7,
    matchRate: 93,
    director: "이병헌, 김혜영",
    writer: "이병헌, 김영영",
    summary: "서른 살 여자 친구들의 고민, 연애, 일상을 코믹하고 현실적인 대사로 풀어낸 소소하지만 확실한 힐링 코미디 드라마.",
    famousLine: "“꽃 향기만 남기고 간 게 아니라, 네 흔적이 사방에 가득해서 미치겠는 거야.”",
    famousScene: "여주인공들이 거실에 모여 라면을 끓여 먹으며 아무렇지 않게 인생의 쓴맛을 위트 있는 대사로 수다 떠는 장면.",
    posterGradient: "linear-gradient(135deg, #f06292, #f8bbd0)",
    reviews: [
      { user: "서른즈음에", rating: 5, content: "대사 한 구절 한 구절이 뼈를 때리고 가슴을 파고듭니다. 인생 드라마 등극." },
      { user: "인간도파민", rating: 5, content: "B급 감성과 현실 고증을 기가 막히게 버무려놨어요. 너무 웃깁니다." }
    ]
  },
  {
    id: 12,
    title: "신과함께: 죄와 벌 (Along with the Gods)",
    genre: "sf_fantasy",
    moods: ["moving", "touching", "tense"],
    rating: 4.6,
    matchRate: 91,
    director: "김용화",
    writer: "김용화",
    summary: "화재 사고 현장에서 사망한 소방관 자홍이 저승의 삼차사와 함께 49일 동안 7개의 지옥에서 재판을 받으며 환생을 향해 나아가는 판타지 블록버스터.",
    famousLine: "“세상의 수많은 사람들이 있고, 잘못을 저지르지만... 그중 일부만이 용기를 내어 용서를 구하고, 극히 드문 이들만이 진심으로 용서를 받는다.”",
    famousScene: "마지막 천륜지옥에서 어머니와 몽중 무전을 나누며 참회하는 자홍의 눈물겨운 효심 장면.",
    posterGradient: "linear-gradient(135deg, #212121, #4d4d4d)",
    reviews: [
      { user: "눈물샘폭발", rating: 5, content: "마지막 재판 씬에서 진짜 휴지 한 통 다 썼습니다. 가족들과 함께 보기 너무 좋은 영화." },
      { user: "판타지매니아", rating: 4, content: "지옥의 웅장한 CG가 한국 영화 기술력을 다시 보게 만들었습니다." }
    ]
  },
  {
    id: 13,
    title: "나의 아저씨 (My Mister)",
    genre: "drama",
    moods: ["moving", "touching", "tense"],
    rating: 4.9,
    matchRate: 99,
    director: "김원석",
    writer: "박해영",
    summary: "삶의 무게를 버티며 살아가는 아저씨 삼형제와 거칠고 차갑게 살아온 한 여성이 서로를 통해 삶을 치유해 나가는 인간미 넘치는 드라마.",
    famousLine: "“지안(至安), 이름대로 살아라. 편안함에 이르렀는가?”",
    famousScene: "동훈이 지안이에게 잘 살고 있는지를 물어보고, 지안이 활짝 웃으며 고개를 끄덕이는 마지막 지하철 교차 명장면.",
    posterGradient: "linear-gradient(135deg, #2d3748, #1a202c)",
    reviews: [
      { user: "편안함에이르기를", rating: 5, content: "이 드라마는 단순한 방송이 아닙니다. 상처받은 영혼을 어루만져주는 문학 작품입니다." },
      { user: "가을밤의정취", rating: 5, content: "이지은(아이유)과 이선균의 명연기는 평생 잊지 못할 겁니다. 인생작." }
    ]
  },
  {
    id: 14,
    title: "센과 치히로의 행방불명 (Spirited Away)",
    genre: "sf_fantasy",
    moods: ["mystery", "moving", "touching"],
    rating: 4.8,
    matchRate: 95,
    director: "미야자키 하야오",
    writer: "미야자키 하야오",
    summary: "이사 가던 날 의문의 터널을 지나 신들의 세계에 발을 들인 10세 소녀 치히로가 돼지로 변한 부모를 구하고 원래 세계로 돌아가기 위해 온갖 모험을 겪는 애니메이션.",
    famousLine: "“한 번 만난 인연은 잊히는 것이 아니라 기억나지 않을 뿐이다.”",
    famousScene: "끝없이 펼쳐진 푸른 물 위를 달리는 신비로운 바다 기차에 치히로와 가오나시가 탑승하여 창밖을 바라보는 정적인 힐링 씬.",
    posterGradient: "linear-gradient(135deg, #1abc9c, #16a085)",
    reviews: [
      { user: "지브리덕후", rating: 5, content: "어른이 되어 다시 보니 더 큰 울림을 주는, 인류 보편적인 동화이자 예술." },
      { user: "가오나시귀요미", rating: 4, content: "하쿠와 치히로가 하늘을 날며 이름을 기억해내는 장면은 언제나 뭉클합니다." }
    ]
  },
  {
    id: 15,
    title: "남극의 눈물 (Tears in the Antarctic)",
    genre: "documentary",
    moods: ["moving", "touching"],
    rating: 4.7,
    matchRate: 91,
    director: "김진만, 김재영",
    writer: "고혜림",
    summary: "영하 60도의 매서운 혹한 속에서 새끼를 낳아 기르는 황제펭귄들의 치열한 생존기와 남극 생태계에 위협을 주는 인간들에 경종을 울리는 자연 다큐멘터리.",
    famousLine: "“자식을 향한 펭귄 부부의 헌신은 지구상 그 어떤 생명체의 사랑보다 숭고하다.”",
    famousScene: "아빠 펭귄들이 자신의 발등 위에 알을 올려 체온을 유지하며 눈보라 속에서 서로 부둥켜안아 한 겨울을 견디는 '허들링' 장면.",
    posterGradient: "linear-gradient(135deg, #e0f7fa, #006064)",
    reviews: [
      { user: "자연은위대하다", rating: 5, content: "황제펭귄의 허들링 씬에서 인간 부모로서 깊은 반성과 감동을 느꼈습니다." },
      { user: "에코워리어", rating: 4, content: "남극의 빙하가 녹는 장면을 보니 환경 보호에 더 힘써야겠다는 경각심이 드네요." }
    ]
  },
  {
    id: 16,
    title: "범죄도시 (The Outlaws)",
    genre: "action_thriller",
    moods: ["cheerful", "tense"],
    rating: 4.6,
    matchRate: 90,
    director: "강윤성",
    writer: "강윤성",
    summary: "하얼빈에서 넘어와 단숨에 기존 조직들을 장악하고 도시의 평화를 위협하는 신흥 범죄조직 장첸 일당을 소탕하기 위해 괴물 형사 마석도가 나서는 액션 스릴러.",
    famousLine: "“혼자니? 어, 아직 싱글이야.”",
    famousScene: "마지막 공항 화장실에서 괴물 형사 마석도와 극악무도한 범죄자 장첸이 최후의 일대일 육탄전을 치르는 카타르시스 폭발 장면.",
    posterGradient: "linear-gradient(135deg, #37474f, #212121)",
    reviews: [
      { user: "마동석팬", rating: 5, content: "마동석의 주먹 한 방에 스트레스가 확 풀려요. 유쾌함과 긴장감 모두 잡은 꿀잼 영화!" },
      { user: "진실의방으로", rating: 4, content: "장첸의 빌런 카리스마는 한국 영화 역사에 남을 수준입니다." }
    ]
  }
];

// 글로벌 상태 변수
let selectedGenre = "";
let selectedMood = "";
let matchedContents = [];
let activeContent = null;
let currentPoints = 0;
let hasWatchedActive = false;
let watchTimerInterval = null;
const WATCH_REQUIRED_TIME = 7; // 모의 감상 필수 시간 (초)

// DOM 요소가 로드된 후 시작
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

// 앱 초기화 및 이벤트 리스너 등록
function initApp() {
  // 포인트 로컬 스토리지 불러오기
  const savedPoints = localStorage.getItem("ott_user_points");
  if (savedPoints) {
    currentPoints = parseInt(savedPoints, 10);
    updatePointsUI(false);
  }

  // 장르 선택 버튼 바인딩
  const genreCards = document.querySelectorAll(".genre-card");
  genreCards.forEach(card => {
    card.addEventListener("click", () => {
      genreCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      selectedGenre = card.dataset.genre;
      
      // 다음 단계 버튼 활성화
      document.getElementById("btn-go-to-mood").removeAttribute("disabled");
    });
  });

  // 1단계 -> 2단계 이동
  document.getElementById("btn-go-to-mood").addEventListener("click", () => {
    if (!selectedGenre) return;
    renderMoodOptions();
    showStep("step-mood");
  });

  // 2단계 -> 분석 로딩 이동
  document.getElementById("btn-go-to-loading").addEventListener("click", () => {
    if (!selectedMood) return;
    showStep("step-loading");
    startAnalysis();
  });

  // 2단계 이전 버튼
  document.getElementById("btn-back-to-genre").addEventListener("click", () => {
    showStep("step-genre");
  });

  // 결과 화면 -> 다시 추천받기
  document.getElementById("btn-reset-recommend").addEventListener("click", () => {
    resetSelection();
    showStep("step-genre");
  });

  // 정렬 옵션 변경
  document.getElementById("sort-select").addEventListener("change", (e) => {
    sortRecommendations(e.target.value);
  });

  // 상세 모달 닫기
  document.querySelector(".close-detail-modal").addEventListener("click", closeDetailModal);
  
  // 탭 클릭 바인딩
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const tabTarget = tab.dataset.tab;
      document.querySelectorAll(".tab-content-panel").forEach(panel => {
        panel.classList.remove("active");
      });
      document.getElementById(`tab-${tabTarget}`).classList.add("active");
    });
  });

  // 감상하기 버튼 바인딩
  document.getElementById("btn-start-watch").addEventListener("click", startWatchingSimulation);

  // 후기 작성하기 버튼 바인딩
  document.getElementById("btn-open-review-form").addEventListener("click", openReviewModal);

  // 후기 작성 취소
  document.querySelector(".close-review-modal").addEventListener("click", closeReviewModal);
  document.getElementById("btn-cancel-review").addEventListener("click", closeReviewModal);

  // 후기 등록 폼 제출
  document.getElementById("review-form").addEventListener("submit", submitReview);

  // 별점 클릭 바인딩
  const starInput = document.querySelectorAll(".star-rating-input span");
  starInput.forEach(star => {
    star.addEventListener("click", () => {
      const val = parseInt(star.dataset.value, 10);
      document.getElementById("review-rating-value").value = val;
      starInput.forEach(s => {
        const sVal = parseInt(s.dataset.value, 10);
        if (sVal <= val) {
          s.classList.add("active");
        } else {
          s.classList.remove("active");
        }
      });
    });
  });
}

// 스텝 변경 제어
function showStep(stepId) {
  const steps = document.querySelectorAll(".step-section");
  steps.forEach(step => {
    step.classList.remove("active");
  });
  const activeStep = document.getElementById(stepId);
  if (activeStep) {
    activeStep.classList.add("active");
  }
}

// 2단계 분위기 칩 렌더링 (장르에 따른 커스텀 칩 노출)
function renderMoodOptions() {
  const container = document.getElementById("mood-chips-container");
  container.innerHTML = "";
  selectedMood = "";
  document.getElementById("btn-go-to-loading").setAttribute("disabled", "true");

  // 현재 장르에 해당하는 콘텐츠들이 가진 분위기 추출
  const availableMoods = new Set();
  CONTENTS_DATA.filter(item => item.genre === selectedGenre).forEach(item => {
    item.moods.forEach(m => availableMoods.add(m));
  });

  // 만약 장르에 매핑된 분위기가 없으면 기본 전체 분위기 사용
  if (availableMoods.size === 0) {
    ["moving", "tense", "cheerful", "fluttering", "touching", "mystery"].forEach(m => availableMoods.add(m));
  }

  const moodTranslations = {
    moving: { text: "😭 감동적인", color: "#e74c3c" },
    tense: { text: "⚡ 긴장감 넘치는", color: "#f1c40f" },
    cheerful: { text: "😆 유쾌 발랄한", color: "#2ecc71" },
    fluttering: { text: "💖 설레는 로맨틱", color: "#e84393" },
    touching: { text: "🥺 가슴 뭉클한", color: "#9b59b6" },
    mystery: { text: "🕵️‍♂️ 신비/미스터리", color: "#1abc9c" }
  };

  availableMoods.forEach(moodKey => {
    const info = moodTranslations[moodKey] || { text: moodKey, color: "#95a5a6" };
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "mood-chip";
    chip.style.setProperty("--chip-color", info.color);
    chip.innerHTML = info.text;
    chip.dataset.mood = moodKey;
    
    chip.addEventListener("click", () => {
      document.querySelectorAll(".mood-chip").forEach(c => c.classList.remove("selected"));
      chip.classList.add("selected");
      selectedMood = moodKey;
      document.getElementById("btn-go-to-loading").removeAttribute("disabled");
    });

    container.appendChild(chip);
  });
}

// 3단계 분석 시작 (시뮬레이션 로딩)
function startAnalysis() {
  const progressInner = document.querySelector(".loading-bar-inner");
  progressInner.style.width = "0%";
  
  let pct = 0;
  const interval = setInterval(() => {
    pct += 4;
    progressInner.style.width = `${pct}%`;
    if (pct >= 100) {
      clearInterval(interval);
      runRecommendationAlgorithm();
      renderRecommendations();
      showStep("step-result");
    }
  }, 60);
}

// 추천 매칭 알고리즘
function runRecommendationAlgorithm() {
  // 1단계: 장르 매칭
  // 2단계: 분위기 매칭 정도에 따라 가중치 및 일치율(matchRate) 부여
  matchedContents = CONTENTS_DATA.map(content => {
    let score = 0;
    
    // 장르가 같으면 기본 60점
    if (content.genre === selectedGenre) {
      score += 60;
    }
    
    // 선택한 분위기가 포함되어 있으면 +30점
    if (content.moods.includes(selectedMood)) {
      score += 30;
    }
    
    // 평점 비례 보너스 (최대 10점)
    score += (content.rating / 5) * 10;
    
    // 백분율 보정 (최대 99%)
    const finalMatchRate = Math.min(99, Math.round(score));
    
    return {
      ...content,
      matchRate: finalMatchRate
    };
  });

  // 일치율이 높은 순으로 정렬
  matchedContents.sort((a, b) => b.matchRate - a.matchRate);
}

// 추천 리스트 렌더링
function renderRecommendations() {
  const grid = document.getElementById("recommendations-grid");
  grid.innerHTML = "";

  if (matchedContents.length === 0) {
    grid.innerHTML = `<div class="no-results">매칭되는 작품을 찾을 수 없습니다. 다시 시도해 주세요.</div>`;
    return;
  }

  matchedContents.forEach(item => {
    const card = document.createElement("div");
    card.className = "content-card";
    card.style.background = item.posterGradient;
    
    // 장르 뱃지 텍스트 번역
    const genreKo = {
      action_thriller: "액션/스릴러",
      romance: "로맨스",
      comedy: "코미디",
      sf_fantasy: "SF/판타지",
      drama: "드라마",
      documentary: "다큐멘터리"
    }[item.genre] || "콘텐츠";

    card.innerHTML = `
      <div class="card-glow"></div>
      <div class="card-badge-container">
        <span class="match-badge">${item.matchRate}% 일치</span>
        <span class="genre-badge">${genreKo}</span>
      </div>
      <div class="card-poster-placeholder">
        <span class="movie-icon">🎬</span>
      </div>
      <div class="card-info">
        <h3 class="card-title">${item.title}</h3>
        <div class="card-meta">
          <span class="star-rating">★ ${item.rating.toFixed(1)}</span>
        </div>
      </div>
    `;

    // 카드 클릭 시 상세 정보 모달 열기
    card.addEventListener("click", () => {
      openDetailModal(item);
    });

    grid.appendChild(card);
  });
}

// 결과 정렬 제어
function sortRecommendations(criteria) {
  if (criteria === "match") {
    matchedContents.sort((a, b) => b.matchRate - a.matchRate);
  } else if (criteria === "rating") {
    matchedContents.sort((a, b) => b.rating - a.rating);
  }
  renderRecommendations();
}

// 상세 정보 모달 열기
function openDetailModal(content) {
  activeContent = content;
  hasWatchedActive = false;
  
  // 모의 감상 타이머 상태 초기화
  resetWatchingSimulationUI();

  // 모달 텍스트 세팅
  document.getElementById("detail-title").innerText = content.title;
  document.getElementById("detail-match-rate").innerText = `${content.matchRate}% 일치`;
  document.getElementById("detail-rating").innerText = `★ ${content.rating.toFixed(1)}`;
  document.getElementById("detail-director").innerText = content.director;
  document.getElementById("detail-writer").innerText = content.writer;
  document.getElementById("detail-summary").innerText = content.summary;
  document.getElementById("detail-famous-line").innerText = content.famousLine;
  document.getElementById("detail-famous-scene").innerText = content.famousScene;

  // 헤더 그라데이션 적용
  document.querySelector(".detail-modal-header-bg").style.background = content.posterGradient;

  // 후기 리스트 렌더링
  renderReviewsList();

  // 기본 정보 탭 활성화
  document.querySelector(".tab-btn[data-tab='info']").click();

  // 모달 표시
  const modal = document.getElementById("detail-modal");
  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // 배경 스크롤 방지
}

// 상세 모달 닫기
function closeDetailModal() {
  const modal = document.getElementById("detail-modal");
  modal.classList.remove("active");
  document.body.style.overflow = "";
  
  // 혹시 작동 중이던 타이머가 있다면 중지
  stopWatchingTimer();
}

// 후기 목록 렌더링
function renderReviewsList() {
  const container = document.getElementById("reviews-list-container");
  container.innerHTML = "";

  if (!activeContent || !activeContent.reviews || activeContent.reviews.length === 0) {
    container.innerHTML = `<div class="no-reviews">아직 후기가 없습니다. 첫 번째 후기를 작성해 보세요!</div>`;
    return;
  }

  activeContent.reviews.forEach(rev => {
    const item = document.createElement("div");
    item.className = "review-item";
    
    let stars = "";
    for (let i = 1; i <= 5; i++) {
      stars += i <= rev.rating ? "★" : "☆";
    }

    item.innerHTML = `
      <div class="review-item-header">
        <span class="review-author">👤 ${rev.user}</span>
        <span class="review-rating-stars">${stars}</span>
      </div>
      <p class="review-text">${rev.content}</p>
    `;
    container.appendChild(item);
  });
}

// 모의 감상 시뮬레이션 UI 리셋
function resetWatchingSimulationUI() {
  stopWatchingTimer();
  document.getElementById("player-container").classList.remove("active");
  document.getElementById("btn-start-watch").style.display = "flex";
  document.getElementById("btn-open-review-form").style.display = "none";
  document.getElementById("btn-open-review-form").setAttribute("disabled", "true");
  document.querySelector(".player-progress-bar-inner").style.width = "0%";
  document.getElementById("player-timer-text").innerText = `감상 완료까지 0/${WATCH_REQUIRED_TIME}초`;
}

// 감상하기 시작
function startWatchingSimulation() {
  document.getElementById("btn-start-watch").style.display = "none";
  const playerContainer = document.getElementById("player-container");
  playerContainer.classList.add("active");

  const progressBar = document.querySelector(".player-progress-bar-inner");
  const timerText = document.getElementById("player-timer-text");
  
  let elapsed = 0;
  progressBar.style.width = "0%";
  timerText.innerText = `감상 완료까지 ${elapsed}/${WATCH_REQUIRED_TIME}초`;

  // 1초 단위 타이머 구동
  watchTimerInterval = setInterval(() => {
    elapsed++;
    const pct = (elapsed / WATCH_REQUIRED_TIME) * 100;
    progressBar.style.width = `${pct}%`;
    timerText.innerText = `감상 완료까지 ${elapsed}/${WATCH_REQUIRED_TIME}초`;

    if (elapsed >= WATCH_REQUIRED_TIME) {
      stopWatchingTimer();
      completeWatching();
    }
  }, 1000);
}

// 감상 완료 처리
function completeWatching() {
  hasWatchedActive = true;
  
  // 후기 작성 버튼 활성화 및 노출
  const reviewBtn = document.getElementById("btn-open-review-form");
  reviewBtn.style.display = "flex";
  reviewBtn.removeAttribute("disabled");

  // 토스트 알림으로 후기 작성 안내
  showToast("🎬 콘텐츠 감상 완료! 후기를 작성하시면 500P가 지급됩니다.");
}

// 타이머 중지
function stopWatchingTimer() {
  if (watchTimerInterval) {
    clearInterval(watchTimerInterval);
    watchTimerInterval = null;
  }
}

// 후기 작성 모달 열기
function openReviewModal() {
  if (!hasWatchedActive) return;

  // 후기 작성 폼 초기화
  document.getElementById("review-text-input").value = "";
  document.getElementById("review-rating-value").value = "5";
  document.querySelectorAll(".star-rating-input span").forEach(s => s.classList.add("active"));

  // 모달 표시
  const modal = document.getElementById("review-modal");
  modal.classList.add("active");
}

// 후기 작성 모달 닫기
function closeReviewModal() {
  const modal = document.getElementById("review-modal");
  modal.classList.remove("active");
}

// 후기 제출 처리
function submitReview(e) {
  e.preventDefault();
  
  const textInput = document.getElementById("review-text-input").value.trim();
  const ratingVal = parseInt(document.getElementById("review-rating-value").value, 10);

  if (textInput.length < 5) {
    alert("후기를 최소 5자 이상 입력해 주세요!");
    return;
  }

  // 1. 후기 데이터 추가
  const newReview = {
    user: "나의 계정",
    rating: ratingVal,
    content: textInput
  };
  
  activeContent.reviews.unshift(newReview); // 맨 앞에 추가
  
  // 2. 포인트 적립 (+500P)
  addPoints(500);

  // 3. UI 갱신
  renderReviewsList();
  closeReviewModal();
  
  // 후기 작성 버튼 다시 비활성화 (한 작품당 1회 적립)
  const reviewBtn = document.getElementById("btn-open-review-form");
  reviewBtn.setAttribute("disabled", "true");
  reviewBtn.innerText = "후기 작성 완료 (+500P 적립됨)";
  
  // 콘페티 효과 및 토스트 알림 연출
  triggerConfetti();
  showToast("🎉 후기 등록 완료! 500포인트가 적립되었습니다!");
}

// 포인트 적립 및 애니메이션
function addPoints(amount) {
  const startPoints = currentPoints;
  currentPoints += amount;
  localStorage.setItem("ott_user_points", currentPoints.toString());

  // 카운트업 효과
  const pointDisplay = document.getElementById("user-points");
  let currentVal = startPoints;
  const stepTime = Math.max(10, Math.floor(150 / (amount / 10)));
  
  const counter = setInterval(() => {
    currentVal += 10;
    pointDisplay.innerText = currentVal.toLocaleString();
    if (currentVal >= currentPoints) {
      clearInterval(counter);
      updatePointsUI(true);
    }
  }, stepTime);
}

// 포인트 UI 표시 업데이트
function updatePointsUI(shouldAnimate) {
  const pointDisplay = document.getElementById("user-points");
  pointDisplay.innerText = currentPoints.toLocaleString();

  if (shouldAnimate) {
    const badge = document.querySelector(".points-badge");
    badge.classList.remove("pulse-anim");
    void badge.offsetWidth; // 리플로우 유발
    badge.classList.add("pulse-anim");
  }
}

// 선택 사항 초기화
function resetSelection() {
  selectedGenre = "";
  selectedMood = "";
  matchedContents = [];
  activeContent = null;
  hasWatchedActive = false;

  document.querySelectorAll(".genre-card").forEach(c => c.classList.remove("selected"));
  document.getElementById("btn-go-to-mood").setAttribute("disabled", "true");
}

// 토스트 메시지 알림
function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast-message";
  toast.innerText = message;
  
  container.appendChild(toast);
  
  // Fade-in / Fade-out 연출
  setTimeout(() => {
    toast.classList.add("show");
  }, 10);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4000);
}

// 꽃가루(콘페티) 축하 연출
function triggerConfetti() {
  const container = document.body;
  const colors = ["#ff4b2b", "#ff416c", "#ffeb3b", "#2ecc71", "#3498db", "#9b59b6"];
  
  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = `${Math.random() * 100}vw`;
    confetti.style.top = `-5vh`;
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    
    // 무작위 크기 및 떨어지는 시간 지정
    const size = Math.random() * 8 + 6;
    confetti.style.width = `${size}px`;
    confetti.style.height = `${size}px`;
    confetti.style.animation = `fall ${Math.random() * 2 + 1.5}s linear forwards`;

    container.appendChild(confetti);

    // 애니메이션 후 삭제
    setTimeout(() => {
      confetti.remove();
    }, 3500);
  }
}
