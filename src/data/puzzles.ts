import type { Puzzle } from "../types";

export const START_DATE = new Date("2025-05-12");

export function getDaysSinceStart(): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(START_DATE);
  start.setHours(0, 0, 0, 0);
  return Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}

export const puzzles: Puzzle[] = [
  {
    id: 0,
    groups: [
      { category: "편의점 브랜드", words: ["GS25", "CU", "세븐일레븐", "이마트24"], difficulty: 1 },
      { category: "배달 앱", words: ["배달의민족", "쿠팡이츠", "요기요", "땡겨요"], difficulty: 2 },
      { category: "간편 결제", words: ["토스", "카카오페이", "네이버페이", "삼성페이"], difficulty: 3 },
      { category: "OTT 서비스", words: ["넷플릭스", "왓챠", "웨이브", "티빙"], difficulty: 4 },
    ],
  },
  {
    id: 1,
    groups: [
      { category: "BTS 멤버", words: ["RM", "진", "슈가", "제이홉"], difficulty: 1 },
      { category: "블랙핑크 멤버", words: ["지수", "제니", "로제", "리사"], difficulty: 2 },
      { category: "에스파 멤버", words: ["카리나", "윈터", "지젤", "닝닝"], difficulty: 3 },
      { category: "트와이스 멤버", words: ["나연", "정연", "모모", "사나"], difficulty: 4 },
    ],
  },
  {
    id: 2,
    groups: [
      { category: "국·탕", words: ["갈비탕", "삼계탕", "해장국", "설렁탕"], difficulty: 1 },
      { category: "찌개", words: ["김치찌개", "된장찌개", "순두부찌개", "부대찌개"], difficulty: 2 },
      { category: "면 요리", words: ["냉면", "짜장면", "짬뽕", "칼국수"], difficulty: 3 },
      { category: "밥 요리", words: ["비빔밥", "볶음밥", "돌솥밥", "영양밥"], difficulty: 4 },
    ],
  },
  {
    id: 3,
    groups: [
      { category: "봄꽃", words: ["벚꽃", "개나리", "진달래", "목련"], difficulty: 1 },
      { category: "한국 축구 선수", words: ["손흥민", "이강인", "김민재", "황희찬"], difficulty: 2 },
      { category: "인기 예능", words: ["무한도전", "런닝맨", "놀면뭐하니", "유퀴즈"], difficulty: 3 },
      { category: "드라마화된 웹툰", words: ["이태원클라쓰", "여신강림", "유미의세포들", "사내맞선"], difficulty: 4 },
    ],
  },
  {
    id: 4,
    groups: [
      { category: "넷플릭스 한국 드라마", words: ["오징어게임", "더글로리", "마이네임", "수리남"], difficulty: 1 },
      { category: "로맨스 드라마", words: ["사랑의불시착", "도깨비", "별그대", "꽃보다남자"], difficulty: 2 },
      { category: "스릴러 드라마", words: ["시그널", "비밀의숲", "악의꽃", "마우스"], difficulty: 3 },
      { category: "사극", words: ["킹덤", "철인왕후", "해치", "육룡이나르샤"], difficulty: 4 },
    ],
  },
  {
    id: 5,
    groups: [
      { category: "롯데 과자", words: ["빼빼로", "꼬깔콘", "빠다코코낫", "칙촉"], difficulty: 1 },
      { category: "오리온 과자", words: ["초코파이", "포카칩", "오!감자", "고래밥"], difficulty: 2 },
      { category: "농심 과자", words: ["새우깡", "꼬북칩", "바나나킥", "포테토칩"], difficulty: 3 },
      { category: "해태 과자", words: ["홈런볼", "에이스", "버터링", "맛동산"], difficulty: 4 },
    ],
  },
  {
    id: 6,
    groups: [
      { category: "경상도 도시", words: ["부산", "대구", "울산", "경주"], difficulty: 1 },
      { category: "전라도 도시", words: ["광주", "전주", "여수", "순천"], difficulty: 2 },
      { category: "강원도 도시", words: ["춘천", "강릉", "원주", "속초"], difficulty: 3 },
      { category: "충청도 도시", words: ["대전", "청주", "천안", "세종"], difficulty: 4 },
    ],
  },
  {
    id: 7,
    groups: [
      { category: "봉준호 영화", words: ["기생충", "마더", "살인의추억", "설국열차"], difficulty: 1 },
      { category: "박찬욱 영화", words: ["올드보이", "아가씨", "헤어질결심", "공동경비구역JSA"], difficulty: 2 },
      { category: "류승완 영화", words: ["범죄도시", "모가디슈", "베테랑", "군함도"], difficulty: 3 },
      { category: "최동훈 영화", words: ["도둑들", "암살", "전우치", "타짜"], difficulty: 4 },
    ],
  },
  {
    id: 8,
    groups: [
      { category: "순우리말 수 (1~4)", words: ["하나", "둘", "셋", "넷"], difficulty: 1 },
      { category: "한자어 수 (1~4)", words: ["일", "이", "삼", "사"], difficulty: 2 },
      { category: "영어 수 (원~포)", words: ["원", "투", "쓰리", "포"], difficulty: 3 },
      { category: "관형사 수 (1~4)", words: ["한", "두", "세", "네"], difficulty: 4 },
    ],
  },
  {
    id: 9,
    groups: [
      { category: "봄 연상 단어", words: ["벚꽃", "미세먼지", "소풍", "졸업"], difficulty: 1 },
      { category: "여름 연상 단어", words: ["수박", "선풍기", "장마", "모기"], difficulty: 2 },
      { category: "가을 연상 단어", words: ["단풍", "고구마", "수능", "독서"], difficulty: 3 },
      { category: "겨울 연상 단어", words: ["눈사람", "핫초코", "크리스마스", "패딩"], difficulty: 4 },
    ],
  },
  {
    id: 10,
    groups: [
      { category: "의료 직업", words: ["의사", "간호사", "약사", "치과의사"], difficulty: 1 },
      { category: "법률 직업", words: ["판사", "검사", "변호사", "법무사"], difficulty: 2 },
      { category: "교육 직업", words: ["교사", "교수", "강사", "훈장"], difficulty: 3 },
      { category: "공연 예술 직업", words: ["배우", "가수", "무용가", "피아니스트"], difficulty: 4 },
    ],
  },
  {
    id: 11,
    groups: [
      { category: "아이유 노래", words: ["좋은날", "밤편지", "팔레트", "스물셋"], difficulty: 1 },
      { category: "BTS 노래", words: ["Dynamite", "Butter", "봄날", "DNA"], difficulty: 2 },
      { category: "빅뱅 노래", words: ["판타스틱베이비", "뱅뱅뱅", "거짓말", "하루하루"], difficulty: 3 },
      { category: "EXO 노래", words: ["으르렁", "중독", "growl", "Power"], difficulty: 4 },
    ],
  },
  {
    id: 12,
    groups: [
      { category: "한국 치킨 브랜드", words: ["BBQ", "교촌", "BHC", "굽네"], difficulty: 1 },
      { category: "한국 커피 브랜드", words: ["이디야", "메가커피", "빽다방", "컴포즈커피"], difficulty: 2 },
      { category: "한국 편의점 도시락", words: ["김치볶음밥", "제육볶음", "참치마요", "소불고기"], difficulty: 3 },
      { category: "한국 라면 브랜드", words: ["신라면", "진라면", "불닭볶음면", "삼양라면"], difficulty: 4 },
    ],
  },
  {
    id: 13,
    groups: [
      { category: "독립운동가", words: ["유관순", "안중근", "윤봉길", "김구"], difficulty: 1 },
      { category: "조선시대 왕", words: ["태조", "세종", "연산군", "영조"], difficulty: 2 },
      { category: "삼국시대 인물", words: ["을지문덕", "광개토대왕", "계백", "온조"], difficulty: 3 },
      { category: "한국 대통령 (초대~4대)", words: ["이승만", "윤보선", "박정희", "최규하"], difficulty: 4 },
    ],
  },
  {
    id: 14,
    groups: [
      { category: "서울 유명 동네", words: ["홍대", "이태원", "강남", "명동"], difficulty: 1 },
      { category: "부산 유명 동네", words: ["해운대", "광안리", "서면", "남포동"], difficulty: 2 },
      { category: "제주 유명 명소", words: ["성산일출봉", "한라산", "우도", "협재해수욕장"], difficulty: 3 },
      { category: "경주 유명 명소", words: ["불국사", "석굴암", "첨성대", "안압지"], difficulty: 4 },
    ],
  },
  {
    id: 15,
    groups: [
      { category: "SHINee 멤버", words: ["온유", "키", "민호", "태민"], difficulty: 1 },
      { category: "2NE1 멤버", words: ["CL", "박봄", "산다라박", "공민지"], difficulty: 2 },
      { category: "인피니트 멤버", words: ["성규", "우현", "엘", "동우"], difficulty: 3 },
      { category: "카라 멤버", words: ["박규리", "한승연", "구하라", "강지영"], difficulty: 4 },
    ],
  },
  {
    id: 16,
    groups: [
      { category: "한국 명산", words: ["한라산", "지리산", "설악산", "태백산"], difficulty: 1 },
      { category: "한국 강", words: ["한강", "낙동강", "금강", "영산강"], difficulty: 2 },
      { category: "한국 섬", words: ["제주도", "거제도", "진도", "강화도"], difficulty: 3 },
      { category: "한국 폭포", words: ["박연폭포", "구천동폭포", "직소폭포", "정방폭포"], difficulty: 4 },
    ],
  },
  {
    id: 17,
    groups: [
      { category: "구기 종목", words: ["축구", "야구", "농구", "배구"], difficulty: 1 },
      { category: "격투 종목", words: ["유도", "태권도", "레슬링", "복싱"], difficulty: 2 },
      { category: "수상 스포츠", words: ["수영", "다이빙", "수구", "카누"], difficulty: 3 },
      { category: "동계 스포츠", words: ["스키", "봅슬레이", "컬링", "피겨스케이팅"], difficulty: 4 },
    ],
  },
  {
    id: 18,
    groups: [
      { category: "SNS 플랫폼", words: ["인스타그램", "트위터", "페이스북", "틱톡"], difficulty: 1 },
      { category: "메신저 앱", words: ["카카오톡", "라인", "텔레그램", "디스코드"], difficulty: 2 },
      { category: "라이브 스트리밍", words: ["아프리카TV", "치지직", "트위치", "숲"], difficulty: 3 },
      { category: "포털 사이트", words: ["네이버", "다음", "네이트", "구글"], difficulty: 4 },
    ],
  },
  {
    id: 19,
    groups: [
      { category: "현대 자동차 모델", words: ["아반떼", "소나타", "그랜저", "투싼"], difficulty: 1 },
      { category: "기아 자동차 모델", words: ["K5", "K8", "스포티지", "카니발"], difficulty: 2 },
      { category: "수입 자동차 브랜드", words: ["BMW", "벤츠", "아우디", "포르쉐"], difficulty: 3 },
      { category: "전기차 모델", words: ["아이오닉5", "EV6", "GV60", "코나일렉트릭"], difficulty: 4 },
    ],
  },
  {
    id: 20,
    groups: [
      { category: "서울 궁궐", words: ["경복궁", "창덕궁", "덕수궁", "창경궁"], difficulty: 1 },
      { category: "서울 산", words: ["북한산", "남산", "관악산", "도봉산"], difficulty: 2 },
      { category: "서울 한강공원", words: ["여의도", "뚝섬", "반포", "난지"], difficulty: 3 },
      { category: "서울 전통시장", words: ["광장시장", "남대문시장", "동대문시장", "노량진시장"], difficulty: 4 },
    ],
  },
  {
    id: 21,
    groups: [
      { category: "민속놀이", words: ["윷놀이", "제기차기", "투호", "널뛰기"], difficulty: 1 },
      { category: "전통 악기", words: ["가야금", "거문고", "해금", "아쟁"], difficulty: 2 },
      { category: "한복 종류", words: ["저고리", "두루마기", "배자", "적삼"], difficulty: 3 },
      { category: "전통 공예", words: ["도자기", "매듭공예", "옻칠", "나전칠기"], difficulty: 4 },
    ],
  },
  {
    id: 22,
    groups: [
      { category: "이과 과목", words: ["물리학", "화학", "생명과학", "지구과학"], difficulty: 1 },
      { category: "사회 과목", words: ["한국사", "세계사", "경제", "사회문화"], difficulty: 2 },
      { category: "예체능 과목", words: ["음악", "미술", "체육", "연극"], difficulty: 3 },
      { category: "외국어 과목", words: ["영어", "일본어", "중국어", "스페인어"], difficulty: 4 },
    ],
  },
  {
    id: 23,
    groups: [
      { category: "비 관련 단어", words: ["장마", "소나기", "이슬비", "폭우"], difficulty: 1 },
      { category: "바람 관련 단어", words: ["태풍", "돌풍", "미풍", "산들바람"], difficulty: 2 },
      { category: "눈 관련 단어", words: ["폭설", "함박눈", "눈보라", "진눈깨비"], difficulty: 3 },
      { category: "안개·서리 관련", words: ["짙은안개", "박무", "서리", "이슬"], difficulty: 4 },
    ],
  },
  {
    id: 24,
    groups: [
      { category: "포유류", words: ["고래", "박쥐", "사자", "토끼"], difficulty: 1 },
      { category: "조류", words: ["독수리", "펭귄", "타조", "공작"], difficulty: 2 },
      { category: "파충류", words: ["악어", "이구아나", "코브라", "도마뱀"], difficulty: 3 },
      { category: "양서류", words: ["개구리", "두꺼비", "도롱뇽", "맹꽁이"], difficulty: 4 },
    ],
  },
  {
    id: 25,
    groups: [
      { category: "현악기", words: ["바이올린", "첼로", "기타", "하프"], difficulty: 1 },
      { category: "관악기", words: ["트럼펫", "플루트", "클라리넷", "오보에"], difficulty: 2 },
      { category: "타악기", words: ["드럼", "마림바", "팀파니", "심벌즈"], difficulty: 3 },
      { category: "건반악기", words: ["피아노", "오르간", "하프시코드", "아코디언"], difficulty: 4 },
    ],
  },
  {
    id: 26,
    groups: [
      { category: "빨간 음식", words: ["딸기", "토마토", "체리", "수박"], difficulty: 1 },
      { category: "노란 음식", words: ["바나나", "옥수수", "레몬", "망고"], difficulty: 2 },
      { category: "초록 음식", words: ["시금치", "오이", "키위", "아보카도"], difficulty: 3 },
      { category: "보라 음식", words: ["가지", "포도", "블루베리", "자색고구마"], difficulty: 4 },
    ],
  },
  {
    id: 27,
    groups: [
      { category: "일본 도시", words: ["도쿄", "오사카", "교토", "후쿠오카"], difficulty: 1 },
      { category: "중국 도시", words: ["베이징", "상하이", "광저우", "청두"], difficulty: 2 },
      { category: "미국 도시", words: ["뉴욕", "LA", "시카고", "샌프란시스코"], difficulty: 3 },
      { category: "유럽 도시", words: ["파리", "런던", "로마", "바르셀로나"], difficulty: 4 },
    ],
  },
  {
    id: 28,
    groups: [
      { category: "의사 도구", words: ["청진기", "메스", "주사기", "혈압계"], difficulty: 1 },
      { category: "목수 도구", words: ["망치", "톱", "끌", "대패"], difficulty: 2 },
      { category: "요리사 도구", words: ["식칼", "냄비", "프라이팬", "채칼"], difficulty: 3 },
      { category: "화가 도구", words: ["붓", "팔레트", "이젤", "캔버스"], difficulty: 4 },
    ],
  },
  {
    id: 29,
    groups: [
      { category: "소화기관", words: ["식도", "위", "소장", "대장"], difficulty: 1 },
      { category: "순환기관", words: ["심장", "동맥", "정맥", "심방"], difficulty: 2 },
      { category: "호흡기관", words: ["후두", "기관지", "폐", "횡격막"], difficulty: 3 },
      { category: "감각기관", words: ["눈", "귀", "코", "혀"], difficulty: 4 },
    ],
  },
  {
    id: 30,
    groups: [
      { category: "네이버 서비스", words: ["네이버웹툰", "네이버지도", "클로바", "시리즈"], difficulty: 1 },
      { category: "카카오 서비스", words: ["카카오맵", "카카오T", "멜론", "다음"], difficulty: 2 },
      { category: "토스 서비스", words: ["토스뱅크", "토스증권", "토스페이", "토스보험"], difficulty: 3 },
      { category: "쿠팡 서비스", words: ["로켓배송", "로켓프레시", "쿠팡플레이", "쿠팡이츠"], difficulty: 4 },
    ],
  },
  {
    id: 31,
    groups: [
      { category: "뉴진스 멤버", words: ["민지", "하니", "다니엘", "해린"], difficulty: 1 },
      { category: "르세라핌 멤버", words: ["채원", "사쿠라", "은채", "카즈하"], difficulty: 2 },
      { category: "아이브 멤버", words: ["안유진", "가을", "레이", "장원영"], difficulty: 3 },
      { category: "스트레이키즈 멤버", words: ["방찬", "리노", "창빈", "현진"], difficulty: 4 },
    ],
  },
  {
    id: 32,
    groups: [
      { category: "명절 음식", words: ["송편", "전", "갈비찜", "약식"], difficulty: 1 },
      { category: "제사 음식", words: ["메", "탕국", "나물", "포"], difficulty: 2 },
      { category: "잔치 음식", words: ["잡채", "수정과", "식혜", "편육"], difficulty: 3 },
      { category: "길거리 음식", words: ["떡볶이", "순대", "튀김", "어묵"], difficulty: 4 },
    ],
  },
  {
    id: 33,
    groups: [
      { category: "서울 주요 대학", words: ["서울대", "연세대", "고려대", "성균관대"], difficulty: 1 },
      { category: "지방 국립대", words: ["부산대", "경북대", "전남대", "충남대"], difficulty: 2 },
      { category: "예술 대학", words: ["홍익대", "이화여대", "한예종", "서울예대"], difficulty: 3 },
      { category: "이공계 특성화 대학", words: ["카이스트", "포스텍", "GIST", "UNIST"], difficulty: 4 },
    ],
  },
  {
    id: 34,
    groups: [
      { category: "프로그래밍 언어", words: ["파이썬", "자바", "코틀린", "스위프트"], difficulty: 1 },
      { category: "웹 프레임워크", words: ["리액트", "뷰", "앵귤러", "스벨트"], difficulty: 2 },
      { category: "데이터베이스", words: ["MySQL", "MongoDB", "Redis", "PostgreSQL"], difficulty: 3 },
      { category: "클라우드 서비스", words: ["AWS", "Azure", "GCP", "Vercel"], difficulty: 4 },
    ],
  },
  {
    id: 35,
    groups: [
      { category: "삼성 갤럭시 시리즈", words: ["S시리즈", "Z플립", "Z폴드", "A시리즈"], difficulty: 1 },
      { category: "아이폰 라인업", words: ["아이폰16", "아이폰SE", "아이폰미니", "아이폰프로맥스"], difficulty: 2 },
      { category: "스마트폰 부품", words: ["AP칩", "배터리", "카메라모듈", "디스플레이"], difficulty: 3 },
      { category: "모바일 OS", words: ["안드로이드", "iOS", "HarmonyOS", "MIUI"], difficulty: 4 },
    ],
  },
  {
    id: 36,
    groups: [
      { category: "서울 지하철 2호선 역", words: ["강남", "홍대입구", "신촌", "건대입구"], difficulty: 1 },
      { category: "서울 지하철 1호선 역", words: ["서울역", "청량리", "종각", "영등포"], difficulty: 2 },
      { category: "서울 지하철 9호선 역", words: ["김포공항", "여의도", "노량진", "봉은사"], difficulty: 3 },
      { category: "경기도 지하철 역", words: ["수원", "분당", "일산", "안양"], difficulty: 4 },
    ],
  },
  {
    id: 37,
    groups: [
      { category: "한국 시중 은행", words: ["국민은행", "신한은행", "하나은행", "우리은행"], difficulty: 1 },
      { category: "인터넷 전문 은행", words: ["카카오뱅크", "케이뱅크", "토스뱅크", "핀크"], difficulty: 2 },
      { category: "증권사", words: ["미래에셋", "삼성증권", "NH투자증권", "키움증권"], difficulty: 3 },
      { category: "카드사", words: ["신한카드", "삼성카드", "현대카드", "롯데카드"], difficulty: 4 },
    ],
  },
  {
    id: 38,
    groups: [
      { category: "한국 치킨 조리법", words: ["후라이드", "양념", "간장", "파닭"], difficulty: 1 },
      { category: "한국 떡 종류", words: ["인절미", "가래떡", "시루떡", "화전"], difficulty: 2 },
      { category: "김치 종류", words: ["배추김치", "깍두기", "총각김치", "열무김치"], difficulty: 3 },
      { category: "한국 젓갈", words: ["새우젓", "오징어젓", "명란젓", "창란젓"], difficulty: 4 },
    ],
  },
  {
    id: 39,
    groups: [
      { category: "보드게임", words: ["체스", "바둑", "장기", "오목"], difficulty: 1 },
      { category: "카드게임", words: ["포커", "블랙잭", "고스톱", "UNO"], difficulty: 2 },
      { category: "인기 모바일 게임", words: ["리니지", "배틀그라운드", "발로란트", "로스트아크"], difficulty: 3 },
      { category: "게임 장르", words: ["RPG", "FPS", "MOBA", "어드벤처"], difficulty: 4 },
    ],
  },
  {
    id: 40,
    groups: [
      { category: "국산 화장품 브랜드", words: ["설화수", "후", "이니스프리", "에뛰드"], difficulty: 1 },
      { category: "색조 화장품 종류", words: ["파운데이션", "아이섀도", "블러셔", "립스틱"], difficulty: 2 },
      { category: "스킨케어 단계", words: ["토너", "에센스", "세럼", "크림"], difficulty: 3 },
      { category: "선케어 제품", words: ["선스틱", "선크림", "선쿠션", "선스프레이"], difficulty: 4 },
    ],
  },
  {
    id: 41,
    groups: [
      { category: "명품 패션 브랜드", words: ["샤넬", "루이비통", "에르메스", "구찌"], difficulty: 1 },
      { category: "스포츠 의류 브랜드", words: ["나이키", "아디다스", "뉴발란스", "컨버스"], difficulty: 2 },
      { category: "한국 패션 브랜드", words: ["MLB", "폴로", "닥스", "빈폴"], difficulty: 3 },
      { category: "아웃도어 브랜드", words: ["노스페이스", "블랙야크", "K2", "아이더"], difficulty: 4 },
    ],
  },
  {
    id: 42,
    groups: [
      { category: "태양계 행성", words: ["수성", "금성", "화성", "목성"], difficulty: 1 },
      { category: "별자리 (봄)", words: ["처녀자리", "사자자리", "천칭자리", "양자리"], difficulty: 2 },
      { category: "천문 현상", words: ["일식", "월식", "유성우", "오로라"], difficulty: 3 },
      { category: "우주 망원경", words: ["허블", "제임스웹", "케플러", "찬드라"], difficulty: 4 },
    ],
  },
  {
    id: 43,
    groups: [
      { category: "세계 7대 불가사의", words: ["피라미드", "만리장성", "마추픽추", "콜로세움"], difficulty: 1 },
      { category: "유럽 유명 건축물", words: ["에펠탑", "사그라다파밀리아", "빅벤", "파르테논"], difficulty: 2 },
      { category: "아시아 유명 건축물", words: ["타지마할", "부르즈칼리파", "페트로나스타워", "앙코르와트"], difficulty: 3 },
      { category: "한국 세계문화유산", words: ["해인사장경판전", "종묘", "창덕궁", "수원화성"], difficulty: 4 },
    ],
  },
  {
    id: 44,
    groups: [
      { category: "음악 장르 (서양)", words: ["팝", "재즈", "록", "클래식"], difficulty: 1 },
      { category: "한국 음악 장르", words: ["트로트", "판소리", "민요", "가요"], difficulty: 2 },
      { category: "전자음악 장르", words: ["EDM", "하우스", "테크노", "앰비언트"], difficulty: 3 },
      { category: "힙합 세부 장르", words: ["붐뱁", "트랩", "드릴", "로파이"], difficulty: 4 },
    ],
  },
  {
    id: 45,
    groups: [
      { category: "원소 기호 (비금속)", words: ["H", "O", "N", "C"], difficulty: 1 },
      { category: "원소 기호 (알칼리금속)", words: ["Li", "Na", "K", "Rb"], difficulty: 2 },
      { category: "원소 기호 (귀금속)", words: ["Au", "Ag", "Pt", "Pd"], difficulty: 3 },
      { category: "원소 기호 (희귀가스)", words: ["He", "Ne", "Ar", "Kr"], difficulty: 4 },
    ],
  },
  {
    id: 46,
    groups: [
      { category: "초등 교과목", words: ["국어", "수학", "바른생활", "즐거운생활"], difficulty: 1 },
      { category: "중학 과목", words: ["도덕", "역사", "기술가정", "정보"], difficulty: 2 },
      { category: "수능 필수 과목", words: ["국어영역", "수학영역", "탐구영역", "제2외국어"], difficulty: 3 },
      { category: "대학 교양 과목", words: ["글쓰기", "통계학", "심리학개론", "논리학"], difficulty: 4 },
    ],
  },
  {
    id: 47,
    groups: [
      { category: "우리말 색깔", words: ["하양", "까망", "빨강", "노랑"], difficulty: 1 },
      { category: "중간색 이름", words: ["연두", "하늘색", "보라", "주황"], difficulty: 2 },
      { category: "전통 색이름", words: ["쪽빛", "단청", "옥색", "분홍"], difficulty: 3 },
      { category: "빛 관련 색", words: ["무지개", "형광", "네온", "파스텔"], difficulty: 4 },
    ],
  },
  {
    id: 48,
    groups: [
      { category: "포유류 새끼 이름", words: ["강아지", "송아지", "망아지", "아기고양이"], difficulty: 1 },
      { category: "동물 울음소리", words: ["음매", "멍멍", "꽥꽥", "야옹"], difficulty: 2 },
      { category: "한국 천연기념물 동물", words: ["진돗개", "제주마", "반달가슴곰", "황새"], difficulty: 3 },
      { category: "멸종위기 동물", words: ["아무르표범", "수마트라호랑이", "자이언트판다", "북극곰"], difficulty: 4 },
    ],
  },
  {
    id: 49,
    groups: [
      { category: "단위 (길이)", words: ["미터", "킬로미터", "센티미터", "밀리미터"], difficulty: 1 },
      { category: "단위 (무게)", words: ["킬로그램", "그램", "톤", "파운드"], difficulty: 2 },
      { category: "단위 (시간)", words: ["초", "분", "시간", "일"], difficulty: 3 },
      { category: "단위 (데이터)", words: ["바이트", "킬로바이트", "메가바이트", "기가바이트"], difficulty: 4 },
    ],
  },
  {
    id: 50,
    groups: [
      { category: "한국 5대 궁궐", words: ["경복궁", "창덕궁", "창경궁", "경희궁"], difficulty: 1 },
      { category: "조선시대 관직 (문반)", words: ["영의정", "좌의정", "이조판서", "대사헌"], difficulty: 2 },
      { category: "조선시대 신분", words: ["양반", "중인", "상민", "천민"], difficulty: 3 },
      { category: "조선시대 형벌", words: ["태형", "장형", "도형", "유형"], difficulty: 4 },
    ],
  },
  {
    id: 51,
    groups: [
      { category: "한자어 가족 호칭", words: ["부", "모", "형", "제"], difficulty: 1 },
      { category: "순우리말 가족 호칭", words: ["아버지", "어머니", "오빠", "누나"], difficulty: 2 },
      { category: "처가 호칭", words: ["장인", "장모", "처남", "처형"], difficulty: 3 },
      { category: "시댁 호칭", words: ["시아버지", "시어머니", "시숙", "시누이"], difficulty: 4 },
    ],
  },
  {
    id: 52,
    groups: [
      { category: "세계 4대 문명", words: ["메소포타미아", "이집트", "인더스", "황하"], difficulty: 1 },
      { category: "고대 제국", words: ["로마제국", "몽골제국", "오스만제국", "한나라"], difficulty: 2 },
      { category: "세계대전 주요 국가 (연합국)", words: ["미국", "영국", "소련", "프랑스"], difficulty: 3 },
      { category: "냉전 시대 사건", words: ["쿠바미사일위기", "베트남전쟁", "한국전쟁", "베를린장벽"], difficulty: 4 },
    ],
  },
  {
    id: 53,
    groups: [
      { category: "물리학 법칙", words: ["관성의법칙", "만유인력의법칙", "에너지보존법칙", "상대성이론"], difficulty: 1 },
      { category: "화학 반응 종류", words: ["산화", "환원", "중화", "연소"], difficulty: 2 },
      { category: "생물 세포 구성요소", words: ["핵", "미토콘드리아", "리보솜", "세포막"], difficulty: 3 },
      { category: "지구과학 개념", words: ["판구조론", "지진파", "대류권", "자기권"], difficulty: 4 },
    ],
  },
  {
    id: 54,
    groups: [
      { category: "수학 도형 (2D)", words: ["삼각형", "사각형", "원", "오각형"], difficulty: 1 },
      { category: "수학 도형 (3D)", words: ["구", "정육면체", "원기둥", "사면체"], difficulty: 2 },
      { category: "수학 연산", words: ["덧셈", "뺄셈", "곱셈", "나눗셈"], difficulty: 3 },
      { category: "수학 개념", words: ["소수", "피보나치", "황금비", "무리수"], difficulty: 4 },
    ],
  },
  {
    id: 55,
    groups: [
      { category: "동화 속 주인공", words: ["신데렐라", "백설공주", "피노키오", "인어공주"], difficulty: 1 },
      { category: "한국 전래동화 주인공", words: ["흥부", "심청이", "콩쥐", "선녀"], difficulty: 2 },
      { category: "그리스 신화 영웅", words: ["헤라클레스", "아킬레우스", "오디세우스", "페르세우스"], difficulty: 3 },
      { category: "셰익스피어 작품 주인공", words: ["햄릿", "맥베스", "오셀로", "리어왕"], difficulty: 4 },
    ],
  },
  {
    id: 56,
    groups: [
      { category: "세계 음식 (이탈리아)", words: ["피자", "파스타", "리조또", "티라미수"], difficulty: 1 },
      { category: "세계 음식 (일본)", words: ["스시", "라멘", "우동", "덴푸라"], difficulty: 2 },
      { category: "세계 음식 (멕시코)", words: ["타코", "부리토", "엔칠라다", "과카몰레"], difficulty: 3 },
      { category: "세계 음식 (인도)", words: ["카레", "난", "탄두리치킨", "라씨"], difficulty: 4 },
    ],
  },
  {
    id: 57,
    groups: [
      { category: "세계 종교 경전", words: ["성경", "꾸란", "불경", "베다"], difficulty: 1 },
      { category: "불교 개념", words: ["열반", "윤회", "카르마", "보살"], difficulty: 2 },
      { category: "기독교 개념", words: ["삼위일체", "구원", "은혜", "성령"], difficulty: 3 },
      { category: "이슬람 5대 의무", words: ["샤하다", "살라트", "자카트", "라마단"], difficulty: 4 },
    ],
  },
  {
    id: 58,
    groups: [
      { category: "경제 용어 (기초)", words: ["GDP", "물가", "금리", "환율"], difficulty: 1 },
      { category: "투자 용어", words: ["주식", "채권", "ETF", "배당"], difficulty: 2 },
      { category: "부동산 용어", words: ["전세", "월세", "갭투자", "LTV"], difficulty: 3 },
      { category: "암호화폐 용어", words: ["비트코인", "이더리움", "DeFi", "NFT"], difficulty: 4 },
    ],
  },
  {
    id: 59,
    groups: [
      { category: "심리학 용어", words: ["트라우마", "애착", "번아웃", "리질리언스"], difficulty: 1 },
      { category: "방어기제", words: ["억압", "투사", "합리화", "승화"], difficulty: 2 },
      { category: "심리 실험", words: ["파블로프", "스탠퍼드감옥", "밀그램복종", "마시멜로"], difficulty: 3 },
      { category: "성격 유형 이론", words: ["MBTI", "에니어그램", "빅파이브", "DISC"], difficulty: 4 },
    ],
  },
  {
    id: 60,
    groups: [
      { category: "가전제품 (주방)", words: ["전자레인지", "에어프라이어", "밥솥", "믹서기"], difficulty: 1 },
      { category: "가전제품 (생활)", words: ["세탁기", "건조기", "청소기", "공기청정기"], difficulty: 2 },
      { category: "가전제품 (냉방/난방)", words: ["에어컨", "선풍기", "히터", "온풍기"], difficulty: 3 },
      { category: "가전제품 (엔터테인먼트)", words: ["TV", "프로젝터", "스피커", "게임기"], difficulty: 4 },
    ],
  },
  {
    id: 61,
    groups: [
      { category: "한국 프로야구 (KBO) 구단", words: ["두산베어스", "LG트윈스", "삼성라이온즈", "KIA타이거즈"], difficulty: 1 },
      { category: "한국 프로축구 (K리그) 구단", words: ["전북현대", "울산현대", "수원삼성", "FC서울"], difficulty: 2 },
      { category: "한국 프로농구 (KBL) 구단", words: ["서울SK", "부산KCC", "고양캐롯", "원주DB"], difficulty: 3 },
      { category: "한국 프로배구 구단", words: ["대한항공", "현대캐피탈", "KB손해보험", "우리카드"], difficulty: 4 },
    ],
  },
  {
    id: 62,
    groups: [
      { category: "유명 철학자 (고대)", words: ["소크라테스", "플라톤", "아리스토텔레스", "에피쿠로스"], difficulty: 1 },
      { category: "유명 철학자 (근대)", words: ["데카르트", "칸트", "헤겔", "니체"], difficulty: 2 },
      { category: "동양 사상가", words: ["공자", "노자", "맹자", "장자"], difficulty: 3 },
      { category: "한국 사상가", words: ["이황", "이이", "정약용", "최제우"], difficulty: 4 },
    ],
  },
  {
    id: 63,
    groups: [
      { category: "세계 유명 화가", words: ["레오나르도다빈치", "미켈란젤로", "렘브란트", "고흐"], difficulty: 1 },
      { category: "인상파 화가", words: ["모네", "드가", "르누아르", "피사로"], difficulty: 2 },
      { category: "현대미술 화가", words: ["피카소", "달리", "워홀", "폴록"], difficulty: 3 },
      { category: "한국 유명 화가", words: ["박수근", "이중섭", "김환기", "장욱진"], difficulty: 4 },
    ],
  },
  {
    id: 64,
    groups: [
      { category: "인터넷 신조어 (긍정)", words: ["레전드", "꿀잼", "갓생", "핵인싸"], difficulty: 1 },
      { category: "인터넷 신조어 (부정)", words: ["노잼", "현타", "빡침", "극혐"], difficulty: 2 },
      { category: "MZ 세대 줄임말", words: ["TMI", "JMT", "ㅇㅈ", "억텐"], difficulty: 3 },
      { category: "직장인 줄임말", words: ["칼퇴", "야근", "점메추", "회바회"], difficulty: 4 },
    ],
  },
  {
    id: 65,
    groups: [
      { category: "보석 (투명)", words: ["다이아몬드", "수정", "토파즈", "아쿠아마린"], difficulty: 1 },
      { category: "보석 (유색)", words: ["루비", "에메랄드", "사파이어", "자수정"], difficulty: 2 },
      { category: "유기 보석", words: ["진주", "산호", "호박", "조개껍데기"], difficulty: 3 },
      { category: "한국 전통 장신구", words: ["노리개", "비녀", "귀걸이", "반지"], difficulty: 4 },
    ],
  },
  {
    id: 66,
    groups: [
      { category: "한국 전통 술", words: ["막걸리", "소주", "청주", "동동주"], difficulty: 1 },
      { category: "세계 맥주 (나라)", words: ["기네스", "하이네켄", "버드와이저", "아사히"], difficulty: 2 },
      { category: "와인 종류", words: ["레드와인", "화이트와인", "로제와인", "샴페인"], difficulty: 3 },
      { category: "칵테일 종류", words: ["모히또", "마가리타", "코스모폴리탄", "올드패션드"], difficulty: 4 },
    ],
  },
  {
    id: 67,
    groups: [
      { category: "한국 사자성어 (성공)", words: ["일취월장", "마이동풍", "각고면려", "형설지공"], difficulty: 1 },
      { category: "한국 사자성어 (관계)", words: ["죽마고우", "막역지우", "문경지교", "관포지교"], difficulty: 2 },
      { category: "한국 사자성어 (상황)", words: ["설상가상", "엎친데덮친격", "전화위복", "새옹지마"], difficulty: 3 },
      { category: "한국 속담", words: ["가는말이고와야", "낫놓고기역", "원숭이도나무에서", "티끌모아태산"], difficulty: 4 },
    ],
  },
  {
    id: 68,
    groups: [
      { category: "대중교통 수단", words: ["버스", "지하철", "택시", "KTX"], difficulty: 1 },
      { category: "개인 이동 수단", words: ["자전거", "킥보드", "오토바이", "자동차"], difficulty: 2 },
      { category: "수상 교통수단", words: ["여객선", "크루즈", "유람선", "카페리"], difficulty: 3 },
      { category: "항공 관련 용어", words: ["이코노미", "비즈니스석", "수하물", "트랜짓"], difficulty: 4 },
    ],
  },
  {
    id: 69,
    groups: [
      { category: "직업 (크리에이터)", words: ["유튜버", "인플루언서", "스트리머", "웹툰작가"], difficulty: 1 },
      { category: "직업 (IT)", words: ["개발자", "디자이너", "데이터사이언티스트", "PM"], difficulty: 2 },
      { category: "직업 (금융)", words: ["펀드매니저", "애널리스트", "회계사", "보험설계사"], difficulty: 3 },
      { category: "직업 (공공)", words: ["소방관", "경찰관", "군인", "공무원"], difficulty: 4 },
    ],
  },
  {
    id: 70,
    groups: [
      { category: "날씨 예보 용어", words: ["맑음", "흐림", "강수확률", "미세먼지"], difficulty: 1 },
      { category: "기후 현상", words: ["엘니뇨", "라니냐", "열돔", "블로킹"], difficulty: 2 },
      { category: "자연재해", words: ["지진", "쓰나미", "화산폭발", "태풍"], difficulty: 3 },
      { category: "환경 문제", words: ["온난화", "탄소중립", "미세플라스틱", "오존층"], difficulty: 4 },
    ],
  },
  {
    id: 71,
    groups: [
      { category: "SNS 용어", words: ["팔로우", "좋아요", "댓글", "공유"], difficulty: 1 },
      { category: "유튜브 용어", words: ["구독", "알림설정", "쇼츠", "라이브"], difficulty: 2 },
      { category: "인스타그램 기능", words: ["스토리", "릴스", "하이라이트", "DM"], difficulty: 3 },
      { category: "커뮤니티 용어", words: ["게시글", "댓글", "대댓글", "추천"], difficulty: 4 },
    ],
  },
  {
    id: 72,
    groups: [
      { category: "건축 양식 (서양)", words: ["고딕", "바로크", "로마네스크", "모더니즘"], difficulty: 1 },
      { category: "한국 전통 건축 요소", words: ["기와", "처마", "단청", "주춧돌"], difficulty: 2 },
      { category: "인테리어 스타일", words: ["미니멀", "스칸디나비안", "빈티지", "인더스트리얼"], difficulty: 3 },
      { category: "건물 공간 용어", words: ["거실", "주방", "욕실", "서재"], difficulty: 4 },
    ],
  },
  {
    id: 73,
    groups: [
      { category: "한국 웹툰 플랫폼", words: ["네이버웹툰", "카카오웹툰", "레진코믹스", "탑툰"], difficulty: 1 },
      { category: "인기 웹툰 (로맨스)", words: ["여신강림", "유미의세포들", "사내맞선", "외모지상주의"], difficulty: 2 },
      { category: "인기 웹툰 (액션)", words: ["신의탑", "노블레스", "갓오브하이스쿨", "로어올림푸스"], difficulty: 3 },
      { category: "웹툰 용어", words: ["화수", "정주행", "단행본", "외전"], difficulty: 4 },
    ],
  },
  {
    id: 74,
    groups: [
      { category: "제주도 음식", words: ["흑돼지", "갈치조림", "해물뚝배기", "오메기떡"], difficulty: 1 },
      { category: "부산 음식", words: ["밀면", "돼지국밥", "씨앗호떡", "어묵"], difficulty: 2 },
      { category: "전주 음식", words: ["전주비빔밥", "콩나물국밥", "피순대", "모주"], difficulty: 3 },
      { category: "춘천 음식", words: ["닭갈비", "막국수", "감자전", "옥수수"], difficulty: 4 },
    ],
  },
  {
    id: 75,
    groups: [
      { category: "한국 유명 산사", words: ["불국사", "해인사", "통도사", "송광사"], difficulty: 1 },
      { category: "한국 유명 성당", words: ["명동성당", "전동성당", "약현성당", "죽림동성당"], difficulty: 2 },
      { category: "한국 유명 교회", words: ["여의도순복음교회", "사랑의교회", "온누리교회", "새문안교회"], difficulty: 3 },
      { category: "한국 유명 서원", words: ["도산서원", "소수서원", "병산서원", "옥산서원"], difficulty: 4 },
    ],
  },
  {
    id: 76,
    groups: [
      { category: "의성어 (동물)", words: ["꼬끼오", "야옹", "멍멍", "음매"], difficulty: 1 },
      { category: "의태어 (움직임)", words: ["아장아장", "폴짝폴짝", "휘청휘청", "살금살금"], difficulty: 2 },
      { category: "의성어 (자연)", words: ["쨍쨍", "우르릉", "쏴아", "쿵쿵"], difficulty: 3 },
      { category: "의태어 (모습)", words: ["반짝반짝", "흔들흔들", "구불구불", "삐죽삐죽"], difficulty: 4 },
    ],
  },
  {
    id: 77,
    groups: [
      { category: "커피 음료", words: ["아메리카노", "라떼", "카푸치노", "에스프레소"], difficulty: 1 },
      { category: "차 종류", words: ["녹차", "홍차", "보이차", "우롱차"], difficulty: 2 },
      { category: "여름 음료", words: ["아이스티", "레모네이드", "스무디", "에이드"], difficulty: 3 },
      { category: "건강 음료", words: ["홍삼", "유산균", "프로틴쉐이크", "콤부차"], difficulty: 4 },
    ],
  },
  {
    id: 78,
    groups: [
      { category: "한국 여자 테니스·골프 선수", words: ["박세리", "박인비", "고진영", "전인지"], difficulty: 1 },
      { category: "한국 올림픽 금메달리스트 (역도·레슬링)", words: ["전병관", "심권호", "장미란", "김일"], difficulty: 2 },
      { category: "한국 빙상 선수", words: ["김연아", "이상화", "차준환", "최민정"], difficulty: 3 },
      { category: "한국 육상·수영 선수", words: ["황영조", "박태환", "이봉주", "김서영"], difficulty: 4 },
    ],
  },
  {
    id: 79,
    groups: [
      { category: "공구 종류", words: ["드라이버", "렌치", "플라이어", "줄자"], difficulty: 1 },
      { category: "문구류", words: ["볼펜", "형광펜", "수정테이프", "스테이플러"], difficulty: 2 },
      { category: "미술 도구", words: ["연필", "수채물감", "스케치북", "팔레트"], difficulty: 3 },
      { category: "측정 도구", words: ["자", "각도기", "컴퍼스", "저울"], difficulty: 4 },
    ],
  },
  {
    id: 80,
    groups: [
      { category: "인체 기관 (뇌)", words: ["대뇌", "소뇌", "간뇌", "뇌줄기"], difficulty: 1 },
      { category: "근육 종류", words: ["심근", "골격근", "평활근", "횡격막"], difficulty: 2 },
      { category: "혈액 구성요소", words: ["적혈구", "백혈구", "혈소판", "혈장"], difficulty: 3 },
      { category: "뼈 종류", words: ["두개골", "척추", "갈비뼈", "골반"], difficulty: 4 },
    ],
  },
  {
    id: 81,
    groups: [
      { category: "노벨상 분야", words: ["물리학", "화학", "의학", "평화"], difficulty: 1 },
      { category: "한국인 노벨상 수상자 관련", words: ["김대중", "한강", "평화상", "문학상"], difficulty: 2 },
      { category: "필즈상 수상자 (국가)", words: ["미국", "프랑스", "영국", "러시아"], difficulty: 3 },
      { category: "세계적 과학상", words: ["노벨상", "튜링상", "필즈상", "프리츠커상"], difficulty: 4 },
    ],
  },
  {
    id: 82,
    groups: [
      { category: "한국 신문사", words: ["조선일보", "중앙일보", "동아일보", "한겨레"], difficulty: 1 },
      { category: "한국 방송사", words: ["KBS", "MBC", "SBS", "JTBC"], difficulty: 2 },
      { category: "한국 통신사", words: ["SK텔레콤", "KT", "LG유플러스", "알뜰폰"], difficulty: 3 },
      { category: "한국 IT 대기업", words: ["삼성전자", "SK하이닉스", "LG전자", "카카오"], difficulty: 4 },
    ],
  },
  {
    id: 83,
    groups: [
      { category: "건강 검진 항목", words: ["혈압", "혈당", "콜레스테롤", "체질량지수"], difficulty: 1 },
      { category: "약 종류", words: ["진통제", "항생제", "소화제", "수면제"], difficulty: 2 },
      { category: "한방 치료", words: ["침", "뜸", "부항", "한약"], difficulty: 3 },
      { category: "현대 의료 기기", words: ["MRI", "CT", "초음파", "내시경"], difficulty: 4 },
    ],
  },
  {
    id: 84,
    groups: [
      { category: "한국 재벌 그룹", words: ["삼성", "현대", "SK", "LG"], difficulty: 1 },
      { category: "한국 스타트업 유니콘", words: ["토스", "당근", "마켓컬리", "직방"], difficulty: 2 },
      { category: "한국 게임 회사", words: ["넥슨", "엔씨소프트", "넷마블", "크래프톤"], difficulty: 3 },
      { category: "한국 바이오 기업", words: ["셀트리온", "삼성바이오로직스", "한미약품", "유한양행"], difficulty: 4 },
    ],
  },
  {
    id: 85,
    groups: [
      { category: "악기 (한국 전통)", words: ["북", "장구", "꽹과리", "징"], difficulty: 1 },
      { category: "악기 (서양 오케스트라 현악)", words: ["바이올린", "비올라", "첼로", "콘트라베이스"], difficulty: 2 },
      { category: "악기 (밴드)", words: ["일렉기타", "베이스", "드럼", "키보드"], difficulty: 3 },
      { category: "악기 (월드뮤직)", words: ["디제리두", "카혼", "디저리두", "우쿨렐레"], difficulty: 4 },
    ],
  },
  {
    id: 86,
    groups: [
      { category: "한국 전통 문양", words: ["태극", "무궁화", "봉황", "거북"], difficulty: 1 },
      { category: "전통 색 조합 (단청)", words: ["청색", "적색", "황색", "녹색"], difficulty: 2 },
      { category: "한국 전통 공예 기법", words: ["자개", "옻칠", "금박", "조각"], difficulty: 3 },
      { category: "전통 문양 (기하)", words: ["격자", "능형", "뇌문", "파도"], difficulty: 4 },
    ],
  },
  {
    id: 87,
    groups: [
      { category: "한국 대표 관광지 (서울)", words: ["경복궁", "N서울타워", "인사동", "북촌한옥마을"], difficulty: 1 },
      { category: "한국 대표 관광지 (지방)", words: ["안동하회마을", "보성녹차밭", "순천만", "담양대나무숲"], difficulty: 2 },
      { category: "섬 여행지", words: ["제주도", "완도", "울릉도", "독도"], difficulty: 3 },
      { category: "한국 겨울 여행지", words: ["화천산천어축제", "태백산눈꽃축제", "대관령", "평창"], difficulty: 4 },
    ],
  },
  {
    id: 88,
    groups: [
      { category: "세계 명품 시계 브랜드", words: ["롤렉스", "오메가", "태그호이어", "파텍필립"], difficulty: 1 },
      { category: "한국 시계 브랜드", words: ["로만손", "오리엔트", "갤럭시워치", "G쇼크"], difficulty: 2 },
      { category: "시간 관련 어휘", words: ["새벽", "황혼", "정오", "자정"], difficulty: 3 },
      { category: "달력 관련 용어", words: ["음력", "양력", "절기", "윤달"], difficulty: 4 },
    ],
  },
  {
    id: 89,
    groups: [
      { category: "요가 자세", words: ["다운독", "코브라", "트리포즈", "아기자세"], difficulty: 1 },
      { category: "필라테스 동작", words: ["롤업", "플랭크", "브릿지", "사이드킥"], difficulty: 2 },
      { category: "헬스 운동 (상체)", words: ["벤치프레스", "숄더프레스", "풀업", "컬"], difficulty: 3 },
      { category: "헬스 운동 (하체)", words: ["스쿼트", "런지", "레그프레스", "데드리프트"], difficulty: 4 },
    ],
  },
  {
    id: 90,
    groups: [
      { category: "한국 유명 예능 MC", words: ["유재석", "강호동", "신동엽", "이경규"], difficulty: 1 },
      { category: "한국 코미디언", words: ["박명수", "정형돈", "노홍철", "길"], difficulty: 2 },
      { category: "한국 인기 유튜버", words: ["워크맨", "피식대학", "빠니보틀", "침착맨"], difficulty: 3 },
      { category: "한국 오디션 출신 스타", words: ["아이유", "박지민", "장범준", "악동뮤지션"], difficulty: 4 },
    ],
  },
  {
    id: 91,
    groups: [
      { category: "한국 국경일", words: ["삼일절", "광복절", "개천절", "한글날"], difficulty: 1 },
      { category: "한국 명절", words: ["설날", "추석", "단오", "정월대보름"], difficulty: 2 },
      { category: "24절기 (봄)", words: ["입춘", "우수", "경칩", "춘분"], difficulty: 3 },
      { category: "24절기 (여름)", words: ["입하", "소만", "망종", "하지"], difficulty: 4 },
    ],
  },
  {
    id: 92,
    groups: [
      { category: "반려동물 용품", words: ["사료", "리드줄", "집사발", "캣타워"], difficulty: 1 },
      { category: "반려동물 종류 (개)", words: ["말티즈", "포메라니안", "비숑프리제", "시베리안허스키"], difficulty: 2 },
      { category: "반려동물 종류 (고양이)", words: ["페르시안", "러시안블루", "스핑크스", "브리티시숏헤어"], difficulty: 3 },
      { category: "반려동물 관련 앱", words: ["포동", "핏펫", "petpermit", "어바웃펫"], difficulty: 4 },
    ],
  },
  {
    id: 93,
    groups: [
      { category: "한국 전통 놀이 도구", words: ["팽이", "연", "딱지", "구슬"], difficulty: 1 },
      { category: "추억의 장난감", words: ["타마고치", "레고", "공기", "요요"], difficulty: 2 },
      { category: "추억의 과자 (90년대)", words: ["달고나", "뽑기", "쫀드기", "아폴로"], difficulty: 3 },
      { category: "추억의 캐릭터", words: ["뽀로로", "타요", "로보카폴리", "시크릿쥬쥬"], difficulty: 4 },
    ],
  },
  {
    id: 94,
    groups: [
      { category: "스타벅스 음료", words: ["돌체라떼", "프라푸치노", "콜드브루", "자바칩"], difficulty: 1 },
      { category: "한국 디저트", words: ["팥빙수", "약과", "수제비", "호떡"], difficulty: 2 },
      { category: "빵 종류", words: ["소보로", "크림빵", "단팥빵", "슈크림"], difficulty: 3 },
      { category: "케이크 종류", words: ["치즈케이크", "티라미수", "마카롱", "에클레어"], difficulty: 4 },
    ],
  },
  {
    id: 95,
    groups: [
      { category: "한국 드라마 (2023~2024)", words: ["무빙", "마스크걸", "킹더랜드", "닥터슬럼프"], difficulty: 1 },
      { category: "넷플릭스 한국 예능", words: ["솔로지옥", "피지컬100", "흑백요리사", "데블스플랜"], difficulty: 2 },
      { category: "한국 영화 (2020년대)", words: ["헤어질결심", "브로커", "한산", "외계+인"], difficulty: 3 },
      { category: "한국 애니메이션", words: ["넛잡", "레드슈즈", "오버더문", "두더지"], difficulty: 4 },
    ],
  },
  {
    id: 96,
    groups: [
      { category: "패스트푸드 브랜드", words: ["맥도날드", "버거킹", "롯데리아", "KFC"], difficulty: 1 },
      { category: "한식 프랜차이즈", words: ["본죽", "한솥도시락", "미소야", "또래오래"], difficulty: 2 },
      { category: "편의점 디저트 (인기)", words: ["삼각김밥", "샌드위치", "컵라면", "핫바"], difficulty: 3 },
      { category: "배달 인기 메뉴", words: ["떡볶이", "치킨", "피자", "족발"], difficulty: 4 },
    ],
  },
  {
    id: 97,
    groups: [
      { category: "한국 대표 수출품", words: ["반도체", "자동차", "조선", "K-팝"], difficulty: 1 },
      { category: "한국 세계 1위 기술", words: ["OLED", "DRAM", "LNG선", "배터리"], difficulty: 2 },
      { category: "한국 스포츠 세계 1위 (역대)", words: ["양궁", "쇼트트랙", "태권도", "골프"], difficulty: 3 },
      { category: "한류 콘텐츠", words: ["K-드라마", "K-뷰티", "K-푸드", "K-웹툰"], difficulty: 4 },
    ],
  },
  {
    id: 98,
    groups: [
      { category: "숫자 관용표현", words: ["일석이조", "삼삼오오", "사면초가", "오리무중"], difficulty: 1 },
      { category: "동물 관용표현", words: ["개구리올챙이적", "호랑이굴에", "까마귀고기먹었나", "쥐도새도모르게"], difficulty: 2 },
      { category: "신체 관용표현", words: ["발을뻗고자다", "손발이맞다", "눈코뜰새없다", "귀를기울이다"], difficulty: 3 },
      { category: "색깔 관용표현", words: ["백지상태", "청천벽력", "홍일점", "흑역사"], difficulty: 4 },
    ],
  },
  {
    id: 99,
    groups: [
      { category: "2024 파리올림픽 한국 금메달 종목", words: ["양궁", "사격", "펜싱", "태권도"], difficulty: 1 },
      { category: "2024 파리올림픽 개최지 명소", words: ["에펠탑", "베르사유궁전", "노트르담", "루브르"], difficulty: 2 },
      { category: "올림픽 금지 약물", words: ["EPO", "성장호르몬", "스테로이드", "암페타민"], difficulty: 3 },
      { category: "올림픽 역대 최다 금메달 국가", words: ["미국", "소련", "중국", "영국"], difficulty: 4 },
    ],
  },
  {
    id: 100,
    groups: [
      { category: "분식 메뉴", words: ["떡볶이", "순대", "어묵", "튀김"], difficulty: 1 },
      { category: "한국 아이스크림 제품", words: ["메로나", "붕어싸만코", "월드콘", "설레임"], difficulty: 2 },
      { category: "한국 유명 지역 베이커리", words: ["성심당", "이성당", "태극당", "나폴레옹과자점"], difficulty: 3 },
      { category: "편의점 대표 즉석식품", words: ["핫바", "삼각김밥", "컵라면", "에그마요"], difficulty: 4 },
    ],
  },
  {
    id: 101,
    groups: [
      { category: "야구 포지션", words: ["투수", "포수", "유격수", "외야수"], difficulty: 1 },
      { category: "농구 포지션", words: ["포인트가드", "슈팅가드", "파워포워드", "센터"], difficulty: 2 },
      { category: "배구 포지션", words: ["세터", "레프트", "미들블로커", "리베로"], difficulty: 3 },
      { category: "축구 포지션", words: ["골키퍼", "센터백", "윙어", "스트라이커"], difficulty: 4 },
    ],
  },
  {
    id: 102,
    groups: [
      { category: "동남아시아 국가", words: ["태국", "베트남", "인도네시아", "필리핀"], difficulty: 1 },
      { category: "남미 국가", words: ["브라질", "아르헨티나", "칠레", "페루"], difficulty: 2 },
      { category: "북유럽 국가", words: ["노르웨이", "스웨덴", "덴마크", "핀란드"], difficulty: 3 },
      { category: "아프리카 동부 국가", words: ["케냐", "에티오피아", "탄자니아", "르완다"], difficulty: 4 },
    ],
  },
  {
    id: 103,
    groups: [
      { category: "유산소 운동", words: ["달리기", "자전거", "수영", "줄넘기"], difficulty: 1 },
      { category: "홈트레이닝 동작", words: ["플랭크", "스쿼트", "버피", "런지"], difficulty: 2 },
      { category: "익스트림 스포츠", words: ["스카이다이빙", "번지점프", "서핑", "암벽등반"], difficulty: 3 },
      { category: "재활 치료 방법", words: ["물리치료", "도수치료", "작업치료", "언어치료"], difficulty: 4 },
    ],
  },
  {
    id: 104,
    groups: [
      { category: "스마트폰 제조사", words: ["삼성", "애플", "샤오미", "구글"], difficulty: 1 },
      { category: "노트북 브랜드", words: ["맥북", "갤럭시북", "LG그램", "레노버"], difficulty: 2 },
      { category: "AI 챗봇 서비스", words: ["ChatGPT", "제미나이", "클로드", "코파일럿"], difficulty: 3 },
      { category: "반도체 회사", words: ["TSMC", "인텔", "삼성전자", "SK하이닉스"], difficulty: 4 },
    ],
  },
  {
    id: 105,
    groups: [
      { category: "일제강점기 주요 사건", words: ["3·1운동", "6·10만세운동", "광주학생운동", "윤봉길의거"], difficulty: 1 },
      { category: "6.25전쟁 주요 전투", words: ["인천상륙작전", "흥남철수", "낙동강전투", "장진호전투"], difficulty: 2 },
      { category: "고려시대 주요 사건", words: ["귀주대첩", "삼별초항쟁", "무신정변", "묘청의난"], difficulty: 3 },
      { category: "조선 건국 과정", words: ["위화도회군", "과전법", "한양천도", "경복궁창건"], difficulty: 4 },
    ],
  },
  {
    id: 106,
    groups: [
      { category: "한국 국립공원", words: ["설악산", "한라산", "지리산", "북한산"], difficulty: 1 },
      { category: "세계 유명 폭포", words: ["나이아가라", "이구아수", "빅토리아", "엔젤폭포"], difficulty: 2 },
      { category: "해저 지형", words: ["해구", "대륙붕", "해령", "심해평원"], difficulty: 3 },
      { category: "지질 구조", words: ["단층", "습곡", "절리", "부정합"], difficulty: 4 },
    ],
  },
  {
    id: 107,
    groups: [
      { category: "한국 영화 남자 배우", words: ["송강호", "최민식", "황정민", "이병헌"], difficulty: 1 },
      { category: "한국 영화 여자 배우", words: ["전도연", "김혜수", "손예진", "공효진"], difficulty: 2 },
      { category: "한국 드라마 남자 배우", words: ["이준기", "현빈", "박보검", "김수현"], difficulty: 3 },
      { category: "한국 드라마 여자 배우", words: ["박신혜", "송혜교", "김지원", "김태리"], difficulty: 4 },
    ],
  },
  {
    id: 108,
    groups: [
      { category: "트로트 가수", words: ["임영웅", "이찬원", "영탁", "송가인"], difficulty: 1 },
      { category: "인디 뮤지션", words: ["잔나비", "혁오", "10cm", "볼빨간사춘기"], difficulty: 2 },
      { category: "힙합 아티스트", words: ["지코", "빈지노", "기리보이", "염따"], difficulty: 3 },
      { category: "재즈·소울 아티스트", words: ["나윤선", "정인", "나얼", "휘성"], difficulty: 4 },
    ],
  },
  {
    id: 109,
    groups: [
      { category: "카카오프렌즈 캐릭터", words: ["라이언", "어피치", "콘", "무지"], difficulty: 1 },
      { category: "뽀롱뽀롱 뽀로로 등장인물", words: ["뽀로로", "크롱", "루피", "에디"], difficulty: 2 },
      { category: "라인프렌즈 캐릭터", words: ["브라운", "코니", "샐리", "레너드"], difficulty: 3 },
      { category: "메이플스토리 직업군", words: ["전사", "마법사", "궁수", "도적"], difficulty: 4 },
    ],
  },
  {
    id: 110,
    groups: [
      { category: "한국 전통 악기", words: ["가야금", "거문고", "해금", "대금"], difficulty: 1 },
      { category: "오케스트라 현악기", words: ["바이올린", "비올라", "첼로", "콘트라베이스"], difficulty: 2 },
      { category: "금관악기", words: ["트럼펫", "트롬본", "호른", "튜바"], difficulty: 3 },
      { category: "리듬을 만드는 타악기", words: ["팀파니", "실로폰", "마림바", "캐스터네츠"], difficulty: 4 },
    ],
  },
  {
    id: 111,
    groups: [
      { category: "아침 식사 메뉴", words: ["토스트", "시리얼", "샌드위치", "오믈렛"], difficulty: 1 },
      { category: "분식집 메뉴", words: ["떡볶이", "김밥", "순대", "튀김"], difficulty: 2 },
      { category: "중식당 대표 메뉴", words: ["탕수육", "마파두부", "팔보채", "유산슬"], difficulty: 3 },
      { category: "이탈리아 파스타 종류", words: ["스파게티", "펜네", "라자냐", "라비올리"], difficulty: 4 },
    ],
  },
  {
    id: 112,
    groups: [
      { category: "도서관 공간", words: ["열람실", "자료실", "서고", "대출실"], difficulty: 1 },
      { category: "학교 공간", words: ["교실", "운동장", "과학실", "음악실"], difficulty: 2 },
      { category: "병원 진료과", words: ["내과", "외과", "소아과", "정형외과"], difficulty: 3 },
      { category: "법원 관련 직업", words: ["판사", "검사", "변호사", "법원서기"], difficulty: 4 },
    ],
  },
  {
    id: 113,
    groups: [
      { category: "봄에 피는 꽃", words: ["튤립", "프리지아", "라일락", "철쭉"], difficulty: 1 },
      { category: "여름 과일", words: ["수박", "복숭아", "참외", "자두"], difficulty: 2 },
      { category: "가을에 수확하는 곡식", words: ["벼", "보리", "조", "수수"], difficulty: 3 },
      { category: "겨울 스포츠 종목", words: ["스키", "스노보드", "컬링", "아이스하키"], difficulty: 4 },
    ],
  },
  {
    id: 114,
    groups: [
      { category: "교통 표지판 모양", words: ["삼각형", "원형", "사각형", "오각형"], difficulty: 1 },
      { category: "지도에서 쓰는 방향", words: ["동쪽", "서쪽", "남쪽", "북쪽"], difficulty: 2 },
      { category: "나침반의 중간 방향", words: ["북동쪽", "남동쪽", "남서쪽", "북서쪽"], difficulty: 3 },
      { category: "지도 축척 표현", words: ["축척자", "거리표", "방위표", "범례"], difficulty: 4 },
    ],
  },
  {
    id: 115,
    groups: [
      { category: "주방 조리도구", words: ["프라이팬", "냄비", "국자", "뒤집개"], difficulty: 1 },
      { category: "문구점 필기구", words: ["연필", "볼펜", "형광펜", "샤프"], difficulty: 2 },
      { category: "공구함 도구", words: ["망치", "드라이버", "펜치", "렌치"], difficulty: 3 },
      { category: "재봉에 쓰는 도구", words: ["바늘", "실뜯개", "줄자", "시침핀"], difficulty: 4 },
    ],
  },
  {
    id: 116,
    groups: [
      { category: "바다에서 만나는 생물", words: ["고래", "돌고래", "문어", "해파리"], difficulty: 1 },
      { category: "열대 우림 동물", words: ["재규어", "나무늘보", "큰부리새", "아나콘다"], difficulty: 2 },
      { category: "사막에 사는 동물", words: ["낙타", "미어캣", "전갈", "사막여우"], difficulty: 3 },
      { category: "극지방 동물", words: ["북극곰", "펭귄", "바다표범", "바다코끼리"], difficulty: 4 },
    ],
  },
  {
    id: 117,
    groups: [
      { category: "휴대전화 기본 기능", words: ["통화", "문자", "카메라", "알람"], difficulty: 1 },
      { category: "사진 촬영 구도", words: ["클로즈업", "롱숏", "버드아이뷰", "로우앵글"], difficulty: 2 },
      { category: "영상 편집 용어", words: ["컷", "페이드", "자막", "트랜지션"], difficulty: 3 },
      { category: "디지털 이미지 파일 형식", words: ["JPEG", "PNG", "GIF", "TIFF"], difficulty: 4 },
    ],
  },
  {
    id: 118,
    groups: [
      { category: "한국의 전통 명절", words: ["설날", "추석", "단오", "정월대보름"], difficulty: 1 },
      { category: "명절에 먹는 음식", words: ["떡국", "송편", "약밥", "전"], difficulty: 2 },
      { category: "전통 놀이", words: ["윷놀이", "제기차기", "널뛰기", "강강술래"], difficulty: 3 },
      { category: "세시풍속 도구", words: ["복조리", "부럼", "달집", "연"], difficulty: 4 },
    ],
  },
  {
    id: 119,
    groups: [
      { category: "비 오는 날 필요한 것", words: ["우산", "장화", "우비", "방수커버"], difficulty: 1 },
      { category: "캠핑 준비물", words: ["텐트", "침낭", "랜턴", "버너"], difficulty: 2 },
      { category: "해외여행 서류", words: ["여권", "비자", "탑승권", "여행자보험증서"], difficulty: 3 },
      { category: "등산 안전 장비", words: ["등산화", "스틱", "헤드랜턴", "구급낭"], difficulty: 4 },
    ],
  },
  {
    id: 120,
    groups: [
      { category: "한국의 궁궐", words: ["경복궁", "창덕궁", "덕수궁", "창경궁"], difficulty: 1 },
      { category: "세계의 고대 문명", words: ["이집트", "메소포타미아", "인더스", "황허"], difficulty: 2 },
      { category: "르네상스 화가", words: ["레오나르도다빈치", "미켈란젤로", "라파엘로", "보티첼리"], difficulty: 3 },
      { category: "인상주의 화가", words: ["모네", "르누아르", "드가", "피사로"], difficulty: 4 },
    ],
  },
  {
    id: 121,
    groups: [
      { category: "편의점에서 살 수 있는 음료", words: ["생수", "커피", "탄산음료", "이온음료"], difficulty: 1 },
      { category: "카페 메뉴", words: ["아메리카노", "카페라테", "카푸치노", "에스프레소"], difficulty: 2 },
      { category: "차의 종류", words: ["녹차", "홍차", "우롱차", "보이차"], difficulty: 3 },
      { category: "칵테일 베이스 술", words: ["럼", "진", "보드카", "데킬라"], difficulty: 4 },
    ],
  },
  {
    id: 122,
    groups: [
      { category: "집 안의 거실 가구", words: ["소파", "탁자", "TV장", "책장"], difficulty: 1 },
      { category: "침실 침구류", words: ["이불", "베개", "매트리스", "담요"], difficulty: 2 },
      { category: "욕실 용품", words: ["샴푸", "비누", "수건", "칫솔"], difficulty: 3 },
      { category: "세탁 표시 기호", words: ["물세탁", "표백", "건조", "다림질"], difficulty: 4 },
    ],
  },
  {
    id: 123,
    groups: [
      { category: "육상 경기 종목", words: ["달리기", "높이뛰기", "멀리뛰기", "창던지기"], difficulty: 1 },
      { category: "수영 영법", words: ["자유형", "배영", "평영", "접영"], difficulty: 2 },
      { category: "체조 종목", words: ["마루운동", "안마", "링", "철봉"], difficulty: 3 },
      { category: "펜싱 공격 동작", words: ["플레슈", "팡트", "앙가르드", "리포스트"], difficulty: 4 },
    ],
  },
  {
    id: 124,
    groups: [
      { category: "컴퓨터 입력 장치", words: ["키보드", "마우스", "마이크", "웹캠"], difficulty: 1 },
      { category: "인터넷 연결 장비", words: ["공유기", "모뎀", "허브", "중계기"], difficulty: 2 },
      { category: "프로그래밍 언어", words: ["파이썬", "자바", "루비", "코틀린"], difficulty: 3 },
      { category: "소프트웨어 버전 관리 용어", words: ["커밋", "브랜치", "머지", "리베이스"], difficulty: 4 },
    ],
  },
  {
    id: 125,
    groups: [
      { category: "서울의 한강 다리", words: ["반포대교", "마포대교", "잠실대교", "성수대교"], difficulty: 1 },
      { category: "부산의 관광 명소", words: ["해운대", "광안리", "감천문화마을", "태종대"], difficulty: 2 },
      { category: "제주의 자연 명소", words: ["성산일출봉", "만장굴", "주상절리", "한라산"], difficulty: 3 },
      { category: "전주의 전통 명소", words: ["전주한옥마을", "경기전", "전동성당", "오목대"], difficulty: 4 },
    ],
  },
  {
    id: 126,
    groups: [
      { category: "하늘에서 볼 수 있는 것", words: ["구름", "해", "달", "별"], difficulty: 1 },
      { category: "기상 현상", words: ["번개", "천둥", "무지개", "안개"], difficulty: 2 },
      { category: "태양계 행성", words: ["수성", "금성", "화성", "목성"], difficulty: 3 },
      { category: "우주 탐사 장비", words: ["로버", "우주망원경", "착륙선", "탐사선"], difficulty: 4 },
    ],
  },
  {
    id: 127,
    groups: [
      { category: "학교에서 쓰는 시험 유형", words: ["객관식", "주관식", "서술형", "논술형"], difficulty: 1 },
      { category: "글의 구성 요소", words: ["제목", "문단", "문장", "어휘"], difficulty: 2 },
      { category: "문학 장르", words: ["소설", "시", "희곡", "수필"], difficulty: 3 },
      { category: "수사법", words: ["은유법", "직유법", "반어법", "의인법"], difficulty: 4 },
    ],
  },
  {
    id: 128,
    groups: [
      { category: "겨울철 간식", words: ["호떡", "붕어빵", "군고구마", "어묵"], difficulty: 1 },
      { category: "야시장 음식", words: ["닭꼬치", "타코야키", "핫도그", "회오리감자"], difficulty: 2 },
      { category: "발효 식품", words: ["김치", "된장", "고추장", "청국장"], difficulty: 3 },
      { category: "세계의 치즈", words: ["모차렐라", "체더", "브리", "고르곤졸라"], difficulty: 4 },
    ],
  },
  {
    id: 129,
    groups: [
      { category: "아침에 하는 일", words: ["세수", "양치", "식사", "출근"], difficulty: 1 },
      { category: "주말 여가 활동", words: ["독서", "등산", "영화감상", "쇼핑"], difficulty: 2 },
      { category: "생일 파티 준비물", words: ["케이크", "초", "풍선", "선물"], difficulty: 3 },
      { category: "이사할 때 필요한 것", words: ["상자", "테이프", "완충재", "사다리차"], difficulty: 4 },
    ],
  },
  {
    id: 130,
    groups: [
      { category: "원예용 토양 자재", words: ["배양토", "퇴비", "펄라이트", "마사토"], difficulty: 1 },
      { category: "정원 손도구", words: ["모종삽", "전지가위", "갈퀴", "호미"], difficulty: 2 },
      { category: "분갈이 용품", words: ["화분", "화분받침", "배수망", "깔망"], difficulty: 3 },
      { category: "텃밭에서 기르는 채소", words: ["애호박", "열무", "쑥갓", "근대"], difficulty: 4 },
    ],
  },
  {
    id: 131,
    groups: [
      { category: "영화 촬영 장비", words: ["시네마카메라", "삼각대", "조명기", "붐마이크"], difficulty: 1 },
      { category: "영화 제작 직군", words: ["감독", "각본가", "촬영감독", "미술감독"], difficulty: 2 },
      { category: "극장 상영 시설", words: ["스크린", "영사기", "객석", "매표소"], difficulty: 3 },
      { category: "영화 장르", words: ["애니메이션", "다큐멘터리", "뮤지컬", "전쟁영화"], difficulty: 4 },
    ],
  },
  {
    id: 132,
    groups: [
      { category: "공항 출국 절차", words: ["체크인", "수하물위탁", "보안검색", "출국심사"], difficulty: 1 },
      { category: "공항 주요 시설", words: ["활주로", "탑승구", "관제탑", "수하물벨트"], difficulty: 2 },
      { category: "조종석 계기", words: ["고도계", "속도계", "나침반", "연료계"], difficulty: 3 },
      { category: "항공기 날개 부품", words: ["에일러론", "플랩", "슬랫", "윙렛"], difficulty: 4 },
    ],
  },
  {
    id: 133,
    groups: [
      { category: "재활용 분리배출 품목", words: ["종이류", "플라스틱", "캔류", "유리병"], difficulty: 1 },
      { category: "환경오염 종류", words: ["대기오염", "수질오염", "토양오염", "소음공해"], difficulty: 2 },
      { category: "재생 가능 에너지원", words: ["태양광", "풍력", "수력", "지열"], difficulty: 3 },
      { category: "먹이사슬 역할", words: ["생산자", "초식동물", "육식동물", "분해자"], difficulty: 4 },
    ],
  },
  {
    id: 134,
    groups: [
      { category: "상의 종류", words: ["셔츠", "블라우스", "니트", "후드티"], difficulty: 1 },
      { category: "하의 종류", words: ["청바지", "슬랙스", "치마", "반바지"], difficulty: 2 },
      { category: "신발 종류", words: ["운동화", "구두", "샌들", "부츠"], difficulty: 3 },
      { category: "패션 액세서리", words: ["모자", "목걸이", "브로치", "팔찌"], difficulty: 4 },
    ],
  },
  {
    id: 135,
    groups: [
      { category: "문서 편집 기본 기능", words: ["복사", "붙여넣기", "저장", "인쇄"], difficulty: 1 },
      { category: "회의실 장비", words: ["전자칠판", "화이트보드", "레이저포인터", "화상회의카메라"], difficulty: 2 },
      { category: "사무용 가구", words: ["책상", "의자", "캐비닛", "파티션"], difficulty: 3 },
      { category: "회사 조직 부서", words: ["인사팀", "재무팀", "마케팅팀", "개발팀"], difficulty: 4 },
    ],
  },
  {
    id: 136,
    groups: [
      { category: "제빵 도구", words: ["거품기", "반죽밀대", "계량컵", "오븐장갑"], difficulty: 1 },
      { category: "유럽 빵 종류", words: ["식빵", "바게트", "크루아상", "베이글"], difficulty: 2 },
      { category: "서양 디저트", words: ["판나코타", "밀푀유", "푸딩", "브라우니"], difficulty: 3 },
      { category: "제과 장식 재료", words: ["스프링클", "아이싱", "초콜릿칩", "건과일"], difficulty: 4 },
    ],
  },
  {
    id: 137,
    groups: [
      { category: "치과 진료 도구", words: ["치과거울", "탐침", "핀셋", "석션기"], difficulty: 1 },
      { category: "구강 관리 용품", words: ["치실", "가글", "혀클리너", "치간칫솔"], difficulty: 2 },
      { category: "치아 교정 장치", words: ["브라켓", "와이어", "고무줄", "유지장치"], difficulty: 3 },
      { category: "치과 치료", words: ["스케일링", "충치치료", "신경치료", "발치"], difficulty: 4 },
    ],
  },
  {
    id: 138,
    groups: [
      { category: "꽃의 구성 부분", words: ["꽃잎", "꽃받침", "수술", "암술"], difficulty: 1 },
      { category: "나무의 구성 부분", words: ["나무껍질", "줄기", "뿌리", "나이테"], difficulty: 2 },
      { category: "가을에 맺는 열매", words: ["밤", "도토리", "은행", "감"], difficulty: 3 },
      { category: "향신료", words: ["계피", "후추", "정향", "육두구"], difficulty: 4 },
    ],
  },
  {
    id: 139,
    groups: [
      { category: "세계의 사막", words: ["사하라", "고비", "아타카마", "칼라하리"], difficulty: 1 },
      { category: "세계의 주요 운하", words: ["수에즈", "파나마", "킬", "코린트"], difficulty: 2 },
      { category: "활화산", words: ["마우나로아", "에트나", "크라카타우", "메라피"], difficulty: 3 },
      { category: "세계의 큰 호수", words: ["바이칼호", "빅토리아호", "슈피리어호", "탕가니카호"], difficulty: 4 },
    ],
  },
  {
    id: 140,
    groups: [
      { category: "자동차 계기판 경고등", words: ["엔진경고등", "배터리경고등", "브레이크경고등", "에어백경고등"], difficulty: 1 },
      { category: "자동차 연료", words: ["휘발유", "경유", "LPG", "수소"], difficulty: 2 },
      { category: "자동차 외장 부위", words: ["범퍼", "보닛", "트렁크", "사이드미러"], difficulty: 3 },
      { category: "운전면허 기능시험 항목", words: ["경사로", "좌회전", "우회전", "평행주차"], difficulty: 4 },
    ],
  },
  {
    id: 141,
    groups: [
      { category: "식품 보존 방법", words: ["냉장", "냉동", "훈연", "염장"], difficulty: 1 },
      { category: "곡물 종류", words: ["기장", "메밀", "율무", "퀴노아"], difficulty: 2 },
      { category: "견과류", words: ["아몬드", "호두", "캐슈너트", "피스타치오"], difficulty: 3 },
      { category: "버섯 종류", words: ["표고버섯", "느타리버섯", "팽이버섯", "새송이버섯"], difficulty: 4 },
    ],
  },
  {
    id: 142,
    groups: [
      { category: "음표 길이", words: ["온음표", "2분음표", "4분음표", "8분음표"], difficulty: 1 },
      { category: "셈여림표", words: ["피아니시모", "포르티시모", "메조피아노", "메조포르테"], difficulty: 2 },
      { category: "음악 빠르기말", words: ["라르고", "안단테", "알레그로", "프레스토"], difficulty: 3 },
      { category: "음악 연주 형태", words: ["독주", "중주", "합주", "합창"], difficulty: 4 },
    ],
  },
  {
    id: 143,
    groups: [
      { category: "회화 재료", words: ["과슈", "템페라", "먹", "목탄"], difficulty: 1 },
      { category: "조각 재료", words: ["대리석", "청동", "목재", "점토"], difficulty: 2 },
      { category: "한국 회화 장르", words: ["산수화", "풍속화", "문인화", "민화"], difficulty: 3 },
      { category: "판화 기법", words: ["목판화", "동판화", "석판화", "실크스크린"], difficulty: 4 },
    ],
  },
  {
    id: 144,
    groups: [
      { category: "한옥의 구조", words: ["대청마루", "온돌", "기둥", "사랑채"], difficulty: 1 },
      { category: "한국 전통 가구", words: ["소반", "반닫이", "장롱", "문갑"], difficulty: 2 },
      { category: "전통 혼례 복식", words: ["족두리", "원삼", "사모관대", "연지곤지"], difficulty: 3 },
      { category: "한국 전통 무예", words: ["택견", "씨름", "궁술", "검술"], difficulty: 4 },
    ],
  },
  {
    id: 145,
    groups: [
      { category: "응급처치 용품", words: ["붕대", "소독약", "거즈", "반창고"], difficulty: 1 },
      { category: "화재 예방 설비", words: ["스프링클러", "화재경보기", "피난유도등", "방화문"], difficulty: 2 },
      { category: "소방관 보호 장비", words: ["소방헬멧", "방화복", "공기호흡기", "안전장갑"], difficulty: 3 },
      { category: "해상 구조 장비", words: ["구명조끼", "구명환", "구조로프", "조난신호탄"], difficulty: 4 },
    ],
  },
  {
    id: 146,
    groups: [
      { category: "한글 자음", words: ["ㄱ", "ㄴ", "ㄷ", "ㄹ"], difficulty: 1 },
      { category: "한글 모음", words: ["ㅏ", "ㅑ", "ㅓ", "ㅕ"], difficulty: 2 },
      { category: "문장 성분", words: ["주어", "서술어", "목적어", "보어"], difficulty: 3 },
      { category: "품사", words: ["명사", "동사", "형용사", "부사"], difficulty: 4 },
    ],
  },
  {
    id: 147,
    groups: [
      { category: "생활 가전제품", words: ["로봇청소기", "제습기", "의류관리기", "음식물처리기"], difficulty: 1 },
      { category: "욕실 배관 설비", words: ["배수구", "수도꼭지", "샤워기", "세면대"], difficulty: 2 },
      { category: "창문 주변 용품", words: ["방충망", "커튼", "블라인드", "창틀"], difficulty: 3 },
      { category: "청소 도구", words: ["빗자루", "쓰레받기", "걸레", "먼지떨이"], difficulty: 4 },
    ],
  },
  {
    id: 148,
    groups: [
      { category: "교량 구조물", words: ["교각", "교대", "난간", "상판"], difficulty: 1 },
      { category: "건설 현장 장비", words: ["굴착기", "불도저", "크레인", "레미콘"], difficulty: 2 },
      { category: "건축 도면 종류", words: ["평면도", "입면도", "단면도", "배치도"], difficulty: 3 },
      { category: "주택 형태", words: ["아파트", "단독주택", "연립주택", "타운하우스"], difficulty: 4 },
    ],
  },
  {
    id: 149,
    groups: [
      { category: "체스 기물", words: ["킹", "퀸", "룩", "비숍"], difficulty: 1 },
      { category: "바둑 기본 용어", words: ["흑돌", "백돌", "집", "패"], difficulty: 2 },
      { category: "윷놀이 말 결과", words: ["도", "개", "걸", "윷"], difficulty: 3 },
      { category: "화투 패 종류", words: ["광", "열끗", "띠", "피"], difficulty: 4 },
    ],
  },
  {
    id: 150,
    groups: [
      { category: "우편물 주소 표기 요소", words: ["수신인", "우편번호", "도로명주소", "보내는사람"], difficulty: 1 },
      { category: "택배 포장 완충재", words: ["에어캡", "종이완충재", "스티로폼칩", "완충지"], difficulty: 2 },
      { category: "국내외 우편 서비스", words: ["일반우편", "등기우편", "소포우편", "국제특급우편"], difficulty: 3 },
      { category: "배송 조회 단계", words: ["접수", "집화", "배달중", "배달완료"], difficulty: 4 },
    ],
  },
  {
    id: 151,
    groups: [
      { category: "도서관 자료 유형", words: ["그림책", "정기간행물", "전자책", "참고도서"], difficulty: 1 },
      { category: "책의 물리적 구성", words: ["표지", "책등", "목차", "색인"], difficulty: 2 },
      { category: "도서관 이용 공간", words: ["어린이자료실", "디지털열람실", "보존서고", "북카페"], difficulty: 3 },
      { category: "책 보수 도구", words: ["보수테이프", "책풀", "뼈폴더", "재단칼"], difficulty: 4 },
    ],
  },
  {
    id: 152,
    groups: [
      { category: "바이올린 구성 부품", words: ["현", "지판", "활", "조율못"], difficulty: 1 },
      { category: "타악기 종류", words: ["글로켄슈필", "트라이앵글", "탬버린", "우드블록"], difficulty: 2 },
      { category: "합창 성부", words: ["소프라노", "알토", "테너", "바리톤"], difficulty: 3 },
      { category: "음악 감상 장비", words: ["헤드폰", "이어폰", "앰프", "턴테이블"], difficulty: 4 },
    ],
  },
  {
    id: 153,
    groups: [
      { category: "미술관 전시 안내물", words: ["캡션", "도록", "오디오가이드", "동선안내도"], difficulty: 1 },
      { category: "미술품 보존 환경", words: ["온도", "습도", "조도", "자외선"], difficulty: 2 },
      { category: "전시 관람 예절", words: ["만지지않기", "플래시금지", "정숙", "안전거리"], difficulty: 3 },
      { category: "조각 제작 기법", words: ["석조", "소조", "주조", "조립"], difficulty: 4 },
    ],
  },
  {
    id: 154,
    groups: [
      { category: "커피 추출 기구", words: ["드리퍼", "프렌치프레스", "모카포트", "에스프레소머신"], difficulty: 1 },
      { category: "커피 원두 가공 방식", words: ["워시드", "내추럴", "허니", "무산소발효"], difficulty: 2 },
      { category: "차 우림 도구", words: ["티포트", "찻잔", "차거름망", "차호"], difficulty: 3 },
      { category: "디카페인 커피 제조법", words: ["스위스워터", "이산화탄소추출", "용매추출", "물추출"], difficulty: 4 },
    ],
  },
  {
    id: 155,
    groups: [
      { category: "자전거 조작 부품", words: ["핸들바", "페달", "변속기", "브레이크레버"], difficulty: 1 },
      { category: "자전거 안전 장비", words: ["헬멧", "전조등", "후미등", "반사판"], difficulty: 2 },
      { category: "자전거 정비 도구", words: ["육각렌치", "체인오일", "펑크패치", "타이어레버"], difficulty: 3 },
      { category: "자전거 이용 시설", words: ["자전거전용도로", "자전거보행자겸용도로", "자전거횡단도", "자전거주차장"], difficulty: 4 },
    ],
  },
  {
    id: 156,
    groups: [
      { category: "수족관 사육 장비", words: ["여과기", "산소발생기", "수온계", "조명등"], difficulty: 1 },
      { category: "수족관 관람 구역", words: ["열대어수조", "해저터널", "펭귄관", "해파리관"], difficulty: 2 },
      { category: "해양 생물 먹이", words: ["플랑크톤", "크릴", "해조류", "조개"], difficulty: 3 },
      { category: "산호초 생태계 구성원", words: ["해면", "흰동가리", "말미잘", "성게"], difficulty: 4 },
    ],
  },
  {
    id: 157,
    groups: [
      { category: "우주복 구성 장비", words: ["바이저", "생명유지장치", "우주장갑", "통신장치"], difficulty: 1 },
      { category: "로켓 발사 단계", words: ["점화", "1단분리", "2단분리", "위성분리"], difficulty: 2 },
      { category: "인공위성 임무", words: ["통신", "지구관측", "기상관측", "위치측정"], difficulty: 3 },
      { category: "국제우주정거장 생활 시설", words: ["수면공간", "식사공간", "운동공간", "실험공간"], difficulty: 4 },
    ],
  },
  {
    id: 158,
    groups: [
      { category: "신문 기사 구성 요소", words: ["헤드라인", "리드문", "본문", "사진설명"], difficulty: 1 },
      { category: "신문 편집 직무", words: ["취재기자", "사진기자", "편집기자", "논설위원"], difficulty: 2 },
      { category: "신문 인쇄 공정", words: ["제판", "윤전", "접지", "재단"], difficulty: 3 },
      { category: "언론 보도 형식", words: ["스트레이트기사", "해설기사", "기획기사", "인터뷰기사"], difficulty: 4 },
    ],
  },
  {
    id: 159,
    groups: [
      { category: "꽃꽂이 도구", words: ["꽃가위", "플로럴폼", "플로럴와이어", "플로럴테이프"], difficulty: 1 },
      { category: "절화 관리 방법", words: ["줄기절단", "물올림", "잎제거", "물갈이"], difficulty: 2 },
      { category: "꽃다발 포장 재료", words: ["포장지", "리본", "부직포", "보냉팩"], difficulty: 3 },
      { category: "화훼 장식 형태", words: ["센터피스", "부케", "리스", "코사지"], difficulty: 4 },
    ],
  },
  {
    id: 160,
    groups: [
      { category: "캠핑장 설치 장비", words: ["돔텐트", "헥사타프", "알루미늄폴", "단조팩"], difficulty: 1 },
      { category: "캠핑 취사 도구", words: ["코펠", "휴대용버너", "조리집게", "캠핑도마"], difficulty: 2 },
      { category: "캠핑 침구", words: ["침낭라이너", "자충매트", "캠핑필로우", "모포"], difficulty: 3 },
      { category: "캠핑장 이용 수칙", words: ["소등시간", "분리배출", "정숙시간", "화기주의"], difficulty: 4 },
    ],
  },
  {
    id: 161,
    groups: [
      { category: "자동차 엔진오일 관리 용품", words: ["엔진오일", "오일필터", "오일팬", "오일게이지"], difficulty: 1 },
      { category: "자동차 타이어 부위", words: ["트레드", "사이드월", "림", "밸브"], difficulty: 2 },
      { category: "자동차 배터리 구성품", words: ["양극판", "음극판", "전해액", "단자"], difficulty: 3 },
      { category: "자동차 세차 용품", words: ["카샴푸", "차량용왁스", "유리세정제", "타이어광택제"], difficulty: 4 },
    ],
  },
  {
    id: 162,
    groups: [
      { category: "무대 조명 장비", words: ["스포트라이트", "조명콘솔", "조명필터", "조명스탠드"], difficulty: 1 },
      { category: "연극 소품", words: ["가짜검", "가짜음식", "가구모형", "배경막"], difficulty: 2 },
      { category: "극장 구성 공간", words: ["무대", "로비", "출입구", "조명부스"], difficulty: 3 },
      { category: "공연 제작 직책", words: ["연출가", "무대감독", "조명감독", "음향감독"], difficulty: 4 },
    ],
  },
  {
    id: 163,
    groups: [
      { category: "도자기 성형 도구", words: ["물레", "흙칼", "늑가락", "스펀지"], difficulty: 1 },
      { category: "도자기 장식 기법", words: ["상감", "음각", "양각", "투각"], difficulty: 2 },
      { category: "도자기 소성 과정", words: ["초벌구이", "재벌구이", "유약소성", "환원소성"], difficulty: 3 },
      { category: "도자기 유약 종류", words: ["투명유", "백유", "청유", "철유"], difficulty: 4 },
    ],
  },
  {
    id: 164,
    groups: [
      { category: "양봉가 보호 장비", words: ["양봉모자", "안면망", "양봉장갑", "양봉복"], difficulty: 1 },
      { category: "벌통 구성품", words: ["소비광", "소초", "훈연기", "급이기"], difficulty: 2 },
      { category: "꿀벌의 성장 단계", words: ["알", "유충", "번데기", "성충"], difficulty: 3 },
      { category: "양봉 산물", words: ["벌꿀", "밀랍", "프로폴리스", "로열젤리"], difficulty: 4 },
    ],
  },
  {
    id: 165,
    groups: [
      { category: "기상 관측 장비", words: ["온도계", "습도계", "기압계", "풍속계"], difficulty: 1 },
      { category: "날씨 관측 기록 항목", words: ["이슬점", "강수량", "운량", "일조시간"], difficulty: 2 },
      { category: "구름의 종류", words: ["권운", "권적운", "고적운", "난층운"], difficulty: 3 },
      { category: "기상특보 종류", words: ["호우주의보", "대설주의보", "강풍주의보", "한파주의보"], difficulty: 4 },
    ],
  },
  {
    id: 166,
    groups: [
      { category: "세탁기 세탁 코스", words: ["표준", "급속", "울코스", "이불코스"], difficulty: 1 },
      { category: "세탁 얼룩 종류", words: ["기름얼룩", "잉크얼룩", "땀얼룩", "음식물얼룩"], difficulty: 2 },
      { category: "세탁 보조제", words: ["섬유유연제", "표백제", "얼룩제거제", "울샴푸"], difficulty: 3 },
      { category: "의류 세탁 기호 의미", words: ["손세탁", "드라이클리닝", "염소표백", "기계건조"], difficulty: 4 },
    ],
  },
  {
    id: 167,
    groups: [
      { category: "해외여행 출국 전 준비 사항", words: ["여권유효기간확인", "입국비자확인", "환전", "여행자보험"], difficulty: 1 },
      { category: "항공기 객실 좌석", words: ["창가좌석", "통로좌석", "비상구좌석", "중앙좌석"], difficulty: 2 },
      { category: "비행기 기내 서비스", words: ["기내식", "면세판매", "안전시범", "기내방송"], difficulty: 3 },
      { category: "공항 지상 조업 장비", words: ["견인차", "수하물카트", "급유차", "탑승교"], difficulty: 4 },
    ],
  },
  {
    id: 168,
    groups: [
      { category: "방송국 제작 공간", words: ["스튜디오", "조정실", "부조정실", "편집실"], difficulty: 1 },
      { category: "텔레비전 촬영 장비", words: ["방송카메라", "카메라돌리", "텔레프롬프터", "렌즈후드"], difficulty: 2 },
      { category: "방송 프로그램 형식", words: ["뉴스", "드라마", "예능", "시사"], difficulty: 3 },
      { category: "방송 제작 직무", words: ["프로듀서", "카메라감독", "음향기사", "조명기사"], difficulty: 4 },
    ],
  },
  {
    id: 169,
    groups: [
      { category: "수영장 안전 설비", words: ["안전요원", "구명튜브", "수심표지", "미끄럼방지매트"], difficulty: 1 },
      { category: "수영 훈련 도구", words: ["킥판", "풀부이", "패들", "숏핀"], difficulty: 2 },
      { category: "수영장 부대 시설", words: ["락커룸", "샤워실", "탈의실", "의무실"], difficulty: 3 },
      { category: "수영 경기 용어", words: ["출발대", "턴", "터치패드", "레인"], difficulty: 4 },
    ],
  },
  {
    id: 170,
    groups: [
      { category: "사진 촬영 기본 장비", words: ["카메라바디", "모노포드", "메모리카드", "카메라가방"], difficulty: 1 },
      { category: "카메라 렌즈 종류", words: ["광각렌즈", "표준렌즈", "망원렌즈", "매크로렌즈"], difficulty: 2 },
      { category: "사진 구도 기법", words: ["삼분할구도", "대칭구도", "리딩라인", "프레이밍"], difficulty: 3 },
      { category: "사진 보정 항목", words: ["노출", "대비", "채도", "화이트밸런스"], difficulty: 4 },
    ],
  },
  {
    id: 171,
    groups: [
      { category: "반려견 산책 용품", words: ["목줄", "하네스", "배변봉투", "휴대용물통"], difficulty: 1 },
      { category: "반려묘 생활 용품", words: ["화장실모래", "스크래처", "숨숨집", "이동장"], difficulty: 2 },
      { category: "반려동물 건강 관리", words: ["예방접종", "구충", "건강검진", "중성화수술"], difficulty: 3 },
      { category: "반려동물 훈련 명령", words: ["앉아", "기다려", "엎드려", "이리와"], difficulty: 4 },
    ],
  },
  {
    id: 172,
    groups: [
      { category: "등산 필수 장비", words: ["등산배낭", "등산스틱", "등산모", "레인커버"], difficulty: 1 },
      { category: "등산로 안내 시설", words: ["이정표", "등산로지도", "국가지점번호판", "구간안내판"], difficulty: 2 },
      { category: "산행 안전 행동", words: ["기상확인", "수분섭취", "일행과동행", "해지기전하산"], difficulty: 3 },
      { category: "산의 지형", words: ["봉우리", "능선", "고개", "계곡"], difficulty: 4 },
    ],
  },
  {
    id: 173,
    groups: [
      { category: "낚시 기본 장비", words: ["낚싯대", "릴", "낚싯줄", "뜰채"], difficulty: 1 },
      { category: "낚시 채비 용품", words: ["낚시바늘", "찌", "봉돌", "미끼통"], difficulty: 2 },
      { category: "낚시터 안전 용품", words: ["자동팽창식구명조끼", "편광안경", "미끄럼방지신발", "구급상자"], difficulty: 3 },
      { category: "민물고기 종류", words: ["붕어", "잉어", "송어", "메기"], difficulty: 4 },
    ],
  },
  {
    id: 174,
    groups: [
      { category: "클렌징 제품 종류", words: ["클렌징밤", "클렌징폼", "클렌징오일", "클렌징워터"], difficulty: 1 },
      { category: "자외선 차단 제품", words: ["무기자차", "유기자차", "혼합자차", "선로션"], difficulty: 2 },
      { category: "눈 화장 제품", words: ["아이라이너", "마스카라", "아이브로우", "언더섀도"], difficulty: 3 },
      { category: "손톱 관리 용품", words: ["네일파일", "큐티클오일", "베이스코트", "탑코트"], difficulty: 4 },
    ],
  },
  {
    id: 175,
    groups: [
      { category: "컴퓨터 게임 조작 장비", words: ["게임패드", "조이스틱", "레이싱휠", "아케이드스틱"], difficulty: 1 },
      { category: "컴퓨터 저장 장치", words: ["SSD", "하드디스크", "USB메모리", "외장하드"], difficulty: 2 },
      { category: "가정용 인터넷 장비", words: ["광모뎀", "랜케이블", "와이파이확장기", "이더넷허브"], difficulty: 3 },
      { category: "웹 브라우저", words: ["크롬", "사파리", "파이어폭스", "엣지"], difficulty: 4 },
    ],
  },
  {
    id: 176,
    groups: [
      { category: "분리수거함 표기 색상", words: ["파란색", "초록색", "노란색", "회색"], difficulty: 1 },
      { category: "쓰레기 감량 실천", words: ["장바구니사용", "텀블러사용", "리필제품구매", "음식물남기지않기"], difficulty: 2 },
      { category: "친환경 교통수단", words: ["도보", "전기버스", "전기열차", "전기트램"], difficulty: 3 },
      { category: "기후변화 대응 행동", words: ["에너지절약", "물절약", "나무심기", "대중교통이용"], difficulty: 4 },
    ],
  },
  {
    id: 177,
    groups: [
      { category: "목공 측정 도구", words: ["캘리퍼스", "직각자", "수평계", "먹줄"], difficulty: 1 },
      { category: "목공 절단 도구", words: ["양날톱", "직소", "원형톱", "평끌"], difficulty: 2 },
      { category: "목재 연결 부품", words: ["못", "나사못", "목심", "경첩"], difficulty: 3 },
      { category: "가구 표면 마감재", words: ["사포", "바니시", "오일스테인", "우드필러"], difficulty: 4 },
    ],
  },
  {
    id: 178,
    groups: [
      { category: "바느질 기본 도구", words: ["재봉바늘", "실", "골무", "핀쿠션"], difficulty: 1 },
      { category: "옷감 종류", words: ["리넨", "데님", "벨벳", "코듀로이"], difficulty: 2 },
      { category: "의류 재단 도구", words: ["재단가위", "초크", "패턴지", "재단용자"], difficulty: 3 },
      { category: "자수 기법", words: ["프렌치노트", "새틴스티치", "백스티치", "체인스티치"], difficulty: 4 },
    ],
  },
  {
    id: 179,
    groups: [
      { category: "과학 실험 안전 장비", words: ["보안경", "실험복", "내열장갑", "세안기"], difficulty: 1 },
      { category: "화학 실험 유리기구", words: ["비커", "플라스크", "시험관", "메스실린더"], difficulty: 2 },
      { category: "현미경 관찰 도구", words: ["슬라이드글라스", "커버글라스", "스포이트", "해부침"], difficulty: 3 },
      { category: "실험 결과 기록 도구", words: ["실험노트", "그래프용지", "클립보드", "유성펜"], difficulty: 4 },
    ],
  },
  {
    id: 180,
    groups: [
      { category: "제빵 반죽 재료", words: ["강력분", "인스턴트드라이이스트", "무염버터", "탈지분유"], difficulty: 1 },
      { category: "빵 성형 도구", words: ["반죽스크래퍼", "발효바구니", "쿠프나이프", "밀대"], difficulty: 2 },
      { category: "오븐 제빵 단계", words: ["예열", "굽기", "식힘", "포장"], difficulty: 3 },
      { category: "페이스트리 종류", words: ["데니시", "팜파이", "퀸아망", "피낭시에"], difficulty: 4 },
    ],
  },
  {
    id: 181,
    groups: [
      { category: "병원 접수 서류", words: ["초진기록지", "문진표", "진료의뢰서", "동의서"], difficulty: 1 },
      { category: "진료실 기본 장비", words: ["이경", "검안경", "산소포화도측정기", "신장계"], difficulty: 2 },
      { category: "입원 병실 비품", words: ["환자복", "침상", "호출벨", "이동식식탁"], difficulty: 3 },
      { category: "의료기관 전문 진료과", words: ["재활의학과", "이비인후과", "피부과", "안과"], difficulty: 4 },
    ],
  },
  {
    id: 182,
    groups: [
      { category: "정원 파종 도구", words: ["파종판", "육묘트레이", "씨앗라벨", "씨앗집게"], difficulty: 1 },
      { category: "화분 분갈이 재료", words: ["제올라이트", "버미큘라이트", "코코피트", "분갈이망"], difficulty: 2 },
      { category: "식물 생장 관리", words: ["웃자람방지", "순지르기", "지주세우기", "잎닦기"], difficulty: 3 },
      { category: "정원 관수 방식", words: ["물뿌리개관수", "점적관수", "스프링클러관수", "저면관수"], difficulty: 4 },
    ],
  },
  {
    id: 183,
    groups: [
      { category: "붓글씨 도구", words: ["먹물", "벼루", "문진", "연적"], difficulty: 1 },
      { category: "서예용 종이", words: ["화선지", "선지", "연습지", "반절지"], difficulty: 2 },
      { category: "한글 서체", words: ["궁체", "판본체", "고체", "흘림체"], difficulty: 3 },
      { category: "서예 획의 표현", words: ["기필", "행필", "중봉", "측봉"], difficulty: 4 },
    ],
  },
  {
    id: 184,
    groups: [
      { category: "스키 기본 장비", words: ["스키판", "스키부츠", "스키폴", "바인딩"], difficulty: 1 },
      { category: "스키 복장", words: ["스키복", "고글", "넥워머", "방수장갑"], difficulty: 2 },
      { category: "스키장 시설", words: ["리프트", "곤돌라", "슬로프", "스키하우스"], difficulty: 3 },
      { category: "스키 활강 기술", words: ["플루크", "패러렐턴", "카빙턴", "모글활강"], difficulty: 4 },
    ],
  },
  {
    id: 185,
    groups: [
      { category: "탁구 경기 장비", words: ["라켓", "탁구공", "탁구대", "네트"], difficulty: 1 },
      { category: "탁구 기본 기술", words: ["포핸드", "백핸드", "드라이브", "커트"], difficulty: 2 },
      { category: "탁구 서브 종류", words: ["횡회전서브", "하회전서브", "무회전서브", "역회전서브"], difficulty: 3 },
      { category: "탁구 경기 규칙", words: ["11점제", "2점차승리", "서브교대", "렛"], difficulty: 4 },
    ],
  },
  {
    id: 186,
    groups: [
      { category: "와인 시음 도구", words: ["와인잔", "코르크스크루", "디캔터", "와인마개"], difficulty: 1 },
      { category: "적포도주 품종", words: ["카베르네소비뇽", "메를로", "피노누아", "시라"], difficulty: 2 },
      { category: "와인 제조 과정", words: ["파쇄", "압착", "발효", "숙성"], difficulty: 3 },
      { category: "와인 보관 조건", words: ["차광", "저온", "적정습도", "수평보관"], difficulty: 4 },
    ],
  },
  {
    id: 187,
    groups: [
      { category: "구두 손질 도구", words: ["구두솔", "구둣주걱", "광택천", "슈트리"], difficulty: 1 },
      { category: "구두의 구조", words: ["갑피", "밑창", "굽", "깔창"], difficulty: 2 },
      { category: "구두 가죽 종류", words: ["송아지가죽", "스웨이드", "누벅", "에나멜"], difficulty: 3 },
      { category: "구두 관리 방법", words: ["먼지제거", "크림도포", "방수처리", "통풍건조"], difficulty: 4 },
    ],
  },
  {
    id: 188,
    groups: [
      { category: "경매 참여 절차", words: ["응찰등록", "카탈로그열람", "호가", "낙찰"], difficulty: 1 },
      { category: "경매 진행 인력", words: ["경매사", "감정사", "서기", "보관관리자"], difficulty: 2 },
      { category: "미술품 상태 보고 항목", words: ["제작연도", "재료", "크기", "보존상태"], difficulty: 3 },
      { category: "경매 낙찰 후 절차", words: ["낙찰대금납부", "소유권이전", "인도일정협의", "운송보험가입"], difficulty: 4 },
    ],
  },
  {
    id: 189,
    groups: [
      { category: "측량 기본 도구", words: ["표척", "폴대", "레벨", "광파거리계"], difficulty: 1 },
      { category: "지형도 표기 요소", words: ["등고선", "도곽", "도엽명", "기호"], difficulty: 2 },
      { category: "지도의 축척 표기", words: ["수치축척", "선축척", "대축척", "소축척"], difficulty: 3 },
      { category: "위성 위치 측정 구성", words: ["측위위성", "수신기", "기준국", "보정신호"], difficulty: 4 },
    ],
  },
  {
    id: 190,
    groups: [
      { category: "향수의 향조 단계", words: ["탑노트", "미들노트", "베이스노트", "드라이다운"], difficulty: 1 },
      { category: "향수에 쓰이는 천연 향료", words: ["베르가못", "일랑일랑", "베티버", "네롤리"], difficulty: 2 },
      { category: "향수 농도 표기", words: ["퍼퓸", "오드퍼퓸", "오드뚜왈렛", "오드코롱"], difficulty: 3 },
      { category: "향수 보관 방법", words: ["직사광선차단", "고온회피", "뚜껑밀폐", "세워보관"], difficulty: 4 },
    ],
  },
  {
    id: 191,
    groups: [
      { category: "철도역 이용 시설", words: ["역무안내소", "개찰구", "대합실", "승강장"], difficulty: 1 },
      { category: "철도 차량 종류", words: ["기관차", "객차", "화물차", "침대차"], difficulty: 2 },
      { category: "열차 좌석 등급", words: ["일반실", "특실", "우등실", "자유석"], difficulty: 3 },
      { category: "철도 여행 준비물", words: ["승차권", "신분증", "보조배터리", "목베개"], difficulty: 4 },
    ],
  },
  {
    id: 192,
    groups: [
      { category: "가죽 공예 재단 도구", words: ["로터리커터", "가죽가위", "재단매트", "송곳"], difficulty: 1 },
      { category: "가죽 바느질 도구", words: ["마름송곳", "가죽바늘", "왁스실", "스티치마커"], difficulty: 2 },
      { category: "가죽 염색 재료", words: ["가죽염료", "염색스펀지", "피니셔", "가죽컨디셔너"], difficulty: 3 },
      { category: "가죽 공예품 종류", words: ["카드지갑", "키홀더", "가죽팔찌", "북커버"], difficulty: 4 },
    ],
  },
  {
    id: 193,
    groups: [
      { category: "김장 주재료", words: ["절임배추", "무채", "쪽파", "갓"], difficulty: 1 },
      { category: "김장 양념 재료", words: ["고춧가루", "멸치액젓", "황석어젓", "다진마늘"], difficulty: 2 },
      { category: "김장 보조 도구", words: ["김장매트", "고무장갑", "대야", "김장봉투"], difficulty: 3 },
      { category: "김치 숙성 관리", words: ["김치냉장고", "저온보관", "김치통", "숙성날짜기록"], difficulty: 4 },
    ],
  },
  {
    id: 194,
    groups: [
      { category: "목욕탕 입장 용품", words: ["입장권", "신발장열쇠", "탈의실열쇠", "목욕바구니"], difficulty: 1 },
      { category: "목욕탕 세정 용품", words: ["때수건", "샤워타월", "바디워시", "비누받침"], difficulty: 2 },
      { category: "목욕탕 탕 종류", words: ["온탕", "냉탕", "탄산탕", "노천탕"], difficulty: 3 },
      { category: "목욕 후 즐기는 간식", words: ["구운계란", "바나나우유", "미숫가루", "냉커피"], difficulty: 4 },
    ],
  },
  {
    id: 195,
    groups: [
      { category: "놀이터 고정 놀이기구", words: ["미끄럼틀", "그네", "시소", "정글짐"], difficulty: 1 },
      { category: "놀이터 바닥 재료", words: ["탄성포장재", "모래", "우드칩", "고무매트"], difficulty: 2 },
      { category: "놀이터 안전 표지", words: ["연령표시", "이용시간안내", "보호자동반문구", "금지행동표시"], difficulty: 3 },
      { category: "놀이터 이용 예절", words: ["차례지키기", "밀지않기", "기구양보", "쓰레기되가져가기"], difficulty: 4 },
    ],
  },
  {
    id: 196,
    groups: [
      { category: "선박 조종 장비", words: ["조타륜", "나침의", "엔진텔레그래프", "해도"], difficulty: 1 },
      { category: "선박 계류 장비", words: ["계류삭", "계선주", "펜더", "닻"], difficulty: 2 },
      { category: "항해 안전 장비", words: ["구명정", "구명부환", "신호거울", "비상무전기"], difficulty: 3 },
      { category: "항해 중 당직 업무", words: ["견시", "항로기록", "레이더감시", "교신청취"], difficulty: 4 },
    ],
  },
  {
    id: 197,
    groups: [
      { category: "우표의 발행 목적", words: ["보통우표", "기념우표", "연하우표", "항공우표"], difficulty: 1 },
      { category: "우표 수집 도구", words: ["스톡북", "우표핀셋", "확대경", "우표힌지"], difficulty: 2 },
      { category: "우표 보존 환경", words: ["방습제", "무산성보관지", "차광보관", "온도유지"], difficulty: 3 },
      { category: "우표 가치 판단 요소", words: ["발행량", "상태등급", "희소성", "역사성"], difficulty: 4 },
    ],
  },
  {
    id: 198,
    groups: [
      { category: "승마 기본 장비", words: ["안장", "등자", "고삐", "굴레"], difficulty: 1 },
      { category: "승마 복장", words: ["승마모", "승마바지", "승마부츠", "승마장갑"], difficulty: 2 },
      { category: "말 손질 도구", words: ["말솔", "발굽갈고리", "갈기빗", "땀긁개"], difficulty: 3 },
      { category: "승마장 이동 방식", words: ["평보", "속보", "구보", "습보"], difficulty: 4 },
    ],
  },
  {
    id: 199,
    groups: [
      { category: "빙상장 안전 장비", words: ["빙상안전모", "무릎보호대", "팔꿈치보호대", "손목보호대"], difficulty: 1 },
      { category: "스케이트화 구성", words: ["스케이트부츠", "날", "날받침", "끈고리"], difficulty: 2 },
      { category: "스케이트장 이용 시설", words: ["대여소", "정빙기", "응급처치실", "휴게공간"], difficulty: 3 },
      { category: "스케이트 기본 동작", words: ["앞으로활주", "멈추기", "방향전환", "넘어지기"], difficulty: 4 },
    ],
  },
  {
    id: 200,
    groups: [
      { category: "약국 조제 시설", words: ["처방전", "조제실", "약국봉투", "번호표"], difficulty: 1 },
      { category: "일반의약품 종류", words: ["해열진통제", "지사제", "감기약", "파스"], difficulty: 2 },
      { category: "의약품 복용 정보", words: ["약물알레르기", "복용횟수", "유효기간", "보관방법"], difficulty: 3 },
      { category: "약국 서비스 절차", words: ["약사상담", "조제대기", "복약지도", "건강보험적용"], difficulty: 4 },
    ],
  },
  {
    id: 201,
    groups: [
      { category: "미용실 기본 도구", words: ["가위", "빗", "헤어드라이어", "분무기"], difficulty: 1 },
      { category: "헤어 관리 제품", words: ["헤어에센스", "트리트먼트", "헤어왁스", "헤어스프레이"], difficulty: 2 },
      { category: "미용실 시술 종류", words: ["탈색", "펌", "염색", "클리닉"], difficulty: 3 },
      { category: "미용실 이용 요소", words: ["예약시간", "시술상담", "가격표", "앞치마"], difficulty: 4 },
    ],
  },
  {
    id: 202,
    groups: [
      { category: "치즈 제조 재료", words: ["우유", "응유효소", "스타터컬처", "소금"], difficulty: 1 },
      { category: "치즈 제조 과정", words: ["살균", "응고", "유청분리", "교반"], difficulty: 2 },
      { category: "치즈 종류", words: ["고다", "까망베르", "리코타", "마스카르포네"], difficulty: 3 },
      { category: "치즈 제조 장비", words: ["치즈천", "치즈몰드", "유청받이", "숙성실"], difficulty: 4 },
    ],
  },
  {
    id: 203,
    groups: [
      { category: "세차 기본 장비", words: ["고압세척기", "폼건", "세차버킷", "드라잉타월"], difficulty: 1 },
      { category: "손세차 순서", words: ["프리워시", "미트세차", "헹굼", "물기제거"], difficulty: 2 },
      { category: "자동차 세정제", words: ["유막제거제", "타이어세정제", "휠클리너", "철분제거제"], difficulty: 3 },
      { category: "자동차 도장 보호제", words: ["코팅제", "왁스", "실런트", "발수제"], difficulty: 4 },
    ],
  },
  {
    id: 204,
    groups: [
      { category: "주얼리 제작 공구", words: ["줄톱", "평집게", "둥근집게", "니퍼"], difficulty: 1 },
      { category: "주얼리 제작 재료", words: ["은판", "금선", "지르코니아", "원석"], difficulty: 2 },
      { category: "금속 장신구 가공", words: ["납땜", "줄질", "연마", "광택"], difficulty: 3 },
      { category: "장신구 종류", words: ["펜던트", "커프스", "피어싱", "헤어핀"], difficulty: 4 },
    ],
  },
  {
    id: 205,
    groups: [
      { category: "안경 검안 장비", words: ["시력표", "검안기", "렌즈미터", "동공거리측정기"], difficulty: 1 },
      { category: "안경테 구성 요소", words: ["전면부", "코받침", "다리", "브리지"], difficulty: 2 },
      { category: "시력 이상 종류", words: ["근시", "원시", "난시", "노안"], difficulty: 3 },
      { category: "안경 렌즈 종류", words: ["단초점렌즈", "누진렌즈", "변색렌즈", "블루라이트차단렌즈"], difficulty: 4 },
    ],
  },
  {
    id: 206,
    groups: [
      { category: "인쇄소 장비", words: ["인쇄기", "재단기", "제본기", "코팅기"], difficulty: 1 },
      { category: "인쇄물 종류", words: ["전단지", "명함", "현수막", "리플릿"], difficulty: 2 },
      { category: "인쇄 방식", words: ["오프셋인쇄", "디지털인쇄", "플렉소인쇄", "그라비어인쇄"], difficulty: 3 },
      { category: "인쇄 편집 표기", words: ["CMYK", "별색", "재단선", "여백"], difficulty: 4 },
    ],
  },
  {
    id: 207,
    groups: [
      { category: "수제비누 기본 재료", words: ["비누베이스", "가성소다", "식물성오일", "정제수"], difficulty: 1 },
      { category: "비누 제작 도구", words: ["스틱블렌더", "비누커터", "보호안경", "고무주걱"], difficulty: 2 },
      { category: "비누 제조 단계", words: ["트레이스", "겔화", "비누화", "경화"], difficulty: 3 },
      { category: "비누 장식 재료", words: ["실리콘몰드", "색소", "향료", "건조대"], difficulty: 4 },
    ],
  },
  {
    id: 208,
    groups: [
      { category: "뜨개질 기본 도구", words: ["뜨개바늘", "코바늘", "대바늘", "단수링"], difficulty: 1 },
      { category: "뜨개질 준비물", words: ["뜨개실", "도안", "게이지", "돗바늘"], difficulty: 2 },
      { category: "뜨개질 기본 기법", words: ["겉뜨기", "안뜨기", "코늘림", "코줄임"], difficulty: 3 },
      { category: "뜨개질 완성품", words: ["목도리", "컵받침", "장갑", "수세미"], difficulty: 4 },
    ],
  },
  {
    id: 209,
    groups: [
      { category: "전기 회로 기본 구성", words: ["전원", "전선", "스위치", "전구"], difficulty: 1 },
      { category: "전기 회로 연결 방식", words: ["직렬회로", "병렬회로", "폐회로", "단선"], difficulty: 2 },
      { category: "전기 회로 물리량", words: ["전압", "전류", "저항", "전력"], difficulty: 3 },
      { category: "전기 회로 작업 도구", words: ["멀티미터", "납땜인두", "전선피복", "절연테이프"], difficulty: 4 },
    ],
  },
  {
    id: 210,
    groups: [
      { category: "아이스하키 보호 장비", words: ["하키헬멧", "하키장갑", "숄더패드", "정강이보호대"], difficulty: 1 },
      { category: "아이스하키 스틱 구성", words: ["샤프트", "블레이드", "그립테이프", "스틱엔드"], difficulty: 2 },
      { category: "아이스하키 링크 표기", words: ["센터서클", "페이스오프점", "골라인", "블루라인"], difficulty: 3 },
      { category: "아이스하키 경기 규칙", words: ["바디체킹", "파워플레이", "페널티샷", "오프사이드"], difficulty: 4 },
    ],
  },
  {
    id: 211,
    groups: [
      { category: "오페라 무대 시설", words: ["오케스트라피트", "프롬프터박스", "무대막", "세트디자인"], difficulty: 1 },
      { category: "오페라 제작 직군", words: ["주역가수", "조역가수", "합창단원", "무용수"], difficulty: 2 },
      { category: "오페라 대표 작품", words: ["라트라비아타", "카르멘", "마술피리", "투란도트"], difficulty: 3 },
      { category: "오페라 음악 형식", words: ["아리아", "레치타티보", "서곡", "앙상블"], difficulty: 4 },
    ],
  },
  {
    id: 212,
    groups: [
      { category: "수채화 기본 재료", words: ["수채화물감", "파레트", "수채화붓", "물통"], difficulty: 1 },
      { category: "수채화 용지 종류", words: ["수채화지", "세목지", "중목지", "황목지"], difficulty: 2 },
      { category: "수채화 표현 기법", words: ["번짐기법", "젖은붓기법", "마른붓기법", "겹칠기법"], difficulty: 3 },
      { category: "수채화 물감 색상", words: ["울트라마린", "번트시엔나", "옐로오커", "버밀리언"], difficulty: 4 },
    ],
  },
  {
    id: 213,
    groups: [
      { category: "지진 관측 장비", words: ["지진계", "진도계", "가속도계", "지진관측소"], difficulty: 1 },
      { category: "지진 발생 용어", words: ["진원", "진앙", "단층면", "여진"], difficulty: 2 },
      { category: "지진 규모·진도 척도", words: ["리히터규모", "모멘트규모", "수정메르칼리진도", "일본기상청진도"], difficulty: 3 },
      { category: "지진 발생 시 행동", words: ["낮은자세유지", "머리보호", "가스차단", "엘리베이터금지"], difficulty: 4 },
    ],
  },
  {
    id: 214,
    groups: [
      { category: "서핑 기본 장비", words: ["서프보드", "리시코드", "서프왁스", "래시가드"], difficulty: 1 },
      { category: "서프보드 구성", words: ["노즈", "테일", "핀박스", "스트링거"], difficulty: 2 },
      { category: "서핑 기본 동작", words: ["패들링", "팝업", "테이크오프", "라이딩"], difficulty: 3 },
      { category: "서핑 안전 수칙", words: ["파도예측", "이안류확인", "우선권준수", "혼자입수금지"], difficulty: 4 },
    ],
  },
  {
    id: 215,
    groups: [
      { category: "당구 경기 장비", words: ["당구큐", "당구공", "큐초크", "메카니컬브리지"], difficulty: 1 },
      { category: "당구대 구성", words: ["당구대천", "쿠션고무", "주머니", "다이아몬드마크"], difficulty: 2 },
      { category: "당구 종목", words: ["캐롬", "포켓볼", "스리쿠션", "사구"], difficulty: 3 },
      { category: "당구 기본 기술", words: ["옆돌리기", "뒤돌리기", "비껴치기", "대회전"], difficulty: 4 },
    ],
  },
  {
    id: 216,
    groups: [
      { category: "판소리 다섯 마당", words: ["춘향가", "심청가", "흥보가", "수궁가"], difficulty: 1 },
      { category: "판소리 구성 요소", words: ["소리", "아니리", "발림", "추임새"], difficulty: 2 },
      { category: "판소리 장단", words: ["진양조", "중모리", "중중모리", "자진모리"], difficulty: 3 },
      { category: "판소리 유파", words: ["동편제", "서편제", "중고제", "동초제"], difficulty: 4 },
    ],
  },
  {
    id: 217,
    groups: [
      { category: "조류 관찰 장비", words: ["쌍안경", "필드스코프", "조류도감", "관찰노트"], difficulty: 1 },
      { category: "새의 부위", words: ["부리", "날개깃", "꼬리깃", "발톱"], difficulty: 2 },
      { category: "새의 이동 방식", words: ["활공", "날갯짓", "호버링", "급강하"], difficulty: 3 },
      { category: "새 관찰 예절", words: ["조용히관찰하기", "둥지거리두기", "먹이주지않기", "서식지훼손금지"], difficulty: 4 },
    ],
  },
  {
    id: 218,
    groups: [
      { category: "젤라토 제조 재료", words: ["젤라토베이스", "우유지방", "천연과즙", "설탕시럽"], difficulty: 1 },
      { category: "젤라토 제조 장비", words: ["배치프리저", "저온살균기", "숙성탱크", "스패튤러"], difficulty: 2 },
      { category: "젤라토 맛 종류", words: ["아마레나", "헤이즐넛", "스트라차텔라", "솔티드카라멜"], difficulty: 3 },
      { category: "젤라토 판매 용기", words: ["젤라토컵", "와플콘", "테이크아웃스푼", "보냉용기"], difficulty: 4 },
    ],
  },
  {
    id: 219,
    groups: [
      { category: "배드민턴 경기 장비", words: ["배드민턴라켓", "셔틀콕", "라켓그립", "스트링"], difficulty: 1 },
      { category: "배드민턴 코트 구역", words: ["서비스코트", "센터라인", "백바운더리라인", "사이드라인"], difficulty: 2 },
      { category: "배드민턴 타구 기술", words: ["클리어", "드롭샷", "스매시", "푸시"], difficulty: 3 },
      { category: "배드민턴 복식 전술", words: ["로테이션", "전위후위배치", "드라이브공방", "빈공간공략"], difficulty: 4 },
    ],
  },
  {
    id: 220,
    groups: [
      { category: "양궁 기본 장비", words: ["리커브보우", "카본화살", "암가드", "체스트가드"], difficulty: 1 },
      { category: "양궁 활 조준 장치", words: ["사이트", "플런저", "클리커", "스테빌라이저"], difficulty: 2 },
      { category: "양궁 사격 동작", words: ["셋업", "앵커링", "에이밍", "팔로스루"], difficulty: 3 },
      { category: "양궁 경기 진행", words: ["사대", "엔드", "스코어카드", "화살회수"], difficulty: 4 },
    ],
  },
  {
    id: 221,
    groups: [
      { category: "광학 현미경 구성", words: ["객관렌즈", "접안렌즈", "재물대", "조리개"], difficulty: 1 },
      { category: "현미경 표본 제작 재료", words: ["파라핀", "염색액", "고정액", "증류수"], difficulty: 2 },
      { category: "현미경 관찰 방식", words: ["명시야관찰", "암시야관찰", "위상차관찰", "형광관찰"], difficulty: 3 },
      { category: "현미경 관찰 표본", words: ["양파표피", "구강상피세포", "물벼룩", "짚신벌레"], difficulty: 4 },
    ],
  },
  {
    id: 222,
    groups: [
      { category: "빵 반죽 기본 재료", words: ["호밀가루", "사워도우스타터", "맥아가루", "제빵개량제"], difficulty: 1 },
      { category: "제빵 작업 도구", words: ["도우블렌더", "발효상자", "식힘망", "제빵솔"], difficulty: 2 },
      { category: "빵 반죽 발효 단계", words: ["오토리즈", "1차발효", "벤치타임", "2차발효"], difficulty: 3 },
      { category: "유럽식 빵 종류", words: ["캉파뉴", "사워도우", "프레첼", "팡드미"], difficulty: 4 },
    ],
  },
  {
    id: 223,
    groups: [
      { category: "카약 필수 장비", words: ["투어링카약", "더블블레이드패들", "부력보조복", "스프레이스커트"], difficulty: 1 },
      { category: "카약 선체 부위", words: ["선수", "선미", "콕핏", "선저"], difficulty: 2 },
      { category: "카약 패들링 기술", words: ["포워드스트로크", "리버스스트로크", "스위프스트로크", "드로스트로크"], difficulty: 3 },
      { category: "카약 구조 기술", words: ["웻엑시트", "셀프리엔트리", "래스큐토우", "라프트업"], difficulty: 4 },
    ],
  },
  {
    id: 224,
    groups: [
      { category: "수족관 수질 관리 장비", words: ["외부여과기", "에어펌프", "이산화탄소확산기", "수질측정키트"], difficulty: 1 },
      { category: "열대어 수조 장식", words: ["유목", "수초", "바닥재", "은신처"], difficulty: 2 },
      { category: "열대어 먹이 종류", words: ["플레이크사료", "펠릿사료", "브라인슈림프", "냉동짱구벌레"], difficulty: 3 },
      { category: "수족관 물고기 질병", words: ["백점병", "꼬리썩음병", "솔방울병", "복수병"], difficulty: 4 },
    ],
  },
  {
    id: 225,
    groups: [
      { category: "기상 측정 기구", words: ["자동기상관측장비", "컵풍속계", "풍향계", "우량계"], difficulty: 1 },
      { category: "일기도 분석 자료", words: ["일기도", "레이더영상", "위성영상", "기상예보도"], difficulty: 2 },
      { category: "일기도 기압계 용어", words: ["대기전선", "기압골", "저기압", "고기압"], difficulty: 3 },
      { category: "기상 특보 종류", words: ["태풍주의보", "건조주의보", "폭염경보", "풍랑주의보"], difficulty: 4 },
    ],
  },
  {
    id: 226,
    groups: [
      { category: "보석 감정 장비", words: ["보석루페", "굴절계", "편광기", "자외선램프"], difficulty: 1 },
      { category: "보석의 물리적 성질", words: ["경도", "비중", "굴절률", "복굴절"], difficulty: 2 },
      { category: "보석 연마 형태", words: ["라운드브릴리언트컷", "에메랄드컷", "오벌컷", "페어컷"], difficulty: 3 },
      { category: "유색 보석 종류", words: ["탄자나이트", "스피넬", "페리도트", "모거나이트"], difficulty: 4 },
    ],
  },
  {
    id: 227,
    groups: [
      { category: "오케스트라 지휘 도구", words: ["지휘봉", "총보", "지휘대", "스톱워치"], difficulty: 1 },
      { category: "지휘 기본 신호", words: ["준비박", "다운비트", "업비트", "큐사인"], difficulty: 2 },
      { category: "악보의 빠르기말", words: ["그라베", "비바체", "모데라토", "아다지오"], difficulty: 3 },
      { category: "악보의 셈여림말", words: ["피아니시시모", "포르티시시모", "스포르찬도", "린포르찬도"], difficulty: 4 },
    ],
  },
  {
    id: 228,
    groups: [
      { category: "로드사이클 필수 장비", words: ["로드자전거", "사이클헬멧", "클릿슈즈", "물통케이지"], difficulty: 1 },
      { category: "로드자전거 구동 부품", words: ["드롭바", "크랭크셋", "카세트스프라켓", "디레일러"], difficulty: 2 },
      { category: "사이클링 집단 주행 전술", words: ["펠로톤", "리드아웃", "브리지전술", "역풍구간"], difficulty: 3 },
      { category: "투르드프랑스 저지", words: ["옐로저지", "그린저지", "폴카도트저지", "화이트저지"], difficulty: 4 },
    ],
  },
  {
    id: 229,
    groups: [
      { category: "바이올린 제작 재료", words: ["단풍나무판", "가문비나무판", "흑단목", "동물성아교"], difficulty: 1 },
      { category: "바이올린 제작 공구", words: ["곡면대패", "조각끌", "스크레이퍼", "바이올린클램프"], difficulty: 2 },
      { category: "바이올린 머리·꼬리 부위", words: ["페그박스", "너트", "새들", "엔드핀"], difficulty: 3 },
      { category: "현악기 제작 공정", words: ["판재건조", "옆판굽힘", "몸통접착", "바니싱"], difficulty: 4 },
    ],
  },
  {
    id: 230,
    groups: [
      { category: "골프 클럽 종류", words: ["우드", "아이언", "웨지", "퍼터"], difficulty: 1 },
      { category: "골프 코스 구역", words: ["티잉그라운드", "페어웨이", "러프", "그린"], difficulty: 2 },
      { category: "골프 스코어 용어", words: ["버디", "이글", "파", "보기"], difficulty: 3 },
      { category: "골프 스윙 단계", words: ["어드레스", "백스윙", "다운스윙", "피니시"], difficulty: 4 },
    ],
  },
  {
    id: 231,
    groups: [
      { category: "볼링 경기 장비", words: ["볼링공", "볼링화", "리스트서포트", "볼링타월"], difficulty: 1 },
      { category: "볼링 레인 구성", words: ["파울라인", "에임마크", "거터", "핀덱"], difficulty: 2 },
      { category: "볼링 투구 결과", words: ["스트라이크", "스페어", "스플릿", "터키"], difficulty: 3 },
      { category: "볼링 투구 방식", words: ["스트레이트볼", "훅볼", "커브볼", "백업볼"], difficulty: 4 },
    ],
  },
  {
    id: 232,
    groups: [
      { category: "스쿠버다이빙 기본 장비", words: ["다이빙마스크", "스노클", "오리발", "부력조절기"], difficulty: 1 },
      { category: "스쿠버다이빙 호흡 장비", words: ["공기통", "레귤레이터", "옥토퍼스", "압력게이지"], difficulty: 2 },
      { category: "스쿠버다이빙 수중 신호", words: ["하강신호", "상승신호", "공기부족신호", "문제발생신호"], difficulty: 3 },
      { category: "스쿠버다이빙 안전 절차", words: ["버디체크", "안전정지", "감압정지", "로그북기록"], difficulty: 4 },
    ],
  },
  {
    id: 233,
    groups: [
      { category: "스케이트보드 구성품", words: ["데크", "트럭", "휠", "베어링"], difficulty: 1 },
      { category: "스케이트보드 보호 장비", words: ["스케이트헬멧", "손목가드", "무릎가드", "팔꿈치가드"], difficulty: 2 },
      { category: "스케이트보드 기본 기술", words: ["푸싱", "틱택", "매뉴얼", "킥턴"], difficulty: 3 },
      { category: "스케이트파크 구조물", words: ["하프파이프", "쿼터파이프", "레일", "펀박스"], difficulty: 4 },
    ],
  },
  {
    id: 234,
    groups: [
      { category: "칵테일 제조 도구", words: ["칵테일셰이커", "지거", "바스푼", "머들러"], difficulty: 1 },
      { category: "칵테일 제조 기법", words: ["셰이킹", "스터링", "빌딩", "플로팅"], difficulty: 2 },
      { category: "칵테일 장식 재료", words: ["레몬트위스트", "칵테일올리브", "마라스키노체리", "민트스프리그"], difficulty: 3 },
      { category: "칵테일 잔 종류", words: ["하이볼글라스", "올드패션드글라스", "마티니글라스", "쿠페글라스"], difficulty: 4 },
    ],
  },
  {
    id: 235,
    groups: [
      { category: "시계 외관 구성", words: ["케이스백", "용두", "베젤", "러그"], difficulty: 1 },
      { category: "기계식 시계 무브먼트 부품", words: ["태엽", "밸런스휠", "이스케이프먼트", "기어트레인"], difficulty: 2 },
      { category: "시계 수리 도구", words: ["시계루페", "케이스오프너", "시계핀셋", "오일러"], difficulty: 3 },
      { category: "시계 추가 기능", words: ["날짜창", "문페이즈", "크로노그래프", "GMT기능"], difficulty: 4 },
    ],
  },
  {
    id: 236,
    groups: [
      { category: "테니스 경기 장비", words: ["테니스라켓", "테니스공", "오버그립", "진동흡수기"], difficulty: 1 },
      { category: "테니스 코트 표면", words: ["하드코트", "클레이코트", "잔디코트", "카펫코트"], difficulty: 2 },
      { category: "테니스 서브 종류", words: ["플랫서브", "슬라이스서브", "킥서브", "언더핸드서브"], difficulty: 3 },
      { category: "테니스 득점 용어", words: ["듀스", "어드밴티지", "타이브레이크", "세트포인트"], difficulty: 4 },
    ],
  },
  {
    id: 237,
    groups: [
      { category: "맥주 양조 기본 재료", words: ["맥아", "홉", "양조효모", "양조수"], difficulty: 1 },
      { category: "맥주 양조 장비", words: ["매시턴", "발효조", "비중계", "병마개압착기"], difficulty: 2 },
      { category: "맥주 양조 공정", words: ["매싱", "라우터링", "워팅", "컨디셔닝"], difficulty: 3 },
      { category: "맥주 스타일", words: ["필스너", "인디아페일에일", "스타우트", "바이젠"], difficulty: 4 },
    ],
  },
  {
    id: 238,
    groups: [
      { category: "천체 관측 망원경 부품", words: ["적도의", "파인더스코프", "천정미러", "접안필터"], difficulty: 1 },
      { category: "천구 좌표 용어", words: ["적경", "적위", "방위각", "고도각"], difficulty: 2 },
      { category: "성운 종류", words: ["발광성운", "반사성운", "암흑성운", "행성상성운"], difficulty: 3 },
      { category: "별 관측 기록 항목", words: ["관측일시", "시상", "투명도", "한계등급"], difficulty: 4 },
    ],
  },
  {
    id: 239,
    groups: [
      { category: "종이접기 기본 재료", words: ["접기종이", "접기자", "본폴더", "종이접기풀"], difficulty: 1 },
      { category: "종이접기 기본선", words: ["골선", "산선", "대각선", "중심선"], difficulty: 2 },
      { category: "종이접기 기본 기법", words: ["계곡접기", "산접기", "주름접기", "안쪽뒤집기"], difficulty: 3 },
      { category: "종이접기 작품 형태", words: ["종이학", "종이개구리", "종이배", "종이풍선"], difficulty: 4 },
    ],
  },
  {
    id: 240,
    groups: [
      { category: "인라인스케이팅 보호 장비", words: ["인라인헬멧", "손목보호대인라인", "무릎보호대인라인", "팔꿈치보호대인라인"], difficulty: 1 },
      { category: "인라인스케이트 구성", words: ["인라인스케이트부츠", "알루미늄프레임", "인라인휠", "힐브레이크"], difficulty: 2 },
      { category: "인라인스케이팅 기본 동작", words: ["활주", "크로스오버", "T스톱", "A자멈춤"], difficulty: 3 },
      { category: "인라인스케이팅 코스 예절", words: ["보행자배려", "추월신호", "안전거리유지", "역주행금지"], difficulty: 4 },
    ],
  },
  {
    id: 241,
    groups: [
      { category: "커피 로스팅 장비", words: ["커피로스터", "배기장치", "냉각트레이", "생두계량기"], difficulty: 1 },
      { category: "커피 로스팅 단계", words: ["건조단계", "갈변단계", "1차크랙", "디벨롭먼트"], difficulty: 2 },
      { category: "커피 원두 가공법", words: ["수세식가공", "건식가공", "허니프로세스", "펄프드내추럴"], difficulty: 3 },
      { category: "커피 향미 표현", words: ["시트러스", "초콜릿향", "견과류향", "꽃향기"], difficulty: 4 },
    ],
  },
  {
    id: 242,
    groups: [
      { category: "드론 조종 장비", words: ["드론조종기", "FPV고글", "조종배터리", "태블릿거치대"], difficulty: 1 },
      { category: "드론 비행 안전 절차", words: ["비행금지구역확인", "비행가능시간확인", "조종자등록", "비행계획승인"], difficulty: 2 },
      { category: "드론 촬영 구도", words: ["탑다운샷", "패닝샷", "트래킹샷", "오빗샷"], difficulty: 3 },
      { category: "드론 비행 센서", words: ["GPS모듈", "자력계", "자이로센서", "장애물감지센서"], difficulty: 4 },
    ],
  },
  {
    id: 243,
    groups: [
      { category: "양봉 기본 장비", words: ["벌통", "양봉면망", "벌연기", "벌통끌"], difficulty: 1 },
      { category: "꿀벌의 계급", words: ["여왕벌", "일벌", "수벌", "애벌레"], difficulty: 2 },
      { category: "꿀 채밀 과정", words: ["소비탈봉", "밀랍뚜껑제거", "원심분리", "여과"], difficulty: 3 },
      { category: "벌꿀 종류", words: ["아카시아꿀", "밤꿀", "유채꿀", "잡화꿀"], difficulty: 4 },
    ],
  },
  {
    id: 244,
    groups: [
      { category: "수영 출발대 구조", words: ["출발발판", "등받이발판", "미끄럼방지표면", "출발번호판"], difficulty: 1 },
      { category: "수영 출발대 동작", words: ["차렷", "출발자세", "입수", "돌핀킥"], difficulty: 2 },
      { category: "수영 턴 종류", words: ["플립턴", "오픈턴", "터치턴", "회전턴"], difficulty: 3 },
      { category: "수영 경기 심판 신호", words: ["출발신호", "실격신호", "계주교대판정", "기록확정"], difficulty: 4 },
    ],
  },
  {
    id: 245,
    groups: [
      { category: "실내 식물 관리 도구", words: ["물뿌리개", "분무기식물", "흙삽", "식물전용가위"], difficulty: 1 },
      { category: "실내 식물 흙 배합 재료", words: ["난석", "적옥토", "코코칩", "왕겨숯"], difficulty: 2 },
      { category: "실내 식물 잎 관리", words: ["잎먼지제거", "잎분무", "잎뒷면점검", "회전배치"], difficulty: 3 },
      { category: "실내 식물 증식 방법", words: ["삽목", "포기나누기", "물꽂이", "취목"], difficulty: 4 },
    ],
  },
  {
    id: 246,
    groups: [
      { category: "도서관 이용 시설", words: ["자료검색대", "대출반납기", "개가자료실", "서가"], difficulty: 1 },
      { category: "도서 분류 체계", words: ["총류", "철학", "사회과학", "자연과학"], difficulty: 2 },
      { category: "도서관 자료 종류", words: ["고문헌", "악보자료", "점자도서", "큰글자책"], difficulty: 3 },
      { category: "도서 대출 절차", words: ["회원증제시", "대출등록", "반납기한확인", "영수증수령"], difficulty: 4 },
    ],
  },
  {
    id: 247,
    groups: [
      { category: "응급처치 기본 물품", words: ["휴대용구급상자", "소독솜", "탄력붕대", "일회용장갑"], difficulty: 1 },
      { category: "응급상황 신고 정보", words: ["사고장소", "환자상태", "연락처", "사고경위"], difficulty: 2 },
      { category: "심폐소생술 순서", words: ["반응확인", "119신고", "가슴압박", "자동심장충격기사용"], difficulty: 3 },
      { category: "상처 처치 원칙", words: ["손씻기", "출혈압박", "상처세척", "드레싱교체"], difficulty: 4 },
    ],
  },
  {
    id: 248,
    groups: [
      { category: "라디오 방송 장비", words: ["방송마이크", "믹싱콘솔", "모니터스피커", "송출컴퓨터"], difficulty: 1 },
      { category: "라디오 프로그램 구성", words: ["오프닝", "사연소개", "음악선곡", "클로징"], difficulty: 2 },
      { category: "라디오 음향 용어", words: ["페이드인", "페이드아웃", "시그널음악", "효과음"], difficulty: 3 },
      { category: "라디오 청취 방식", words: ["주파수청취", "인터넷라디오", "다시듣기", "팟캐스트"], difficulty: 4 },
    ],
  },
  {
    id: 249,
    groups: [
      { category: "음식물 쓰레기 분리 기준", words: ["뼈제거", "껍질확인", "수분제거", "이물질제거"], difficulty: 1 },
      { category: "재활용품 분리 배출", words: ["투명페트병", "종이팩", "알루미늄캔", "갈색유리병"], difficulty: 2 },
      { category: "재사용 생활용품", words: ["장바구니", "텀블러", "다회용기", "손수건"], difficulty: 3 },
      { category: "자원순환 실천", words: ["리필구매", "수선하기", "나눔하기", "업사이클링"], difficulty: 4 },
    ],
  },
  {
    id: 250,
    groups: [
      { category: "캠핑 설치 장비", words: ["텐트폴", "타프", "캠핑팩", "팩망치"], difficulty: 1 },
      { category: "캠핑 취침 용품", words: ["캠핑침낭", "캠핑매트리스", "캠핑베개", "침낭내피"], difficulty: 2 },
      { category: "캠핑 조리 도구", words: ["캠핑버너", "캠핑주전자", "캠핑화로", "캠핑집게"], difficulty: 3 },
      { category: "캠핑장 이용 예절", words: ["소등시간준수", "캠핑장분리수거", "저소음유지", "지정구역주차"], difficulty: 4 },
    ],
  },
  {
    id: 251,
    groups: [
      { category: "공항 수하물 표지", words: ["수하물태그", "우선수하물표지", "파손주의표지", "수하물영수증"], difficulty: 1 },
      { category: "공항 보안 검색 대상", words: ["액체류봉투", "노트북컴퓨터", "리튬배터리", "외투"], difficulty: 2 },
      { category: "공항 출발 안내 표지", words: ["게이트번호", "출발층", "환승구역", "수하물수취대"], difficulty: 3 },
      { category: "기내 안전 장비", words: ["산소마스크", "비상용구명조끼", "안전벨트", "비상탈출구"], difficulty: 4 },
    ],
  },
  {
    id: 252,
    groups: [
      { category: "자동차 엔진룸 점검 부위", words: ["냉각수보조탱크", "워셔액통", "오일딥스틱", "에어필터박스"], difficulty: 1 },
      { category: "타이어 규격 표기", words: ["편평비", "단면폭", "림직경", "하중지수"], difficulty: 2 },
      { category: "자동차 계기판 표시등", words: ["냉각수경고등", "오일압력경고등", "ABS경고등", "안전벨트경고등"], difficulty: 3 },
      { category: "정비소 리프트 작업 순서", words: ["차량고정", "리프트상승", "하부점검", "리프트하강"], difficulty: 4 },
    ],
  },
  {
    id: 253,
    groups: [
      { category: "꽃꽂이 절화 도구", words: ["플로럴가위", "줄기커터", "와이어커터", "꽃칼"], difficulty: 1 },
      { category: "꽃꽂이 고정 재료", words: ["꽃꽂이용스펀지", "줄기고정테이프", "줄기고정철사", "플라스틱개구리"], difficulty: 2 },
      { category: "꽃꽂이 디자인 형태", words: ["방사형", "L자형", "역T자형", "초승달형"], difficulty: 3 },
      { category: "절화 보관 관리", words: ["물속줄기절단", "줄기껍질벗기기", "꽃병소독", "보존제희석"], difficulty: 4 },
    ],
  },
  {
    id: 254,
    groups: [
      { category: "피아노 페달 종류", words: ["댐퍼페달", "소프트페달", "소스테누토페달", "페달지지대"], difficulty: 1 },
      { category: "피아노 내부 부품", words: ["피아노해머", "피아노현", "향판", "튜닝핀"], difficulty: 2 },
      { category: "피아노 연주 기호", words: ["스타카토", "레가토", "크레셴도", "페르마타"], difficulty: 3 },
      { category: "피아노 연습 순서", words: ["손가락번호확인", "메트로놈설정", "양손연습", "구간반복"], difficulty: 4 },
    ],
  },
  {
    id: 255,
    groups: [
      { category: "우체국 창구 업무", words: ["등기접수", "소포접수", "국제우편접수", "내용증명발급"], difficulty: 1 },
      { category: "우편물 종류", words: ["통상우편물", "등기우편물", "소포우편물", "국제소포"], difficulty: 2 },
      { category: "우편 발송 준비물", words: ["우편봉투", "우표", "주소라벨", "충격방지봉투"], difficulty: 3 },
      { category: "택배 수령 확인", words: ["수취인서명", "본인인증", "배송조회", "수령장소확인"], difficulty: 4 },
    ],
  },
  {
    id: 256,
    groups: [
      { category: "요가 기본 도구", words: ["요가매트", "요가블록", "요가스트랩", "요가볼스터"], difficulty: 1 },
      { category: "요가 호흡법", words: ["복식호흡", "교대비공호흡", "우짜이호흡", "불꽃호흡"], difficulty: 2 },
      { category: "요가 서기 자세", words: ["산자세", "전사자세", "나무자세", "의자자세"], difficulty: 3 },
      { category: "요가 수련 마무리", words: ["사바사나", "명상", "호흡정리", "이완스트레칭"], difficulty: 4 },
    ],
  },
  {
    id: 257,
    groups: [
      { category: "연극 무대 구조", words: ["무대날개", "무대전면", "무대후면", "무대승강장"], difficulty: 1 },
      { category: "연극 조명 장비", words: ["팔로스폿", "디머", "고보", "DMX컨트롤러"], difficulty: 2 },
      { category: "연극 제작 스태프", words: ["조연출", "의상디자이너", "분장사", "음향오퍼레이터"], difficulty: 3 },
      { category: "공연 시작 전 신호", words: ["하우스오픈", "1종벨", "2종벨", "커튼업"], difficulty: 4 },
    ],
  },
  {
    id: 258,
    groups: [
      { category: "이사 포장 자재", words: ["이사박스", "버블랩", "박스테이프", "완충종이"], difficulty: 1 },
      { category: "이사 전 주소 변경", words: ["전입신고", "우편물전송신청", "전기명의변경", "인터넷이전신청"], difficulty: 2 },
      { category: "이사 당일 확인 사항", words: ["가스밸브잠금", "계량기검침", "파손확인", "열쇠인수"], difficulty: 3 },
      { category: "새집 청소 구역", words: ["싱크대내부", "창문레일", "욕실배수구", "붙박이장"], difficulty: 4 },
    ],
  },
  {
    id: 259,
    groups: [
      { category: "자전거 구동계 부품", words: ["체인링", "프리휠바디", "뒷변속기", "크랭크암"], difficulty: 1 },
      { category: "자전거 제동 장치", words: ["브레이크슈", "브레이크패드", "디스크로터", "브레이크캘리퍼"], difficulty: 2 },
      { category: "자전거 주행 전 점검", words: ["타이어압력확인", "브레이크작동확인", "체인오일점검", "안장높이확인"], difficulty: 3 },
      { category: "자전거 휴대 공구", words: ["육각렌치세트", "타이어부트", "휴대펌프", "체인툴"], difficulty: 4 },
    ],
  },
  {
    id: 260,
    groups: [
      { category: "도자기 제작 도구", words: ["도예물레", "조각칼", "도예용스펀지", "흙반죽판"], difficulty: 1 },
      { category: "도자기 성형 기법", words: ["물레성형", "판성형", "코일링", "석고틀성형"], difficulty: 2 },
      { category: "도자기 표면 장식", words: ["청화", "분청", "철화", "빗살무늬"], difficulty: 3 },
      { category: "도자기 가마 소성 단계", words: ["초벌소성", "유약시유", "재벌소성", "냉각"], difficulty: 4 },
    ],
  },
  {
    id: 261,
    groups: [
      { category: "세탁 준비 용품", words: ["세탁망", "빨래비누", "세제뚜껑", "빨래바구니"], difficulty: 1 },
      { category: "세탁기 코스", words: ["표준코스", "삶음코스", "급속코스", "헹굼탈수코스"], difficulty: 2 },
      { category: "의류 관리 표시", words: ["물세탁표시", "드라이클리닝표시", "표백금지표시", "다림질표시"], difficulty: 3 },
      { category: "빨래 건조 방법", words: ["자연건조", "건조기건조", "그늘건조", "평평건조"], difficulty: 4 },
    ],
  },
  {
    id: 262,
    groups: [
      { category: "암벽등반 안전 장비", words: ["클라이밍하네스", "암벽헬멧", "확보기", "잠금카라비너"], difficulty: 1 },
      { category: "암벽등반 로프 장비", words: ["다이내믹로프", "퀵드로", "슬링", "초크백"], difficulty: 2 },
      { category: "암벽등반 기본 동작", words: ["클리핑", "빌레이", "래펠", "크랙등반"], difficulty: 3 },
      { category: "실내 클라이밍 홀드", words: ["저그홀드", "크림프홀드", "슬로퍼홀드", "포켓홀드"], difficulty: 4 },
    ],
  },
  {
    id: 263,
    groups: [
      { category: "초콜릿 만들기 도구", words: ["중탕볼", "폴리카보네이트몰드", "초콜릿온도계", "실리콘주걱"], difficulty: 1 },
      { category: "초콜릿의 원재료", words: ["카카오매스", "코코아버터", "설탕", "레시틴"], difficulty: 2 },
      { category: "초콜릿 제조 과정", words: ["템퍼링", "몰딩", "결정화", "탈형"], difficulty: 3 },
      { category: "초콜릿 장식 재료", words: ["견과류토핑", "동결건조딸기", "코코아닙스", "식용금박"], difficulty: 4 },
    ],
  },
  {
    id: 264,
    groups: [
      { category: "다도 기본 도구", words: ["다관", "다완", "차탁", "차칙"], difficulty: 1 },
      { category: "차 우리는 물", words: ["정수물", "샘물", "연수", "경수"], difficulty: 2 },
      { category: "차 우리기 순서", words: ["다관데우기", "찻잎넣기", "물붓기", "차따르기"], difficulty: 3 },
      { category: "한국 전통차", words: ["유자차", "오미자차", "생강차", "모과차"], difficulty: 4 },
    ],
  },
  {
    id: 265,
    groups: [
      { category: "요트의 주요 부위", words: ["마스트", "선체", "용골", "조타실"], difficulty: 1 },
      { category: "요트 조종 장비", words: ["돛", "윈치", "붐", "키손잡이"], difficulty: 2 },
      { category: "요트 항해 동작", words: ["태킹", "자이빙", "리프", "정박"], difficulty: 3 },
      { category: "요트 안전 장비", words: ["구명뗏목", "신호탄", "방수무전기", "조난신호등"], difficulty: 4 },
    ],
  },
  {
    id: 266,
    groups: [
      { category: "집 청소 도구", words: ["극세사걸레", "먼지털이개", "청소용앞치마", "틈새브러시"], difficulty: 1 },
      { category: "청소 세제 종류", words: ["중성세제", "베이킹소다", "구연산", "산소계표백제"], difficulty: 2 },
      { category: "욕실 청소 구역", words: ["거울", "욕조", "변기", "샤워부스"], difficulty: 3 },
      { category: "청소 순서", words: ["환기", "정리정돈", "세제도포", "마른걸레질"], difficulty: 4 },
    ],
  },
  {
    id: 267,
    groups: [
      { category: "프레젠테이션 슬라이드 구성", words: ["표지슬라이드", "목차슬라이드", "전환슬라이드", "마무리슬라이드"], difficulty: 1 },
      { category: "프레젠테이션 시각 자료", words: ["산점도", "히트맵", "순서도", "피라미드도표"], difficulty: 2 },
      { category: "프레젠테이션 전달 방법", words: ["시선맞추기", "핵심강조", "질문유도", "시간배분"], difficulty: 3 },
      { category: "슬라이드 디자인 원칙", words: ["글꼴통일", "색상수제한", "줄간격", "정보위계"], difficulty: 4 },
    ],
  },
  {
    id: 268,
    groups: [
      { category: "바둑 대국 용품", words: ["바둑판", "흑번", "백번", "바둑시계"], difficulty: 1 },
      { category: "바둑 돌의 상태", words: ["활석", "사석", "단수", "패싸움"], difficulty: 2 },
      { category: "바둑 기본 전술", words: ["축", "장문", "환격", "끊기"], difficulty: 3 },
      { category: "바둑 대국 결과", words: ["불계승", "계가", "반집승", "덤"], difficulty: 4 },
    ],
  },
  {
    id: 269,
    groups: [
      { category: "기타의 주요 부위", words: ["헤드스톡", "핑거보드", "프렛", "사운드홀"], difficulty: 1 },
      { category: "기타 연주 보조 도구", words: ["피크", "카포", "튜너", "기타스트랩"], difficulty: 2 },
      { category: "기타 주법", words: ["핑거스타일", "스트로크", "해머링온", "풀링오프"], difficulty: 3 },
      { category: "기타 코드 유형", words: ["메이저코드", "마이너코드", "세븐스코드", "서스포코드"], difficulty: 4 },
    ],
  },
  {
    id: 270,
    groups: [
      { category: "클로즈업 마술 소품", words: ["트럼프카드", "마술동전", "실크손수건", "스펀지공"], difficulty: 1 },
      { category: "무대 마술 장치", words: ["마술지팡이", "마술상자", "비둘기케이지", "검상자"], difficulty: 2 },
      { category: "대형 마술 연출", words: ["사람절단", "공중부양", "순간이동", "탈출마술"], difficulty: 3 },
      { category: "마술 공연 진행 요소", words: ["관객선정", "연출음악", "조명전환", "커튼콜"], difficulty: 4 },
    ],
  },
  {
    id: 271,
    groups: [
      { category: "태권도 수련 복장", words: ["도복", "태권도띠", "호구", "팔보호대"], difficulty: 1 },
      { category: "태권도 기본 발차기", words: ["앞차기", "돌려차기", "옆차기", "뒤차기"], difficulty: 2 },
      { category: "태권도 품새 동작", words: ["막기", "지르기", "손날치기", "주춤서기"], difficulty: 3 },
      { category: "태권도 승급 띠 색상", words: ["흰띠", "노란띠", "파란띠", "검은띠"], difficulty: 4 },
    ],
  },
  {
    id: 272,
    groups: [
      { category: "수묵화 기본 도구", words: ["송연묵", "먹갈이돌", "모필", "먹물접시"], difficulty: 1 },
      { category: "수묵화 화제", words: ["매화", "난초", "국화", "대나무"], difficulty: 2 },
      { category: "수묵화 붓질 기법", words: ["농묵", "담묵", "갈필", "파묵"], difficulty: 3 },
      { category: "수묵 산수화 화면 구성", words: ["원경", "중경", "근경", "낙관"], difficulty: 4 },
    ],
  },
  {
    id: 273,
    groups: [
      { category: "국궁 사격 장비", words: ["각궁", "죽시", "화살통", "깍지"], difficulty: 1 },
      { category: "국궁장 시설", words: ["사궁", "과녁판", "관덕정", "발시선"], difficulty: 2 },
      { category: "국궁 사법 순서", words: ["정좌", "거궁", "만작", "발시"], difficulty: 3 },
      { category: "국궁장 안전 수칙", words: ["활점검", "안전선준수", "회수신호", "사격중지"], difficulty: 4 },
    ],
  },
  {
    id: 274,
    groups: [
      { category: "김밥 밥 양념", words: ["참기름", "깨소금", "천일염", "현미식초"], difficulty: 1 },
      { category: "김밥 기본 속재료", words: ["단무지", "시금치나물", "당근채", "우엉조림"], difficulty: 2 },
      { category: "김밥 말기 도구", words: ["김발", "밥주걱", "김밥칼", "위생장갑"], difficulty: 3 },
      { category: "김밥 보관 방법", words: ["랩포장", "밀폐용기", "아이스팩", "냉장보관"], difficulty: 4 },
    ],
  },
  {
    id: 275,
    groups: [
      { category: "미니어처 제작 공구", words: ["모형니퍼", "정밀핀셋", "모형줄", "플라스틱접착제"], difficulty: 1 },
      { category: "미니어처 제작 재료", words: ["플라스틱판", "황동선", "에폭시퍼티", "데칼필름"], difficulty: 2 },
      { category: "미니어처 조립 작업", words: ["게이트정리", "사포질", "마스킹", "먹선넣기"], difficulty: 3 },
      { category: "미니어처 전시 구성", words: ["디오라마", "베이스판", "아크릴케이스", "작품명판"], difficulty: 4 },
    ],
  },
  {
    id: 276,
    groups: [
      { category: "등대의 외부 구조", words: ["등탑", "안전난간", "출입문", "등롱실"], difficulty: 1 },
      { category: "등대 항로 표지 장비", words: ["등명기", "회전렌즈", "무신호기", "전파표지"], difficulty: 2 },
      { category: "등대 관리 업무", words: ["점등확인", "전원점검", "운영일지", "풍향확인"], difficulty: 3 },
      { category: "해안 등대 안전 시설", words: ["방파제", "구조사다리", "비상통로", "추락주의표지"], difficulty: 4 },
    ],
  },
  {
    id: 277,
    groups: [
      { category: "탈춤에 쓰는 탈", words: ["양반탈", "각시탈", "할미탈", "사자탈"], difficulty: 1 },
      { category: "탈춤 연희 복식", words: ["쾌자", "전립", "삼색띠", "버선"], difficulty: 2 },
      { category: "탈춤 반주 악기", words: ["태평소", "소고", "나발", "피리"], difficulty: 3 },
      { category: "탈춤 연희 요소", words: ["길놀이", "춤사위", "재담", "뒤풀이"], difficulty: 4 },
    ],
  },
  {
    id: 278,
    groups: [
      { category: "결혼식 예식 순서", words: ["개식선언", "화촉점화", "성혼선언", "폐식선언"], difficulty: 1 },
      { category: "결혼식 신랑신부 의상", words: ["웨딩드레스", "턱시도", "베일", "부토니에"], difficulty: 2 },
      { category: "결혼식장 장식", words: ["버진로드", "포토월", "꽃아치", "테이블러너"], difficulty: 3 },
      { category: "결혼식 축하 공연", words: ["축가", "축무", "사회자멘트", "행진음악"], difficulty: 4 },
    ],
  },
  {
    id: 279,
    groups: [
      { category: "수목원 관람 시설", words: ["온실", "산책로", "안내센터", "전망데크"], difficulty: 1 },
      { category: "수목원 식물 표지", words: ["식물명찰", "학명표기", "원산지정보", "개화시기"], difficulty: 2 },
      { category: "수목원 식물 관리", words: ["전정", "병해충방제", "토양개량", "관수"], difficulty: 3 },
      { category: "수목원 관람 예절", words: ["식물채집금지", "출입로준수", "반려동물통제", "정숙유지"], difficulty: 4 },
    ],
  },
  {
    id: 280,
    groups: [
      { category: "발레 의상", words: ["토슈즈", "레오타드", "튜튜", "타이츠"], difficulty: 1 },
      { category: "발레 팔 기본 위치", words: ["앙바", "앙스콩드", "앙트루아", "앙오"], difficulty: 2 },
      { category: "발레 기본 동작", words: ["플리에", "탕뒤", "롱드장브", "바트망"], difficulty: 3 },
      { category: "발레단의 공연 역할", words: ["프리마발레리나", "코르드발레", "솔리스트", "안무가"], difficulty: 4 },
    ],
  },
  {
    id: 281,
    groups: [
      { category: "펜싱 경기장 표시 설비", words: ["펜싱피스트", "득점표시장치", "전기릴", "바닥케이블"], difficulty: 1 },
      { category: "펜싱 보호 장비", words: ["펜싱마스크", "펜싱재킷", "펜싱글러브", "가슴보호대"], difficulty: 2 },
      { category: "펜싱 득점 판정 용어", words: ["우선권", "유효면", "무효타", "동시타"], difficulty: 3 },
      { category: "펜싱 기본 기술", words: ["찌르기", "베기", "파라드", "반격"], difficulty: 4 },
    ],
  },
  {
    id: 282,
    groups: [
      { category: "럭비 경기장 구성", words: ["H골대", "터치라인", "트라이라인", "인골"], difficulty: 1 },
      { category: "럭비 선수 포지션", words: ["스크럼하프", "플라이하프", "훅커", "풀백"], difficulty: 2 },
      { category: "럭비 득점 방법", words: ["트라이", "컨버전킥", "페널티킥", "드롭골"], difficulty: 3 },
      { category: "럭비 경기 재개 방식", words: ["스크럼", "라인아웃", "킥오프", "드롭아웃"], difficulty: 4 },
    ],
  },
  {
    id: 283,
    groups: [
      { category: "다트 보드 득점 구역", words: ["싱글", "더블", "트리플", "불스아이"], difficulty: 1 },
      { category: "다트의 구성품", words: ["배럴", "다트축", "날개", "다트팁"], difficulty: 2 },
      { category: "다트 투구 요령", words: ["던지기자세", "시선고정", "목표조준", "릴리스"], difficulty: 3 },
      { category: "다트 게임 규칙", words: ["501게임", "더블아웃", "버스트", "체크아웃"], difficulty: 4 },
    ],
  },
  {
    id: 284,
    groups: [
      { category: "수제 제본 도구", words: ["제본송곳", "실꿰는바늘", "제본가위", "뼈접지기"], difficulty: 1 },
      { category: "수제 제본 재료", words: ["면지", "북클로스", "제본실", "제본풀"], difficulty: 2 },
      { category: "책의 물리적 구조", words: ["앞표지", "뒷표지", "등표지", "책갈피끈"], difficulty: 3 },
      { category: "수제 제본 작업 순서", words: ["용지접기", "속지정렬", "실제본", "책누르기"], difficulty: 4 },
    ],
  },
  {
    id: 285,
    groups: [
      { category: "고고학 발굴 도구", words: ["트로웰", "발굴브러시", "토양체", "측량줄자"], difficulty: 1 },
      { category: "고고학 발굴 기록", words: ["발굴구획도", "지층단면도", "현장사진", "유물등록번호"], difficulty: 2 },
      { category: "고고학 연대 측정법", words: ["방사성탄소연대측정", "층위분석", "연륜연대측정", "열발광연대측정"], difficulty: 3 },
      { category: "출토 유물 보존·관리 과정", words: ["유물세척", "파편접합", "결손복원", "수장고보관"], difficulty: 4 },
    ],
  },
  {
    id: 286,
    groups: [
      { category: "미술관 관람 시설", words: ["전시실", "도슨트데스크", "물품보관함", "관람벤치"], difficulty: 1 },
      { category: "미술 작품 설명문 항목", words: ["작품제목", "작가이름", "완성연도", "매체표기"], difficulty: 2 },
      { category: "미술관 전시 유형", words: ["상설전", "기획전", "특별전", "순회전"], difficulty: 3 },
      { category: "미술관 관람 예절", words: ["작품손대지않기", "보조광금지", "음료반입금지", "촬영안내따르기"], difficulty: 4 },
    ],
  },
  {
    id: 287,
    groups: [
      { category: "동물원 동물 사육 시설", words: ["방사장", "실외운동장", "야간사", "번식장"], difficulty: 1 },
      { category: "동물원 동물 관리 업무", words: ["급이", "청소", "체중측정", "질병관찰"], difficulty: 2 },
      { category: "동물원 사육 도구", words: ["먹이통", "포획망", "사료삽", "보온등"], difficulty: 3 },
      { category: "동물원 관람 수칙", words: ["관람동선준수", "먹이주기금지", "유리두드리기금지", "관람선넘지않기"], difficulty: 4 },
    ],
  },
  {
    id: 288,
    groups: [
      { category: "샌드위치용 빵", words: ["브리오슈", "피타브레드", "잉글리시머핀", "프레첼롤"], difficulty: 1 },
      { category: "샌드위치 속재료", words: ["로스트비프", "에멘탈치즈", "루콜라", "아보카도슬라이스"], difficulty: 2 },
      { category: "샌드위치 스프레드", words: ["아이올리", "타르타르소스", "바질페스토", "크림치즈스프레드"], difficulty: 3 },
      { category: "샌드위치 만들기·포장 용품", words: ["샌드위치프레스", "빵자르는칼", "속재료집게", "종이포장지"], difficulty: 4 },
    ],
  },
  {
    id: 289,
    groups: [
      { category: "유도 수련 준비물", words: ["유도복", "유도띠", "손가락테이프", "유도슬리퍼"], difficulty: 1 },
      { category: "유도 메치기 기술", words: ["업어치기", "허리후리기", "밭다리걸기", "안다리후리기"], difficulty: 2 },
      { category: "유도 굳히기 기술", words: ["누르기", "조르기", "꺾기", "뒤집기"], difficulty: 3 },
      { category: "유도 경기 판정", words: ["한판", "절반", "지도", "반칙패"], difficulty: 4 },
    ],
  },
  {
    id: 290,
    groups: [
      { category: "선거 참여에 쓰는 물품", words: ["투표용지","기표용구","투표함","투표안내문"], difficulty: 1 },
      { category: "선거 후보 등록 서류", words: ["후보자등록신청서","추천인명부","기탁금납부증명서","재산신고서"], difficulty: 2 },
      { category: "선거 운동 방식", words: ["유세차량","벽보게시","명함배부","토론회참석"], difficulty: 3 },
      { category: "개표 절차", words: ["투표지분류","득표수집계","참관인확인","당선인공고"], difficulty: 4 },
    ],
  },
  {
    id: 291,
    groups: [
      { category: "수어 표현의 구성 요소", words: ["손모양","손위치","손움직임","얼굴표정"], difficulty: 1 },
      { category: "수어 통역 환경 장비", words: ["수어통역부스","영상카메라","모니터화면","링라이트"], difficulty: 2 },
      { category: "수어로 표현하는 인사", words: ["안녕하세요","감사합니다","반갑습니다","안녕히가세요"], difficulty: 3 },
      { category: "수어 통역 서비스가 제공되는 곳", words: ["관공서민원창구","병원진료실","법원심문실","방송뉴스"], difficulty: 4 },
    ],
  },
  {
    id: 292,
    groups: [
      { category: "초밥 만들기 도구", words: ["샤리통","초밥발","스시칼","초밥집게"], difficulty: 1 },
      { category: "생선 초밥 재료", words: ["참치뱃살","광어회","연어회","삶은새우"], difficulty: 2 },
      { category: "초밥 곁들임", words: ["초생강","락교","간장종지","와사비페이스트"], difficulty: 3 },
      { category: "초밥 종류", words: ["니기리즈시","군함말이","마키즈시","후토마키"], difficulty: 4 },
    ],
  },
  {
    id: 293,
    groups: [
      { category: "놀이공원 입장 시설", words: ["입장권창구","입장게이트","입장팔찌","안내지도"], difficulty: 1 },
      { category: "놀이공원 탑승 기구", words: ["롤러코스터","회전목마","바이킹","범퍼카"], difficulty: 2 },
      { category: "놀이공원 대기 안내", words: ["대기줄","탑승제한","대기시간표시","키측정표"], difficulty: 3 },
      { category: "놀이기구 안전 수칙", words: ["안전바잠그기","소지품보관","운행중일어서지않기","탑승제한따르기"], difficulty: 4 },
    ],
  },
  {
    id: 294,
    groups: [
      { category: "다큐멘터리 촬영 장비", words: ["무선핀마이크","어깨리그","윈드스크린","휴대용녹음기"], difficulty: 1 },
      { category: "다큐멘터리 기획 자료", words: ["사전조사","인터뷰질문지","촬영계획표","출연동의서"], difficulty: 2 },
      { category: "다큐멘터리 편집 요소", words: ["내레이션","타임코드","인터뷰컷","삽입화면"], difficulty: 3 },
      { category: "다큐멘터리 제작 단계", words: ["주제선정","현장취재","편집본검토","최종상영"], difficulty: 4 },
    ],
  },
  {
    id: 295,
    groups: [
      { category: "엘리베이터 내부 설비", words: ["층수버튼","비상통화장치","손잡이난간","거울판"], difficulty: 1 },
      { category: "엘리베이터 운행 부품", words: ["권상기","와이어로프","균형추","도어모터"], difficulty: 2 },
      { category: "엘리베이터 안전 장치", words: ["과속조절기","비상정지장치","도어센서","완충기"], difficulty: 3 },
      { category: "엘리베이터 고장 시 행동", words: ["비상벨누르기","구조요청","문강제개방금지","안내방송듣기"], difficulty: 4 },
    ],
  },
  {
    id: 296,
    groups: [
      { category: "파충류 사육장 환경", words: ["테라리움","사육모래","은신동굴","온습도계"], difficulty: 1 },
      { category: "파충류 보온 장비", words: ["열등","히팅패드","온도조절기","자외선등"], difficulty: 2 },
      { category: "파충류 먹이 종류", words: ["귀뚜라미","밀웜","냉동쥐","잎채소"], difficulty: 3 },
      { category: "파충류 건강 관찰 항목", words: ["탈피상태","먹이섭취량","배설물상태","활동성"], difficulty: 4 },
    ],
  },
  {
    id: 297,
    groups: [
      { category: "천연 염색 재료", words: ["쪽풀","치자열매","소목","양파껍질"], difficulty: 1 },
      { category: "천연 염색 도구", words: ["염색솥","면보자기","나무주걱","염색집게"], difficulty: 2 },
      { category: "천연 염색 매염제", words: ["백반","황산철","식초","콩즙"], difficulty: 3 },
      { category: "천연 염색 작업 순서", words: ["천삶기","염액만들기","천담그기","그늘말리기"], difficulty: 4 },
    ],
  },
  {
    id: 298,
    groups: [
      { category: "헬리콥터 외부 부위", words: ["주회전날개","꼬리회전날개","착륙스키드","조종석창"], difficulty: 1 },
      { category: "헬리콥터 조종 장치", words: ["조종간","컬렉티브레버","방향조종페달","스로틀"], difficulty: 2 },
      { category: "헬리콥터 비행 단계", words: ["시동","제자리비행","상승비행","착륙"], difficulty: 3 },
      { category: "헬리콥터 구조 임무 장비", words: ["구조호이스트","들것","구조하네스","응급의료가방"], difficulty: 4 },
    ],
  },
  {
    id: 299,
    groups: [
      { category: "해수욕장 편의 시설", words: ["옷갈아입는곳","샤워장","파라솔대여소","발씻는곳"], difficulty: 1 },
      { category: "해수욕장 물놀이 용품", words: ["튜브","수영셔츠","비치타월","방수팩"], difficulty: 2 },
      { category: "해수욕장 안전 표지", words: ["이안류경고깃발","수심안내판","입수금지선","안전요원초소"], difficulty: 3 },
      { category: "바다 물놀이 안전 행동", words: ["준비운동","지정구역수영","음주입수금지","기상변화확인"], difficulty: 4 },
    ],
  },
  {
    id: 300,
    groups: [
      { category: "호텔 객실 비품", words: ["객실카드키", "미니바", "객실금고", "목욕가운"], difficulty: 1 },
      { category: "호텔 욕실 어메니티", words: ["컨디셔너", "샤워캡", "바디로션", "면도키트"], difficulty: 2 },
      { category: "호텔 부대시설", words: ["피트니스센터", "비즈니스센터", "연회장", "라운지바"], difficulty: 3 },
      { category: "호텔 체크인 절차", words: ["예약조회", "신분증확인", "보증금결제", "조식안내"], difficulty: 4 },
    ],
  },
  {
    id: 301,
    groups: [
      { category: "수산시장 판매 수산물", words: ["꽃게", "전복", "낙지", "도미"], difficulty: 1 },
      { category: "수산시장 손질 도구", words: ["생선비늘치기", "회칼", "수산물집게", "고무앞치마"], difficulty: 2 },
      { category: "수산시장 활어 보관 설비", words: ["활어수조", "에어스톤", "순환펌프", "수질여과기"], difficulty: 3 },
      { category: "수산시장 구매 과정", words: ["시세확인", "무게달기", "손질주문", "포장수령"], difficulty: 4 },
    ],
  },
  {
    id: 302,
    groups: [
      { category: "피크닉 자리 마련 용품", words: ["피크닉매트", "접이식의자", "파라솔", "보냉가방"], difficulty: 1 },
      { category: "피크닉 음식 용기", words: ["도시락통", "종이접시", "나무포크", "음료컵"], difficulty: 2 },
      { category: "피크닉 놀이 도구", words: ["프리스비", "고리던지기", "연날리기", "비눗방울"], difficulty: 3 },
      { category: "피크닉 뒤 정리 행동", words: ["음식물분리", "쓰레기봉투에담기", "자리닦기", "돗자리털기"], difficulty: 4 },
    ],
  },
  {
    id: 303,
    groups: [
      { category: "택시 호출 정보", words: ["출발지입력", "도착지입력", "차종선택", "호출확정"], difficulty: 1 },
      { category: "택시 내부 설비", words: ["요금미터기", "조수석칸막이", "카드결제단말기", "비상호출버튼"], difficulty: 2 },
      { category: "택시 요금 구성", words: ["기본요금", "거리요금", "시간요금", "심야할증"], difficulty: 3 },
      { category: "택시 하차 전 확인", words: ["목적지도착확인", "결제수단선택", "영수증요청", "소지품확인"], difficulty: 4 },
    ],
  },
  {
    id: 304,
    groups: [
      { category: "드럼 세트의 북", words: ["베이스드럼", "스네어드럼", "탐탐", "플로어탐"], difficulty: 1 },
      { category: "드럼 세트의 심벌", words: ["하이햇", "크래시심벌", "라이드심벌", "스플래시심벌"], difficulty: 2 },
      { category: "드럼 연주 보조 도구", words: ["드럼스틱", "브러시스틱", "드럼페달", "메트로놈"], difficulty: 3 },
      { category: "드럼 연주 기법", words: ["림샷", "고스트노트", "플램", "드럼롤"], difficulty: 4 },
    ],
  },
  {
    id: 305,
    groups: [
      { category: "수제 양초 기본 재료", words: ["소이왁스", "캔들심지", "향료오일", "염료칩"], difficulty: 1 },
      { category: "수제 양초 제작 도구", words: ["왁스용탕기", "심지탭", "계량비커", "젓개"], difficulty: 2 },
      { category: "수제 양초 제작 과정", words: ["왁스녹이기", "향료섞기", "심지고정", "양초굳히기"], difficulty: 3 },
      { category: "수제 양초 포장 요소", words: ["유리용기", "라벨스티커", "포장완충재", "선물상자"], difficulty: 4 },
    ],
  },
  {
    id: 306,
    groups: [
      { category: "유리공예 안전 장비", words: ["보안면", "방열장갑", "보호가운", "방진마스크"], difficulty: 1 },
      { category: "유리공예 열가공 도구", words: ["가스버너", "블로우파이프", "성형집게", "흑연패들"], difficulty: 2 },
      { category: "유리공예 장식 재료", words: ["유리프릿", "유리봉", "금박조각", "유리물감"], difficulty: 3 },
      { category: "유리공예 제작 과정", words: ["유리가열", "공기불어넣기", "형태다듬기", "서서히식히기"], difficulty: 4 },
    ],
  },
  {
    id: 307,
    groups: [
      { category: "마라톤 주행 복장", words: ["러닝셔츠", "기능성양말", "러닝모자", "암슬리브"], difficulty: 1 },
      { category: "마라톤 휴대 용품", words: ["러닝벨트", "러닝플라스크", "에너지젤", "스포츠시계"], difficulty: 2 },
      { category: "마라톤 코스 시설", words: ["출발아치", "급수대", "반환점", "기록측정매트"], difficulty: 3 },
      { category: "마라톤 거리 종목", words: ["풀코스", "하프코스", "10킬로미터", "5킬로미터"], difficulty: 4 },
    ],
  },
  {
    id: 308,
    groups: [
      { category: "정수기 출수 선택", words: ["냉수", "온수", "정수", "미온수"], difficulty: 1 },
      { category: "정수기 주요 부품", words: ["정수필터", "저수조", "출수코크", "물받이판"], difficulty: 2 },
      { category: "정수기 위생 관리", words: ["필터교체", "코크세척", "물탱크소독", "누수점검"], difficulty: 3 },
      { category: "정수기 렌털 서비스", words: ["설치예약", "정기방문", "렌털계약", "해지신청"], difficulty: 4 },
    ],
  },
  {
    id: 309,
    groups: [
      { category: "피자 도우 재료", words: ["00밀가루", "드라이이스트", "미지근한물", "도우소금"], difficulty: 1 },
      { category: "피자용 고기 토핑", words: ["페퍼로니", "살라미", "하몽", "안초비"], difficulty: 2 },
      { category: "피자용 치즈", words: ["부라타", "파르미자노레자노", "스카모르차", "탈레조"], difficulty: 3 },
      { category: "피자 만들기 도구", words: ["피자스톤", "도우스크래퍼", "피자필", "피자커터"], difficulty: 4 },
    ],
  },
  {
    id: 310,
    groups: [
      { category: "졸업식 복장", words: ["학사모", "학사복", "졸업가운", "장식술"], difficulty: 1 },
      { category: "졸업식 행사 순서", words: ["개식사", "국민의례", "학위수여", "교가제창"], difficulty: 2 },
      { category: "졸업 기념촬영 준비물", words: ["졸업증서", "꽃다발", "학위기케이스", "카메라삼각대"], difficulty: 3 },
      { category: "졸업식 뒤 감사 인사", words: ["감사편지쓰기", "친구와인사", "교수님께인사", "가족식사"], difficulty: 4 },
    ],
  },
  {
    id: 311,
    groups: [
      { category: "법정 안의 자리", words: ["재판장석", "증인석", "방청석", "법대"], difficulty: 1 },
      { category: "민사재판 서류", words: ["소송위임장", "답변서", "증거목록", "준비서면"], difficulty: 2 },
      { category: "재판 진행 절차", words: ["개정", "증인신문", "변론", "선고"], difficulty: 3 },
      { category: "법정에 참여하는 사람", words: ["재판장", "공소담당검사", "변호인", "법정경위"], difficulty: 4 },
    ],
  },
  {
    id: 312,
    groups: [
      { category: "궁궐의 주요 공간", words: ["궁궐정문", "정전", "편전", "후원"], difficulty: 1 },
      { category: "궁궐 관람 안내물", words: ["해설안내판", "관람동선", "궁궐관람표", "해설수신기"], difficulty: 2 },
      { category: "궁궐에서 열리는 전통 행사", words: ["수문장교대식", "궁중문화행사", "전통복식체험", "야간개장"], difficulty: 3 },
      { category: "궁궐 관람 예절", words: ["문화재손대지않기", "출입금지구역지키기", "안내선따르기", "정숙하게관람하기"], difficulty: 4 },
    ],
  },
  {
    id: 313,
    groups: [
      { category: "영화관 입장 전 확인 사항", words: ["상영시간", "상영관번호", "좌석번호", "관람등급"], difficulty: 1 },
      { category: "영화관 매점 메뉴", words: ["팝콘", "나초", "치즈스틱", "오징어구이"], difficulty: 2 },
      { category: "영화 상영관 설비", words: ["대형은막", "디지털영사기", "서라운드스피커", "리클라이너좌석"], difficulty: 3 },
      { category: "영화관 관람 예절", words: ["휴대전화무음", "상영중대화금지", "앞좌석발차기금지", "쓰레기가져가기"], difficulty: 4 },
    ],
  },
  {
    id: 314,
    groups: [
      { category: "콘서트 예매 단계", words: ["예매처접속", "예매대기열통과", "좌석선택", "결제완료"], difficulty: 1 },
      { category: "콘서트 입장에 필요한 것", words: ["QR입장코드", "예매내역화면", "공식응원봉", "공연장팔찌"], difficulty: 2 },
      { category: "콘서트 무대 설비", words: ["메인무대", "돌출무대", "대형전광판", "스피커타워"], difficulty: 3 },
      { category: "콘서트장 관람 수칙", words: ["공연중촬영금지", "지정좌석준수", "비상통로확보", "퇴장질서유지"], difficulty: 4 },
    ],
  },
  {
    id: 315,
    groups: [
      { category: "운전면허 시험 접수 서류", words: ["응시원서", "증명사진", "접수번호", "응시수수료"], difficulty: 1 },
      { category: "운전 기능시험 조작 장치", words: ["좌석조절레버", "방향지시등", "변속레버", "주차브레이크"], difficulty: 2 },
      { category: "도로주행 시험 평가 항목", words: ["차로변경", "교차로통과", "T자주차", "유턴"], difficulty: 3 },
      { category: "운전면허 종류", words: ["1종보통", "2종보통", "1종대형", "2종소형"], difficulty: 4 },
    ],
  },
  {
    id: 316,
    groups: [
      { category: "에스프레소 추출 장비", words: ["반자동커피기계", "그라인더", "포터필터", "탬퍼"], difficulty: 1 },
      { category: "우유 거품 만들기 도구", words: ["스팀완드", "밀크피처", "우유온도측정계", "마이크로폼"], difficulty: 2 },
      { category: "에스프레소 음료 종류", words: ["마키아토", "코르타도", "피콜로라테", "아포가토"], difficulty: 3 },
      { category: "커피 주문 때 고르는 항목", words: ["원두선택", "샷추가", "시럽변경", "얼음양조절"], difficulty: 4 },
    ],
  },
  {
    id: 317,
    groups: [
      { category: "소방관 개인 보호 장비", words: ["방염두건", "공기통배낭", "소방안전화", "화재진압용헬멧"], difficulty: 1 },
      { category: "화재 진압 장비", words: ["소방호스", "관창", "소화전", "포소화약제"], difficulty: 2 },
      { category: "소방차 종류", words: ["펌프차", "물탱크차", "굴절사다리차", "구조공작차"], difficulty: 3 },
      { category: "119 신고 때 알려야 할 정보", words: ["화재발생장소", "건물층수", "연소물질", "고립인원"], difficulty: 4 },
    ],
  },
  {
    id: 318,
    groups: [
      { category: "헌혈 전 건강 확인", words: ["혈압측정", "혈액형검사", "헤모글로빈검사", "문진표작성"], difficulty: 1 },
      { category: "헌혈 과정에서 쓰는 물품", words: ["채혈침", "혈액팩", "지혈밴드", "알코올스왑"], difficulty: 2 },
      { category: "헌혈 뒤 휴게 공간 제공품", words: ["과일주스", "과자", "기념품", "헌혈증서"], difficulty: 3 },
      { category: "헌혈 뒤 지켜야 할 행동", words: ["물마시기", "충분히쉬기", "음주피하기", "격한운동피하기"], difficulty: 4 },
    ],
  },
  {
    id: 319,
    groups: [
      { category: "지하철역 승객 시설", words: ["승하차게이트", "교통카드충전기", "무인발권기", "짐보관사물함"], difficulty: 1 },
      { category: "지하철 승강장 안내물", words: ["노선도", "열차도착안내판", "승차위치표시", "안전문"], difficulty: 2 },
      { category: "지하철 객차 내부 설비", words: ["손잡이", "우선석", "휠체어전용공간", "비상인터폰"], difficulty: 3 },
      { category: "지하철 이용 예절", words: ["먼저내리기", "한줄로서기", "백팩앞으로메기", "통화자제하기"], difficulty: 4 },
    ],
  },
  {
    id: 320,
    groups: [
      { category: "주민센터에서 처리하는 민원", words: ["전입신고창구", "주민등록등본발급", "인감증명발급", "복지상담창구"], difficulty: 1 },
      { category: "주민센터 민원 신청 준비물", words: ["대리인신분증", "도장", "위임장", "수수료"], difficulty: 2 },
      { category: "주민센터 무인민원발급기 서비스", words: ["등본출력", "가족관계증명서출력", "지방세증명출력", "제적등본출력"], difficulty: 3 },
      { category: "주민센터 민원 처리 절차", words: ["번호표뽑기", "신청서작성", "본인확인", "서류수령"], difficulty: 4 },
    ],
  },
  {
    id: 321,
    groups: [
      { category: "자동차 보험 보장 항목", words: ["대인배상", "대물배상", "자기신체사고", "자기차량손해"], difficulty: 1 },
      { category: "교통사고 현장 조치", words: ["비상등켜기", "삼각대설치", "부상자확인", "경찰신고"], difficulty: 2 },
      { category: "자동차 보험 사고 접수 정보", words: ["사고일시", "발생지점", "상대차량번호", "충돌상황"], difficulty: 3 },
      { category: "자동차 보험 계약 정보", words: ["보험기간", "피보험자", "자기부담금", "특약"], difficulty: 4 },
    ],
  },
  {
    id: 322,
    groups: [
      { category: "노래방 실내 장비", words: ["노래선곡기", "무선마이크", "리모컨", "점수화면"], difficulty: 1 },
      { category: "노래방 이용 요금 방식", words: ["시간제요금", "곡당요금", "주간할인", "현금결제"], difficulty: 2 },
      { category: "노래 선곡 화면 항목", words: ["가수이름검색", "곡제목검색", "인기차트", "예약목록"], difficulty: 3 },
      { category: "노래방 이용 예절", words: ["마이크돌려쓰기", "예약순서지키기", "음량조절하기", "실내금연"], difficulty: 4 },
    ],
  },
  {
    id: 323,
    groups: [
      { category: "3D 프린터 주요 부품", words: ["압출기", "노즐", "빌드플레이트", "필라멘트릴"], difficulty: 1 },
      { category: "3D 프린팅 재료", words: ["PLA필라멘트", "ABS필라멘트", "레진", "서포트재"], difficulty: 2 },
      { category: "3D 모델링 파일 형식", words: ["STL", "OBJ", "3MF", "G코드"], difficulty: 3 },
      { category: "3D 프린팅 작업 순서", words: ["모델설계", "슬라이싱", "출력시작", "후처리"], difficulty: 4 },
    ],
  },
  {
    id: 324,
    groups: [
      { category: "취업 면접 복장", words: ["정장재킷", "단색셔츠", "면접용구두", "서류가방"], difficulty: 1 },
      { category: "면접 전 준비 자료", words: ["이력서", "자기소개서", "포트폴리오", "채용공고"], difficulty: 2 },
      { category: "면접에서 받는 질문", words: ["지원동기", "직무경험", "장단점", "입사후포부"], difficulty: 3 },
      { category: "면접 뒤 행동", words: ["감사메일보내기", "결과일정확인", "경험복기", "추가서류제출"], difficulty: 4 },
    ],
  },
  {
    id: 325,
    groups: [
      { category: "스마트홈 제어 기기", words: ["스마트스피커", "스마트리모컨", "홈게이트웨이", "월패드"], difficulty: 1 },
      { category: "스마트홈 연결 가전", words: ["자동청소로봇", "스마트조명", "스마트플러그", "스마트도어록"], difficulty: 2 },
      { category: "스마트홈 자동화 조건", words: ["시간예약", "움직임감지", "온도기준", "음성명령"], difficulty: 3 },
      { category: "스마트홈 보안 관리", words: ["비밀번호변경", "펌웨어업데이트", "접근권한설정", "공유기보안"], difficulty: 4 },
    ],
  },
  {
    id: 326,
    groups: [
      { category: "입학식 행사 준비물", words: ["입학통지서", "실내화", "필기도구", "보조가방"], difficulty: 1 },
      { category: "입학식 행사 순서", words: ["신입생입장", "국민의례진행", "교장선생님말씀", "담임소개"], difficulty: 2 },
      { category: "새 학기 교실 물품", words: ["시간표", "이름표", "사물함", "학급게시판"], difficulty: 3 },
      { category: "학교 생활 안내 항목", words: ["급식시간", "등하교시간", "생활규칙", "준비물안내"], difficulty: 4 },
    ],
  },
  {
    id: 327,
    groups: [
      { category: "복싱 선수 보호 장비", words: ["헤드기어", "마우스피스", "핸드랩", "복싱글러브"], difficulty: 1 },
      { category: "복싱 경기장 구성", words: ["복싱링", "코너포스트", "로프", "라운드벨"], difficulty: 2 },
      { category: "복싱 기본 펀치", words: ["잽", "스트레이트", "훅", "어퍼컷"], difficulty: 3 },
      { category: "복싱 경기 판정", words: ["유효타", "다운", "카운트", "판정승"], difficulty: 4 },
    ],
  },
  {
    id: 328,
    groups: [
      { category: "장보기 이동 도구", words: ["접이식쇼핑백", "카트", "장바구니바퀴", "보냉백"], difficulty: 1 },
      { category: "마트 식품 판매 구역", words: ["농산코너", "정육코너", "수산코너", "유제품코너"], difficulty: 2 },
      { category: "장보기 가격 확인물", words: ["진열가격표", "할인스티커", "원산지표시", "유통기한표시"], difficulty: 3 },
      { category: "장보기 결제 단계", words: ["물건담기", "계산대줄서기", "바코드스캔", "영수증받기"], difficulty: 4 },
    ],
  },
  {
    id: 329,
    groups: [
      { category: "도시공원 휴식 시설", words: ["벤치", "정자", "음수대", "그늘막"], difficulty: 1 },
      { category: "도시공원 운동 시설", words: ["평행봉", "팔굽혀펴기기구", "걷기트랙", "야외운동기구"], difficulty: 2 },
      { category: "도시공원 안내 표지", words: ["공원지도", "개방시간안내", "반려동물안내", "금연구역표지"], difficulty: 3 },
      { category: "도시공원 이용 수칙", words: ["잔디밭보호", "분리배출하기", "자전거천천히타기", "야생동물먹이금지"], difficulty: 4 },
    ],
  },
  {
    id: 330,
    groups: [
      { category: "배구 코트 구역", words: ["엔드라인", "공격선", "서브구역", "프리존"], difficulty: 1 },
      { category: "배구 선수 포지션", words: ["토스전담선수", "수비전문선수", "레프트공격수", "센터블로커"], difficulty: 2 },
      { category: "배구 공격·서브 기술", words: ["스파이크서브", "플로터서브", "오픈공격", "시간차공격"], difficulty: 3 },
      { category: "배구 경기 득점 상황", words: ["서브에이스", "랠리포인트", "로테이션득점", "매치포인트"], difficulty: 4 },
    ],
  },
  {
    id: 331,
    groups: [
      { category: "크리스마스 장식품", words: ["도어장식화환", "트리장식볼", "전구줄", "양말장식"], difficulty: 1 },
      { category: "크리스마스 대표 간식", words: ["진저브레드쿠키", "에그노그", "캔디케인", "파네토네"], difficulty: 2 },
      { category: "산타클로스 관련 물건", words: ["산타모자", "선물자루", "썰매", "루돌프"], difficulty: 3 },
      { category: "크리스마스에 하는 활동", words: ["캐럴부르기", "선물교환", "트리점등", "카드쓰기"], difficulty: 4 },
    ],
  },
  {
    id: 332,
    groups: [
      { category: "주택 임대차 계약 서류", words: ["등기부등본", "건축물대장", "임대차계약서", "중개대상물확인설명서"], difficulty: 1 },
      { category: "주택 임대차 비용 항목", words: ["보증금", "월차임", "관리비", "계약기간"], difficulty: 2 },
      { category: "임차인의 권리 보호 절차", words: ["주택임대차신고", "확정일자", "전세보증보험", "우선변제권"], difficulty: 3 },
      { category: "집 보러 갈 때 확인할 곳", words: ["채광", "누수흔적", "수압", "결로"], difficulty: 4 },
    ],
  },
  {
    id: 333,
    groups: [
      { category: "뉴스 방송 제작 인력", words: ["뉴스진행자", "리포터", "뉴스작가", "영상기자"], difficulty: 1 },
      { category: "뉴스 스튜디오 장비", words: ["프롬프터화면", "스튜디오카메라", "앵커데스크", "크로마키스크린"], difficulty: 2 },
      { category: "뉴스 리포트 구성 요소", words: ["도입멘트", "인터뷰영상", "현장음", "하단자막"], difficulty: 3 },
      { category: "뉴스 방송 제작 순서", words: ["아이템선정", "취재계획", "영상편집", "방송송출"], difficulty: 4 },
    ],
  },
  {
    id: 334,
    groups: [
      { category: "가구 조립 공구", words: ["조립용육각키", "전동드라이버", "목공용망치", "치수측정자"], difficulty: 1 },
      { category: "가구 조립용 연결 부품", words: ["나무못", "조립볼트", "슬라이드레일", "연결브래킷"], difficulty: 2 },
      { category: "가구 조립 전 확인 사항", words: ["부품번호확인", "설명서순서확인", "구성품수량확인", "조립공간확보"], difficulty: 3 },
      { category: "조립 가구 안전 점검", words: ["나사조임확인", "수평확인", "모서리보호대", "벽고정장치"], difficulty: 4 },
    ],
  },
  {
    id: 335,
    groups: [
      { category: "스쿼시 코트 구성", words: ["프런트월", "백월", "서비스박스", "아웃라인"], difficulty: 1 },
      { category: "스쿼시 기본 타격", words: ["드라이브샷", "크로스코트", "월샷", "킬샷"], difficulty: 2 },
      { category: "스쿼시 경기 규칙", words: ["두번바운드", "아웃오브바운드", "서비스라인위반", "심판판정"], difficulty: 3 },
      { category: "스쿼시 경기 장비", words: ["스쿼시라켓", "스쿼시볼", "실내용양말", "스포츠고글"], difficulty: 4 },
    ],
  },
  {
    id: 336,
    groups: [
      { category: "패션 화보 촬영 장비", words: ["은박리플렉터", "소프트박스", "배경지", "스트로브조명"], difficulty: 1 },
      { category: "패션 화보 촬영 인력", words: ["포토그래퍼", "스타일리스트", "헤어디자이너", "메이크업아티스트"], difficulty: 2 },
      { category: "화보 촬영 포즈", words: ["전신포즈", "클로즈업포즈", "워킹포즈", "앉은포즈"], difficulty: 3 },
      { category: "화보 촬영 후 작업", words: ["색보정", "피부보정", "사진선별", "인쇄출력"], difficulty: 4 },
    ],
  },
  {
    id: 337,
    groups: [
      { category: "생일 파티 장식품", words: ["가랜드", "풍선묶음", "파티모자", "생일현수막"], difficulty: 1 },
      { category: "생일 케이크에 쓰는 물건", words: ["생일초", "케이크칼", "케이크접시", "케이크받침대"], difficulty: 2 },
      { category: "생일 초대장에 적는 정보", words: ["날짜", "장소", "시작시간", "참석여부"], difficulty: 3 },
      { category: "생일 파티 놀이", words: ["보물찾기", "음악의자", "몸으로말해요", "풍선터뜨리기"], difficulty: 4 },
    ],
  },
  {
    id: 338,
    groups: [
      { category: "게임 방송 장비", words: ["캡처보드", "액션캠", "데스크마이크", "오디오인터페이스"], difficulty: 1 },
      { category: "게임 방송 화면 구성", words: ["송출프로그램", "장면전환", "채팅창", "알림창"], difficulty: 2 },
      { category: "게임 방송 시청자 소통 기능", words: ["시청자채팅", "구독알림", "후원메시지", "투표기능"], difficulty: 3 },
      { category: "게임 방송 전 준비 사항", words: ["방송주제정하기", "인터넷속도확인", "저작권음원확인", "방송일정공지"], difficulty: 4 },
    ],
  },
  {
    id: 339,
    groups: [
      { category: "대학 축제 동아리 부스 활동", words: ["신입부원모집", "체험게임", "작품전시", "굿즈판매"], difficulty: 1 },
      { category: "대학 축제 공연 무대 장비", words: ["음향콘솔", "무대조명", "무대모니터", "백드롭"], difficulty: 2 },
      { category: "대학 축제 먹거리 부스 물품", words: ["일회용용기", "집게", "메뉴판", "결제단말기"], difficulty: 3 },
      { category: "대학 축제 안전 안내 항목", words: ["비상대피로", "소화기위치", "응급실연락처", "혼잡시간안내"], difficulty: 4 },
    ],
  },
  {
    id: 340,
    groups: [
      { category: "렌터카 예약 정보", words: ["대여일시", "반납일시", "차량등급", "운전자나이"], difficulty: 1 },
      { category: "렌터카 인수 전 확인 부위", words: ["연료잔량", "주행거리", "타이어마모", "외관흠집"], difficulty: 2 },
      { category: "렌터카 운전 중 휴대 서류", words: ["운전면허증", "대여계약서", "보험증서", "비상연락처"], difficulty: 3 },
      { category: "렌터카 반납 절차", words: ["주유영수증", "주차위치확인", "차량상태점검", "보증금정산"], difficulty: 4 },
    ],
  },
  {
    id: 341,
    groups: [
      { category: "주택 청약 신청 자격", words: ["무주택기간", "청약통장가입기간", "부양가족수", "거주지역"], difficulty: 1 },
      { category: "주택 청약 제출 서류", words: ["주민등록등본", "가족관계증명서", "소득확인서", "납세증명서"], difficulty: 2 },
      { category: "청약 당첨 뒤 계약 단계", words: ["당첨자발표", "계약금납부", "서류검증", "입주예정일확인"], difficulty: 3 },
      { category: "아파트 입주자 모집 공고 항목", words: ["공급세대수", "분양가격", "특별공급", "청약일정"], difficulty: 4 },
    ],
  },
  {
    id: 342,
    groups: [
      { category: "어린이집 교실 영역", words: ["쌓기놀이영역", "역할놀이영역", "언어영역", "미술영역"], difficulty: 1 },
      { category: "어린이집 일과 순서", words: ["등원맞이", "자유놀이", "점심식사", "낮잠시간"], difficulty: 2 },
      { category: "어린이집 준비물", words: ["여벌옷", "기저귀", "개인물병", "낮잠이불"], difficulty: 3 },
      { category: "가정통신문 안내 항목", words: ["행사일정", "준비물목록", "급식식단표", "알림장"], difficulty: 4 },
    ],
  },
  {
    id: 343,
    groups: [
      { category: "지역 축제 공연장 시설", words: ["주무대", "객석의자", "음향스피커", "조명탑"], difficulty: 1 },
      { category: "지역 축제 체험 부스 물품", words: ["체험권", "안내책자", "재료꾸러미", "손소독제"], difficulty: 2 },
      { category: "지역 축제 먹거리 부스 운영물", words: ["일회용조리장갑", "조리대", "주문표", "메뉴가격표"], difficulty: 3 },
      { category: "지역 축제 안전 관리 요소", words: ["인파관리선", "행사안전요원", "미아보호소", "응급의료부스"], difficulty: 4 },
    ],
  },
  {
    id: 344,
    groups: [
      { category: "학교 급식 조리 시설", words: ["대형국솥", "배식카트", "식기세척기", "보온배식대"], difficulty: 1 },
      { category: "학교 급식 식단 구성", words: ["밥류", "국물요리", "반찬", "후식"], difficulty: 2 },
      { category: "급식실 위생 복장", words: ["위생모", "위생마스크", "조리복상의", "조리장화"], difficulty: 3 },
      { category: "급식실 이용 순서", words: ["손세정", "식판받기", "배식받기", "잔반정리"], difficulty: 4 },
    ],
  },
  {
    id: 345,
    groups: [
      { category: "시내버스 정류장 시설", words: ["승차대", "버스노선안내판", "도착정보판", "교통카드단말기"], difficulty: 1 },
      { category: "시내버스 내부 시설", words: ["하차벨", "승객손잡이", "휠체어공간", "요금함"], difficulty: 2 },
      { category: "시내버스 승차 절차", words: ["버스도착확인", "앞문승차", "카드태그", "빈자리찾기"], difficulty: 3 },
      { category: "시내버스 하차 예절", words: ["미리하차벨누르기", "통로비켜주기", "뒷문하차", "승하차주의"], difficulty: 4 },
    ],
  },
  {
    id: 346,
    groups: [
      { category: "독서 모임 진행 역할", words: ["사회자", "발제자", "기록자", "시간관리자"], difficulty: 1 },
      { category: "독서 모임 토론 자료", words: ["발제문", "인용문", "질문지", "메모지"], difficulty: 2 },
      { category: "독서 모임에서 나누는 의견", words: ["인상깊은장면", "주제의식", "등장인물해석", "결말감상"], difficulty: 3 },
      { category: "독서 모임 운영 약속", words: ["발언순서", "경청", "시간준수", "스포일러주의"], difficulty: 4 },
    ],
  },
  {
    id: 347,
    groups: [
      { category: "푸드트럭 조리 시설", words: ["이동식조리대", "환기후드", "냉장보관함", "가스레인지"], difficulty: 1 },
      { category: "푸드트럭 판매 창구 물품", words: ["주문벨", "메뉴입간판", "카드결제기", "포장용기"], difficulty: 2 },
      { category: "푸드트럭 영업 준비", words: ["영업장소허가", "식재료손질", "위생점검표", "가격게시"], difficulty: 3 },
      { category: "푸드트럭 고객 안전 안내", words: ["대기줄안내", "알레르기표시", "화상주의표지", "쓰레기통"], difficulty: 4 },
    ],
  },
  {
    id: 348,
    groups: [
      { category: "뮤지컬 제작진", words: ["작곡가", "작사가", "안무연출가", "음악감독"], difficulty: 1 },
      { category: "뮤지컬 무대 장치", words: ["회전무대", "승강무대", "장면막", "무대세트"], difficulty: 2 },
      { category: "뮤지컬 배우 역할", words: ["주연배우", "조연배우", "군무배우", "스윙배우"], difficulty: 3 },
      { category: "뮤지컬 관람 준비", words: ["예매내역", "공연장위치", "입장시간", "인터미션확인"], difficulty: 4 },
    ],
  },
  {
    id: 349,
    groups: [
      { category: "스마트워치 건강 측정 기능", words: ["심박수측정", "혈중산소측정", "수면기록", "걸음수측정"], difficulty: 1 },
      { category: "스마트워치 운동 기록 항목", words: ["운동시간", "이동거리", "소모칼로리", "운동경로"], difficulty: 2 },
      { category: "스마트워치 알림 설정", words: ["전화수신", "문자수신", "일정알림", "앱알림"], difficulty: 3 },
      { category: "스마트워치 충전 관리", words: ["충전케이블", "충전독", "배터리잔량", "절전모드"], difficulty: 4 },
    ],
  },
  {
    id: 350,
    groups: [
      { category: "핸드볼 경기장 구역", words: ["골에어리어", "자유투라인", "7미터라인", "교체구역"], difficulty: 1 },
      { category: "핸드볼 선수 포지션", words: ["레프트윙", "라이트윙", "레프트백", "라이트백"], difficulty: 2 },
      { category: "핸드볼 공격 동작", words: ["드리블", "패스", "점프슛", "돌파"], difficulty: 3 },
      { category: "핸드볼 경기 진행 용어", words: ["드로오프", "스로인", "골스로", "타임아웃"], difficulty: 4 },
    ],
  },
  {
    id: 351,
    groups: [
      { category: "스노보드 기본 장비", words: ["스노보드데크", "리쉬코드", "데크패드", "보드헬멧"], difficulty: 1 },
      { category: "스노보드 복장", words: ["방수재킷", "보드팬츠", "엉덩이보호대", "방한장갑"], difficulty: 2 },
      { category: "스노보드 슬로프 표지", words: ["초급코스", "중급코스", "상급코스", "리프트탑승장"], difficulty: 3 },
      { category: "스노보드 기본 자세", words: ["레귤러스탠스", "구피스탠스", "무릎굽히기", "시선처리"], difficulty: 4 },
    ],
  },
  {
    id: 352,
    groups: [
      { category: "목장 체험 동물", words: ["젖소", "양", "염소", "조랑말"], difficulty: 1 },
      { category: "목장 동물 먹이", words: ["건초", "사료알갱이", "옥수수사료", "당근조각"], difficulty: 2 },
      { category: "목장 체험 활동", words: ["송아지우유주기", "건초주기", "치즈만들기", "트랙터타기"], difficulty: 3 },
      { category: "목장 체험 안전 수칙", words: ["울타리안넘기", "체험뒤손세정", "동물놀라게하지않기", "먹이적정량지키기"], difficulty: 4 },
    ],
  },
  {
    id: 353,
    groups: [
      { category: "전통시장 판매 구역", words: ["채소가게", "정육점", "건어물가게", "반찬가게"], difficulty: 1 },
      { category: "전통시장 장보기 도구", words: ["천가방", "접이식카트", "보냉상자", "장보기바구니"], difficulty: 2 },
      { category: "전통시장 가격 표시", words: ["단가안내문", "원산지표시판", "할인문구", "묶음판매표시"], difficulty: 3 },
      { category: "전통시장 이용 예절", words: ["시식전허락받기", "통로막지않기", "물건조심히다루기", "현금미리준비하기"], difficulty: 4 },
    ],
  },
  {
    id: 354,
    groups: [
      { category: "주유소 주유기 구성", words: ["유량표시창", "주유호스", "주유건", "결제화면"], difficulty: 1 },
      { category: "주유소에서 파는 자동차 용품", words: ["워셔액", "연료첨가제", "차량용방향제", "유리세정티슈"], difficulty: 2 },
      { category: "셀프 주유 순서", words: ["유종선택", "주유구열기", "주유량설정", "결제내역확인"], difficulty: 3 },
      { category: "주유소 안전 행동", words: ["시동끄기", "휴대전화사용안하기", "화기멀리하기", "정전기주의하기"], difficulty: 4 },
    ],
  },
  {
    id: 355,
    groups: [
      { category: "이발소 기본 도구", words: ["바리캉", "이발가위", "빗살", "면도솔"], difficulty: 1 },
      { category: "이발소에서 쓰는 위생 물품", words: ["목보", "소독액", "일회용면도날", "수건함"], difficulty: 2 },
      { category: "이발소 머리 손질", words: ["다듬기", "면도", "두피세정", "드라이"], difficulty: 3 },
      { category: "이발 전 요청 사항", words: ["원하는길이", "가르마방향", "옆머리정리", "구레나룻모양"], difficulty: 4 },
    ],
  },
  {
    id: 356,
    groups: [
      { category: "동물병원 접수 정보", words: ["보호자성명", "반려동물이름", "품종", "예방접종기록"], difficulty: 1 },
      { category: "동물병원 진료 장비", words: ["동물용청진기", "검이경", "진료대", "엑스레이장비"], difficulty: 2 },
      { category: "반려동물 건강 검진 항목", words: ["체형확인", "체온측정", "혈액검사", "귀검사"], difficulty: 3 },
      { category: "동물병원 진료 뒤 안내", words: ["투약방법", "재진날짜", "식이관리", "이상증상확인"], difficulty: 4 },
    ],
  },
  {
    id: 357,
    groups: [
      { category: "세무서 민원 창구 업무", words: ["사업자등록", "소득세신고", "증명서발급", "상담예약"], difficulty: 1 },
      { category: "세금 신고 준비 서류", words: ["본인확인서류", "매출자료", "지출증빙", "계좌번호"], difficulty: 2 },
      { category: "세금 납부 방법", words: ["가상계좌납부", "신용카드납부", "은행창구납부", "모바일납부"], difficulty: 3 },
      { category: "세무서 방문 전 확인 사항", words: ["신고기한", "필요서류", "업무시간", "관할세무서"], difficulty: 4 },
    ],
  },
  {
    id: 358,
    groups: [
      { category: "출판사 책 기획 요소", words: ["독자층", "책주제", "예상쪽수", "출간시기"], difficulty: 1 },
      { category: "책 원고 편집 과정", words: ["교정", "교열", "윤문", "교정지확인"], difficulty: 2 },
      { category: "책 표지 구성 요소", words: ["제목글자", "저자명", "표지그림", "띠지"], difficulty: 3 },
      { category: "출간 뒤 홍보 활동", words: ["서평배포", "북토크", "SNS홍보", "저자사인회"], difficulty: 4 },
    ],
  },
  {
    id: 359,
    groups: [
      { category: "팟캐스트 녹음 장비", words: ["콘덴서마이크", "믹서", "팝필터", "마이크암"], difficulty: 1 },
      { category: "팟캐스트 방송 구성", words: ["오프닝멘트", "메인토크", "청취자사연", "클로징멘트"], difficulty: 2 },
      { category: "팟캐스트 편집 작업", words: ["무음구간삭제", "잡음제거", "음량조절", "인트로삽입"], difficulty: 3 },
      { category: "팟캐스트 공개 전 확인", words: ["에피소드제목", "소개글", "표지이미지", "공개예약"], difficulty: 4 },
    ],
  },
  {
    id: 360,
    groups: [
      { category: "치과 접수 때 확인하는 정보", words: ["예약확인번호", "치아불편부위", "복용약", "알레르기정보"], difficulty: 1 },
      { category: "치과 진료 장비", words: ["치과용거울", "치과탐침", "타액흡입기", "치과용조명"], difficulty: 2 },
      { category: "충치 치료 순서", words: ["국소마취", "충치제거", "레진충전", "교합조정"], difficulty: 3 },
      { category: "치과 치료 뒤 주의 사항", words: ["마취풀릴때까지금식", "뜨거운음식피하기", "치아로단단한것씹지않기", "통증지속시연락하기"], difficulty: 4 },
    ],
  },
  {
    id: 361,
    groups: [
      { category: "헬스장 유산소 운동 기구", words: ["스텝밀", "일립티컬", "로잉머신", "스핀바이크"], difficulty: 1 },
      { category: "헬스장 근력 운동 기구", words: ["스쿼트랙", "케이블머신", "랫풀다운", "체스트프레스"], difficulty: 2 },
      { category: "운동 전 준비 동작", words: ["관절돌리기", "가벼운걷기", "근육늘리기", "호흡가다듬기"], difficulty: 3 },
      { category: "운동 뒤 회복 관리", words: ["폼롤러사용", "수분보충", "운동기록작성", "충분한휴식"], difficulty: 4 },
    ],
  },
  {
    id: 362,
    groups: [
      { category: "수제 잼 기본 재료", words: ["과일조각", "비정제설탕", "레몬즙", "펙틴가루"], difficulty: 1 },
      { category: "수제 잼 조리 도구", words: ["잼냄비", "잼온도계", "거품국자", "잼보관병"], difficulty: 2 },
      { category: "수제 잼 조리 과정", words: ["과일으깨기", "재료졸이기", "농도확인", "거품걷어내기"], difficulty: 3 },
      { category: "수제 잼 보관 전 처리", words: ["병열탕소독", "뚜껑삶기", "병완전히말리기", "제조일적기"], difficulty: 4 },
    ],
  },
  {
    id: 363,
    groups: [
      { category: "여권 신청 때 내는 것", words: ["여권발급신청서", "신분증원본", "여권사진", "발급수수료"], difficulty: 1 },
      { category: "여권 사진 규격", words: ["흰색배경", "정면얼굴", "귀보이기", "모자벗기"], difficulty: 2 },
      { category: "여권에 적히는 정보", words: ["영문성명", "생년월일", "국적", "여권번호"], difficulty: 3 },
      { category: "여권 수령 전 확인 사항", words: ["수령가능일", "수령장소", "대리수령조건", "만료일"], difficulty: 4 },
    ],
  },
  {
    id: 364,
    groups: [
      { category: "아파트 관리사무소에 신고하는 시설 고장", words: ["승강기멈춤", "복도등고장", "주차차단기오류", "공용수도누수"], difficulty: 1 },
      { category: "아파트 관리비 고지서 항목", words: ["일반관리비", "전기요금", "수도요금", "장기수선충당금"], difficulty: 2 },
      { category: "아파트 입주민 방문 신청 업무", words: ["방문차량등록", "이사일예약", "주차공간예약", "공용시설예약"], difficulty: 3 },
      { category: "아파트 관리사무소에 제출하는 변경 신고", words: ["세대주변경", "차량변경", "연락처변경", "반려동물등록"], difficulty: 4 },
    ],
  },
  {
    id: 365,
    groups: [
      { category: "코인 세탁방 기본 설비", words: ["대용량세탁기", "가스건조기", "세제자판기", "동전교환기"], difficulty: 1 },
      { category: "세탁 전 옷에서 확인할 것", words: ["세탁표시", "주머니비우기", "지퍼잠그기", "색상분류"], difficulty: 2 },
      { category: "코인 세탁기 조작 순서", words: ["세탁물넣기", "코스선택", "결제하기", "시작버튼누르기"], difficulty: 3 },
      { category: "건조 뒤 옷 관리", words: ["옷바로개기", "보풀제거", "분실물확인", "세탁기내부확인"], difficulty: 4 },
    ],
  },
  {
    id: 366,
    groups: [
      { category: "회사 워크숍 사전 준비", words: ["참가자명단", "장소대관", "일정표작성", "식사예약"], difficulty: 1 },
      { category: "회사 워크숍 팀 활동", words: ["아이스브레이킹", "팀별토론", "협동게임", "발표준비"], difficulty: 2 },
      { category: "회사 워크숍 진행 역할", words: ["진행자", "시간기록자", "사진기록자", "조별리더"], difficulty: 3 },
      { category: "회사 워크숍 마무리 절차", words: ["만족도조사", "단체사진촬영", "정산서류작성", "후속공지"], difficulty: 4 },
    ],
  },
  {
    id: 367,
    groups: [
      { category: "중고 거래 판매 글에 적는 내용", words: ["물건상태", "구매시기", "희망가격", "거래지역"], difficulty: 1 },
      { category: "중고 물건 사진으로 보여줄 부분", words: ["전체모습", "모서리상태", "사용흔적", "구성품"], difficulty: 2 },
      { category: "중고 직거래 약속 전 확인 사항", words: ["만날시간", "만날장소", "연락방법", "결제수단"], difficulty: 3 },
      { category: "중고 거래 사기 예방 행동", words: ["안전결제사용", "시세비교", "판매자후기확인", "선입금피하기"], difficulty: 4 },
    ],
  },
  {
    id: 368,
    groups: [
      { category: "주방 수납 공간", words: ["상부장", "하부장", "팬트리", "서랍장"], difficulty: 1 },
      { category: "주방 정리 용품", words: ["칸막이트레이", "곡물보관통", "수납라벨", "접시꽂이"], difficulty: 2 },
      { category: "냉장고 식품 보관 위치", words: ["문쪽선반", "채소칸", "냉동칸", "신선식품칸"], difficulty: 3 },
      { category: "주방 정리 전 버릴 물건", words: ["유통기한지난식품", "금간접시", "낡은수세미", "작동안하는소형가전"], difficulty: 4 },
    ],
  },
  {
    id: 369,
    groups: [
      { category: "어린이 과학관 전시 공간", words: ["빛체험관", "우주체험관", "생명체험관", "로봇체험관"], difficulty: 1 },
      { category: "과학관 체험 활동", words: ["착시그림관찰", "자석실험", "바람터널체험", "로봇조작"], difficulty: 2 },
      { category: "과학관 관람 준비물", words: ["관람예약증", "물병", "관찰기록장", "작은가방"], difficulty: 3 },
      { category: "과학관 관람 예절", words: ["전시물손대지않기", "체험순서지키기", "큰소리내지않기", "음식물반입하지않기"], difficulty: 4 },
    ],
  },
  {
    id: 370,
    groups: [
      { category: "미술 전시회 입장 절차", words: ["관람권확인", "입장대기줄", "오디오가이드대여", "물품보관함이용"], difficulty: 1 },
      { category: "미술 전시 작품 정보", words: ["작품명", "소장기관", "작품규격", "재료설명"], difficulty: 2 },
      { category: "미술 전시 관람 도구", words: ["전시안내책자", "돋보기", "관람메모지", "전시해설지"], difficulty: 3 },
      { category: "미술 전시 관람 예절", words: ["작품과거리두기", "플래시끄기", "조용히이동하기", "음료반입하지않기"], difficulty: 4 },
    ],
  },
  {
    id: 371,
    groups: [
      { category: "네일 살롱 기본 도구", words: ["큐티클푸셔", "큐티클가위", "샌딩블록", "버퍼"], difficulty: 1 },
      { category: "네일 색칠 재료", words: ["프라이머", "컬러폴리시", "글리터", "마무리젤"], difficulty: 2 },
      { category: "네일 디자인 기법", words: ["프렌치네일", "그라데이션", "마블아트", "스탬핑"], difficulty: 3 },
      { category: "젤 네일 뒤 관리", words: ["손톱뜯지않기", "큐티클오일바르기", "보습제바르기", "제거예약잡기"], difficulty: 4 },
    ],
  },
  {
    id: 372,
    groups: [
      { category: "치어리딩 응원 도구", words: ["폼폼", "메가폰", "응원깃발", "응원피켓"], difficulty: 1 },
      { category: "치어리딩 기본 동작", words: ["하이브이", "로브이", "터치다운", "클랩"], difficulty: 2 },
      { category: "치어리딩 연습 준비", words: ["동작카운트세기", "안무영상확인", "대형맞추기", "음악구간표시"], difficulty: 3 },
      { category: "치어리딩 안전 수칙", words: ["손목풀기", "착지매트깔기", "들어올릴때신호맞추기", "장신구빼기"], difficulty: 4 },
    ],
  },
  {
    id: 373,
    groups: [
      { category: "자동차 경주 트랙 시설", words: ["스타트그리드", "피트레인", "심판석", "체커기포인트"], difficulty: 1 },
      { category: "자동차 경주 선수 보호 장비", words: ["레이싱헬멧", "방염슈트", "HANS장치", "레이싱장갑"], difficulty: 2 },
      { category: "자동차 경주 출발 신호", words: ["포메이션랩", "레드라이트", "그린라이트", "스타트신호"], difficulty: 3 },
      { category: "피트스톱 정비 작업", words: ["타이어교체", "연료주입", "브레이크점검", "윙조정"], difficulty: 4 },
    ],
  },
  {
    id: 374,
    groups: [
      { category: "지도에 표시하는 기본 요소", words: ["축척", "지도제목", "격자좌표", "지도기호"], difficulty: 1 },
      { category: "지도 속 지형 기호", words: ["산봉우리", "하천", "철도", "도시경계"], difficulty: 2 },
      { category: "지도 종류", words: ["지형도", "도로지도", "관광지도", "지하철노선도"], difficulty: 3 },
      { category: "길 찾기 전 지도 확인", words: ["현재위치표시", "목적지검색", "이동수단선택", "우회경로확인"], difficulty: 4 },
    ],
  },
  {
    id: 375,
    groups: [
      { category: "라면 끓이기 기본 재료", words: ["라면사리", "분말스프", "건더기스프", "수돗물"], difficulty: 1 },
      { category: "라면 끓이기 조리 도구", words: ["양은냄비", "라면그릇", "젓가락", "냄비받침"], difficulty: 2 },
      { category: "라면 조리 순서", words: ["물끓이기", "스프넣기", "면넣기", "불끄기"], difficulty: 3 },
      { category: "라면에 곁들이는 재료", words: ["대파송송", "달걀", "슬라이스치즈", "김가루"], difficulty: 4 },
    ],
  },
  {
    id: 376,
    groups: [
      { category: "어린이 합창단 발성 연습", words: ["턱펴기", "입모양연습", "음계부르기", "발음또렷이하기"], difficulty: 1 },
      { category: "어린이 합창단 무대 복장", words: ["단복", "나비넥타이", "검은구두", "단체배지"], difficulty: 2 },
      { category: "합창 지휘자의 신호", words: ["시작박", "점점크게", "점점작게", "마침신호"], difficulty: 3 },
      { category: "합창 공연 전 확인 사항", words: ["악보순서", "입장동선", "반주자위치", "마이크높이"], difficulty: 4 },
    ],
  },
  {
    id: 377,
    groups: [
      { category: "실내 페인트칠 도구", words: ["페인트롤러", "솔", "페인트통", "트레이"], difficulty: 1 },
      { category: "페인트칠 전 표면 준비", words: ["벽면먼지닦기", "못구멍메우기", "갈라진곳메우기", "마스킹테이프붙이기"], difficulty: 2 },
      { category: "페인트칠 작업 보호 물품", words: ["방수앞치마", "방수덧신", "작업복", "비닐장갑"], difficulty: 3 },
      { category: "페인트칠 뒤 마무리", words: ["건조시간지키기", "테이프떼기", "도구세척", "환기계속하기"], difficulty: 4 },
    ],
  },
  {
    id: 378,
    groups: [
      { category: "풍선 장식에 쓰는 풍선", words: ["라텍스풍선", "호일풍선", "긴풍선", "숫자풍선"], difficulty: 1 },
      { category: "풍선 장식 도구", words: ["풍선펌프", "풍선테이프", "접착점", "풍선추"], difficulty: 2 },
      { category: "풍선 장식 형태", words: ["풍선아치", "풍선기둥", "풍선꽃", "천장풍선"], difficulty: 3 },
      { category: "풍선 장식 안전 주의", words: ["과하게불지않기", "터진조각치우기", "영유아손에두지않기", "열기구가까이두지않기"], difficulty: 4 },
    ],
  },
  {
    id: 379,
    groups: [
      { category: "패러글라이딩 비행 장비", words: ["글라이더", "카나비너", "예비낙하산", "비행복"], difficulty: 1 },
      { category: "패러글라이딩 이륙 전 확인", words: ["활공경로확인", "풍속확인", "캐노피펼치기", "버클잠그기"], difficulty: 2 },
      { category: "패러글라이딩 비행 조작", words: ["브레이크줄당기기", "체중이동", "상승기류타기", "고도조절"], difficulty: 3 },
      { category: "패러글라이딩 착륙 절차", words: ["착륙장접근", "속도줄이기", "착지자세잡기", "장비접기"], difficulty: 4 },
    ],
  },
  {
    id: 380,
    groups: [
      { category: "다이어리 꾸미기 도구", words: ["마스킹테이프", "스티커북", "다꾸핀셋", "코너펀치"], difficulty: 1 },
      { category: "다이어리 기록 칸", words: ["월간계획표", "주간계획표", "할일목록", "습관추적표"], difficulty: 2 },
      { category: "다이어리 꾸미기 소재", words: ["여행전단지", "사진인화지", "영화티켓", "말린꽃잎"], difficulty: 3 },
      { category: "다이어리 꾸미기 순서", words: ["주제정하기", "페이지배치", "소재붙이기", "날짜적기"], difficulty: 4 },
    ],
  },
  {
    id: 381,
    groups: [
      { category: "스노클링 착용 장비", words: ["스노클마스크", "스노클관", "스노클링핀", "긴팔래시티"], difficulty: 1 },
      { category: "스노클링 입수 전 확인", words: ["마스크밀착확인", "조류방향확인", "동반자확인", "입수지점확인"], difficulty: 2 },
      { category: "스노클링 중 호흡 방법", words: ["관으로숨쉬기", "물이들면내뱉기", "천천히호흡하기", "수면에서쉬기"], difficulty: 3 },
      { category: "스노클링 해양 생물 관찰 예절", words: ["산호밟지않기", "생물만지지않기", "야생생물먹이금지", "적정거리유지"], difficulty: 4 },
    ],
  },
  {
    id: 382,
    groups: [
      { category: "인형극 인형 종류", words: ["손인형", "막대인형", "실인형", "그림자인형"], difficulty: 1 },
      { category: "인형극 무대 장치", words: ["인형막", "무대천", "핀조명", "배경스크린"], difficulty: 2 },
      { category: "인형극 대본 구성", words: ["등장인물소개", "갈등장면", "해결장면", "마무리인사"], difficulty: 3 },
      { category: "인형극 공연 준비", words: ["대사외우기", "동선맞추기", "음향점검", "관객자리정돈"], difficulty: 4 },
    ],
  },
  {
    id: 383,
    groups: [
      { category: "퀼트 작업 도구", words: ["자기회복매트", "원형재단칼", "패치워크자", "퀼팅클립"], difficulty: 1 },
      { category: "퀼트에 쓰는 천", words: ["면원단", "리넨원단", "누빔솜", "안감천"], difficulty: 2 },
      { category: "퀼트 바느질 기법", words: ["박음질", "공그르기", "퀼팅스티치", "아플리케"], difficulty: 3 },
      { category: "퀼트 작품 마무리", words: ["테두리두르기", "솜고정하기", "실밥정리", "라벨달기"], difficulty: 4 },
    ],
  },
  {
    id: 384,
    groups: [
      { category: "목공 DIY 작업 도구", words: ["목공톱", "전동샌더", "목공줄", "목공용클램프"], difficulty: 1 },
      { category: "목공용 목재 종류", words: ["소나무판", "자작나무합판", "MDF판", "집성목"], difficulty: 2 },
      { category: "목공 조립 부품", words: ["도웰핀", "피스", "숨은경첩", "목공본드"], difficulty: 3 },
      { category: "목공 작업 안전 수칙", words: ["보안경쓰기", "방진마스크착용", "목재고정하기", "전원분리하기"], difficulty: 4 },
    ],
  },
  {
    id: 385,
    groups: [
      { category: "주얼리 만들기 공구", words: ["체인노즈플라이어", "절단플라이어", "금속톱", "사포판"], difficulty: 1 },
      { category: "비즈 주얼리 재료", words: ["시드비즈", "진주비즈", "원석구슬", "금속참"], difficulty: 2 },
      { category: "목걸이 연결 부속", words: ["랍스터고리", "오링", "연결고리", "체인연장고리"], difficulty: 3 },
      { category: "주얼리 제작 순서", words: ["디자인스케치", "재료배열", "고리연결", "착용길이확인"], difficulty: 4 },
    ],
  },
  {
    id: 386,
    groups: [
      { category: "캘리그라피 도구", words: ["딥펜", "펜촉", "잉크병", "가이드시트"], difficulty: 1 },
      { category: "캘리그라피 획 연습", words: ["가는선긋기", "굵은선긋기", "압력조절", "연결획쓰기"], difficulty: 2 },
      { category: "캘리그라피 글씨 배치", words: ["중심맞추기", "줄간격조절", "여백남기기", "강조어크게쓰기"], difficulty: 3 },
      { category: "캘리그라피 작품 활용", words: ["엽서만들기", "메뉴판쓰기", "액자꾸미기", "선물태그달기"], difficulty: 4 },
    ],
  },
  {
    id: 387,
    groups: [
      { category: "K-pop 댄스 연습 복장", words: ["연습복", "댄스스니커즈", "무릎패드", "헤어밴드"], difficulty: 1 },
      { category: "K-pop 댄스 연습 순서", words: ["안무영상보기", "동작나누기", "박자세기", "반복연습"], difficulty: 2 },
      { category: "K-pop 댄스 대형 구성", words: ["센터정하기", "대형전환", "간격맞추기", "줄맞추기"], difficulty: 3 },
      { category: "K-pop 댄스 공연 준비", words: ["음원편집", "의상맞추기", "리허설하기", "무대동선점검"], difficulty: 4 },
    ],
  },
  {
    id: 388,
    groups: [
      { category: "플리마켓 판매대 물품", words: ["가격표꽂이", "현금통", "쇼핑봉투", "테이블보"], difficulty: 1 },
      { category: "플리마켓 판매 상품", words: ["핸드메이드귀걸이", "수제엽서", "빈티지컵", "중고책"], difficulty: 2 },
      { category: "플리마켓 홍보 정보", words: ["부스위치", "운영시간", "상품사진", "카드결제안내"], difficulty: 3 },
      { category: "플리마켓 운영 예절", words: ["가격명확히쓰기", "거스름돈준비", "통로비우기", "재고정리"], difficulty: 4 },
    ],
  },
  {
    id: 389,
    groups: [
      { category: "VR 체험 장비", words: ["VR헤드셋", "모션컨트롤러", "베이스스테이션", "귀걸이형이어셋"], difficulty: 1 },
      { category: "VR 체험 전 설정", words: ["착용감조절", "시야범위설정", "안전구역지정", "볼륨조절"], difficulty: 2 },
      { category: "VR 체험 중 안전 행동", words: ["주변공간확인", "앉아서체험하기", "어지러우면중단", "기기공유전소독"], difficulty: 3 },
      { category: "VR 체험 콘텐츠 장르", words: ["리듬게임", "가상여행", "공포체험", "운동콘텐츠"], difficulty: 4 },
    ],
  },
  {
    id: 390,
    groups: [
      { category: "태양광 발전 설비", words: ["태양전지판", "인버터", "접속함", "발전량계"], difficulty: 1 },
      { category: "태양광 설치 전 검토", words: ["남향여부", "지붕방향", "구조안전성", "설치면적"], difficulty: 2 },
      { category: "태양광 발전량 영향 요소", words: ["구름양", "패널각도", "그늘", "패널오염"], difficulty: 3 },
      { category: "태양광 설비 점검", words: ["표면청소", "연결선점검", "출력기록확인", "이상음확인"], difficulty: 4 },
    ],
  },
  {
    id: 391,
    groups: [
      { category: "수제 버거의 기본 재료", words: ["햄버거번", "소고기패티", "체다치즈", "양상추잎"], difficulty: 1 },
      { category: "수제 버거 패티 양념", words: ["다진양파", "후춧가루", "우스터소스", "빵가루"], difficulty: 2 },
      { category: "수제 버거 조리 도구", words: ["철판팬", "패티누르개", "고기온도계", "유산지"], difficulty: 3 },
      { category: "수제 버거 조립 순서", words: ["번굽기", "소스바르기", "패티올리기", "꼬치꽂기"], difficulty: 4 },
    ],
  },
  {
    id: 392,
    groups: [
      { category: "반려견 목욕 도구", words: ["욕조매트", "샤워호스", "목욕타월", "털제거빗"], difficulty: 1 },
      { category: "반려견 목욕 용품", words: ["저자극샴푸", "반려견린스", "귀세정액", "흡수수건"], difficulty: 2 },
      { category: "반려견 목욕 순서", words: ["미지근한물적시기", "샴푸거품내기", "깨끗이헹구기", "털말리기"], difficulty: 3 },
      { category: "반려견 목욕 시 주의", words: ["눈에물안들게하기", "귀막아주기", "미끄럼방지하기", "뜨거운바람피하기"], difficulty: 4 },
    ],
  },
  {
    id: 393,
    groups: [
      { category: "자전거 여행 짐", words: ["안장가방", "휴대전등", "펑크수리키트", "방수지도"], difficulty: 1 },
      { category: "자전거 여행 복장", words: ["패드바지", "바람막이", "자전거장갑", "버프"], difficulty: 2 },
      { category: "자전거 여행 경로 계획", words: ["일일주행거리", "휴식지점", "자전거도로", "숙소예약"], difficulty: 3 },
      { category: "자전거 여행 전 정비", words: ["공기압재기", "브레이크패드확인", "체인윤활하기", "나사조이기"], difficulty: 4 },
    ],
  },
  {
    id: 394,
    groups: [
      { category: "어린이 미술 수업 재료", words: ["색도화지", "핑거페인트", "클레이", "안전가위"], difficulty: 1 },
      { category: "어린이 미술 수업 도구", words: ["물감접시", "미술가운", "색혼합판", "붓통"], difficulty: 2 },
      { category: "어린이 미술 수업 활동", words: ["색칠하기", "종이접기", "점토빚기", "콜라주만들기"], difficulty: 3 },
      { category: "어린이 미술 수업 약속", words: ["가위바르게잡기", "물감나눠쓰기", "작품헐뜯지않기", "자리깨끗이하기"], difficulty: 4 },
    ],
  },
  {
    id: 395,
    groups: [
      { category: "전통 장 담그기 재료", words: ["메주", "굵은소금", "끓인물", "숯조각"], difficulty: 1 },
      { category: "전통 장 담그기 용기", words: ["옹기항아리", "항아리뚜껑", "면보", "묶음끈"], difficulty: 2 },
      { category: "장 담그기 전 준비", words: ["메주씻기", "소금물농도맞추기", "항아리소독", "메주띄우기"], difficulty: 3 },
      { category: "장 숙성 중 관리", words: ["햇볕쬐기", "뚜껑열어환기", "국물상태살피기", "벌레막기"], difficulty: 4 },
    ],
  },
  {
    id: 396,
    groups: [
      { category: "동네 농구 경기장 시설", words: ["농구골대", "코트라인", "점수판", "선수대기석"], difficulty: 1 },
      { category: "농구 경기 기본 기술", words: ["피벗", "체스트패스", "레이업슛", "리바운드"], difficulty: 2 },
      { category: "농구 경기 진행 용어", words: ["점프볼", "자유투", "작전타임", "쿼터종료"], difficulty: 3 },
      { category: "농구 경기 전 준비", words: ["공기주입", "팀나누기", "유니폼색맞추기", "경기시간정하기"], difficulty: 4 },
    ],
  },
  {
    id: 397,
    groups: [
      { category: "밴드 공연 악기", words: ["일렉트릭기타", "베이스기타", "드럼세트", "전자키보드"], difficulty: 1 },
      { category: "밴드 공연 음향 장비", words: ["디아이박스", "기타앰프", "보컬마이크", "리턴스피커"], difficulty: 2 },
      { category: "밴드 합주 전 준비", words: ["악보배부", "튜닝하기", "템포정하기", "셋리스트정하기"], difficulty: 3 },
      { category: "밴드 무대 리허설 점검", words: ["케이블연결확인", "마이크음량조절", "조명위치확인", "입퇴장동선확인"], difficulty: 4 },
    ],
  },
  {
    id: 398,
    groups: [
      { category: "안전한 횡단보도 시설", words: ["보행신호등", "점자블록", "안전펜스", "횡단보도표시"], difficulty: 1 },
      { category: "횡단보도 건너기 전 확인", words: ["신호색보기", "차량멈춤확인", "좌우살피기", "이어폰빼기"], difficulty: 2 },
      { category: "횡단보도에서 지킬 행동", words: ["손들고건너기", "뛰지않기", "스마트폰보지않기", "줄안에서기다리기"], difficulty: 3 },
      { category: "어린이 보행 안전 교육", words: ["멈춰서기", "주변보기", "손들기", "건너기"], difficulty: 4 },
    ],
  },
  {
    id: 399,
    groups: [
      { category: "택배 발송 포장 재료", words: ["골판지상자", "완충비닐", "포장테이프", "송장봉투"], difficulty: 1 },
      { category: "택배 송장에 적는 정보", words: ["보내는사람이름", "받는사람이름", "상세주소", "연락처번호"], difficulty: 2 },
      { category: "택배 보내기 전 확인", words: ["물품무게재기", "파손주의표시", "금지품목확인", "운임비교"], difficulty: 3 },
      { category: "택배 접수 방법", words: ["편의점접수", "무인접수함이용", "기사방문예약", "우체국창구접수"], difficulty: 4 },
    ],
  },
  {
    id: 400,
    groups: [
      { category: "사찰의 전각", words: ["대웅전", "극락전", "명부전", "삼성각"], difficulty: 1 },
      { category: "사찰의 석조 유물", words: ["석탑", "석등", "당간지주", "부도"], difficulty: 2 },
      { category: "불교 의식 도구", words: ["목탁", "죽비", "요령", "향로"], difficulty: 3 },
      { category: "불교 상징", words: ["연꽃", "만자", "법륜", "보리수"], difficulty: 4 },
    ],
  },
  {
    id: 401,
    groups: [
      { category: "언어의 네 가지 기능", words: ["듣기", "말하기", "읽기", "쓰기"], difficulty: 1 },
      { category: "외국어 학습 교재", words: ["단어장", "문법책", "회화책", "사전"], difficulty: 2 },
      { category: "외국어 수업 활동", words: ["받아쓰기", "역할극", "발표", "토론"], difficulty: 3 },
      { category: "온라인 학습 기능", words: ["발음녹음", "퀴즈풀이", "진도관리", "오답노트"], difficulty: 4 },
    ],
  },
  {
    id: 402,
    groups: [
      { category: "포켓당구 공의 종류", words: ["큐볼", "식스볼", "에잇볼", "나인볼"], difficulty: 1 },
      { category: "당구 큐의 구성품", words: ["큐팁", "페럴", "조인트", "버트"], difficulty: 2 },
      { category: "당구장 대여 용품", words: ["큐대", "당구전용슬리퍼", "점수기록지", "큐걸이"], difficulty: 3 },
      { category: "당구대 관리 용품", words: ["브러시", "레일클리너", "라사지천", "공닦이천"], difficulty: 4 },
    ],
  },
  {
    id: 403,
    groups: [
      { category: "전통주 양조 재료", words: ["전통누룩", "찹쌀고두밥", "양조용수", "입국"], difficulty: 1 },
      { category: "한국 전통주 종류", words: ["탁주", "약주", "과하주", "이화주"], difficulty: 2 },
      { category: "전통주 빚기 공정", words: ["세미", "침미", "증자", "제성"], difficulty: 3 },
      { category: "전통주 거르기 도구", words: ["용수", "여과포", "소쿠리", "발효항아리"], difficulty: 4 },
    ],
  },
  {
    id: 404,
    groups: [
      { category: "바느질에 쓰는 실", words: ["재봉실", "자수실", "시침실", "고무실"], difficulty: 1 },
      { category: "옷 여밈 장치", words: ["똑딱단추", "숨은지퍼", "바지후크", "스냅테이프"], difficulty: 2 },
      { category: "간단한 옷 수선", words: ["단추달기", "지퍼교체", "밑단줄이기", "구멍꿰매기"], difficulty: 3 },
      { category: "옷 수선용 자", words: ["곡선자", "시접자", "소매자", "암홀자"], difficulty: 4 },
    ],
  },
  {
    id: 405,
    groups: [
      { category: "은행 기본 거래", words: ["현금입금", "현금출금", "계좌이체", "외화매입"], difficulty: 1 },
      { category: "은행 본인 확인 자료", words: ["본인서명", "본인명의휴대폰", "거래인감", "거래비밀번호"], difficulty: 2 },
      { category: "통장 개설 확인 항목", words: ["실명확인", "거래목적", "자금원천", "직업정보"], difficulty: 3 },
      { category: "은행 업무 신청서", words: ["입출금전표", "송금신청서", "통장재발행신청서", "자동이체신청서"], difficulty: 4 },
    ],
  },
  {
    id: 406,
    groups: [
      { category: "자동차 극장의 시설", words: ["상영스크린", "차량주차구획", "음향주파수", "스낵바"], difficulty: 1 },
      { category: "자동차 극장 관람 물품", words: ["차량용담요", "차량용목쿠션", "보온텀블러", "간식바구니"], difficulty: 2 },
      { category: "자동차 극장 주차 예절", words: ["전조등소등", "공회전자제", "지정면주차", "차간거리유지"], difficulty: 3 },
      { category: "자동차 극장 영화 장르", words: ["액션영화", "코미디영화", "로맨스영화", "공포영화"], difficulty: 4 },
    ],
  },
  {
    id: 407,
    groups: [
      { category: "식물원의 주요 시설", words: ["유리온실", "식물전시관", "방문자센터", "휴게시설"], difficulty: 1 },
      { category: "식물원 식물 구역", words: ["열대관엽원", "사막식물원", "양치식물원", "난초전시원"], difficulty: 2 },
      { category: "식물 표지판 정보", words: ["국명표기", "라틴학명", "자생지", "꽃피는시기"], difficulty: 3 },
      { category: "식물원 관람 예절", words: ["꽃채집금지", "식물접촉금지", "보행로이용", "개인쓰레기회수"], difficulty: 4 },
    ],
  },
  {
    id: 408,
    groups: [
      { category: "유럽식 식사빵", words: ["치아바타", "팽드미", "바타르", "그리시니"], difficulty: 1 },
      { category: "빵 반죽 재료", words: ["통밀가루", "천연발효종", "맥아분", "올리브유"], difficulty: 2 },
      { category: "제빵용 기계", words: ["반죽발효기", "컨벡션오븐", "슬라이서", "반죽분할기"], difficulty: 3 },
      { category: "빵 장식 재료", words: ["아몬드슬라이스", "크랜베리", "해바라기씨", "호박씨"], difficulty: 4 },
    ],
  },
  {
    id: 409,
    groups: [
      { category: "서점의 도서 분야", words: ["한국소설", "철학도서", "재테크도서", "유아그림책"], difficulty: 1 },
      { category: "서점의 도서 코너", words: ["신간진열대", "베스트셀러매대", "직원추천서가", "특가도서함"], difficulty: 2 },
      { category: "서점 이용 서비스", words: ["도서위치검색", "재고수량확인", "도서주문", "택배발송"], difficulty: 3 },
      { category: "책 구매 과정", words: ["도서선택", "카드결제", "선물포장", "구매영수증발행"], difficulty: 4 },
    ],
  },

  {
    id: 410,
    groups: [
      { category: "미술관 작품 전시 방식", words: ["벽면전시", "진열장전시", "받침대전시", "영상전시"], difficulty: 1 },
      { category: "미술 작품 감상 요소", words: ["화풍", "주제", "표현기법", "작가국적"], difficulty: 2 },
      { category: "전시실 안내물", words: ["작품캡션", "도슨트시간표", "동선지도", "오디오가이드번호"], difficulty: 3 },
      { category: "미술관 안전 관람 수칙", words: ["전시선넘지않기", "작품앞오래막지않기", "조용히대화하기", "플래시비추지않기"], difficulty: 4 },
    ],
  },
  {
    id: 411,
    groups: [
      { category: "광고 기획서 내용", words: ["타깃고객", "핵심메시지", "예산안", "매체계획"], difficulty: 1 },
      { category: "광고 촬영 현장 역할", words: ["광고감독", "광고모델", "헤어스타일리스트", "소품팀"], difficulty: 2 },
      { category: "광고 영상 구성", words: ["도입장면", "제품소개", "핵심문구", "행동유도"], difficulty: 3 },
      { category: "광고 공개 전 검토", words: ["상표표기", "문구오탈자", "음량균형", "초상권동의"], difficulty: 4 },
    ],
  },
  {
    id: 412,
    groups: [
      { category: "브런치 메뉴의 달걀 요리", words: ["에그베네딕트", "프리타타", "스크램블에그", "수란"], difficulty: 1 },
      { category: "브런치에 곁들이는 과일", words: ["라즈베리", "무화과", "석류알", "오렌지조각"], difficulty: 2 },
      { category: "브런치 카페 음료", words: ["자몽에이드", "레몬에이드", "루이보스티", "캐모마일티"], difficulty: 3 },
      { category: "브런치 상차림 준비", words: ["냅킨접기", "커트러리놓기", "접시데우기", "물잔채우기"], difficulty: 4 },
    ],
  },
  {
    id: 413,
    groups: [
      { category: "도시 텃밭 재배 상자", words: ["목재화분상자", "패브릭화분", "스티로폼상자", "플라스틱화분"], difficulty: 1 },
      { category: "텃밭에서 기르는 잎채소", words: ["상추", "깻잎", "청경채", "루꼴라"], difficulty: 2 },
      { category: "텃밭 해충 방제 도구", words: ["끈끈이트랩", "해충방제망", "천연기피제", "해충포집통"], difficulty: 3 },
      { category: "텃밭 작물 돌보기", words: ["모종심기", "솎아내기", "잡초뽑기", "해충살피기"], difficulty: 4 },
    ],
  },
  {
    id: 414,
    groups: [
      { category: "웹툰 제작용 그림 도구", words: ["액정태블릿", "스타일러스펜", "손목보호장갑", "단축키키보드"], difficulty: 1 },
      { category: "웹툰 콘티에 쓰는 요소", words: ["컷분할", "말풍선", "대사", "시점"], difficulty: 2 },
      { category: "웹툰 캐릭터 설정", words: ["이름", "성격", "직업", "말투"], difficulty: 3 },
      { category: "웹툰 원고 마감 과정", words: ["스케치완성", "선화작업", "채색", "업로드예약"], difficulty: 4 },
    ],
  },
  {
    id: 415,
    groups: [
      { category: "데스크톱 컴퓨터 핵심 부품", words: ["중앙처리장치", "메인보드", "메모리", "그래픽카드"], difficulty: 1 },
      { category: "컴퓨터 냉각 부품", words: ["CPU쿨러", "케이스팬", "수랭라디에이터", "써멀패드"], difficulty: 2 },
      { category: "컴퓨터 조립 도구", words: ["십자드라이버", "정전기방지밴드", "케이블타이", "서멀그리스"], difficulty: 3 },
      { category: "조립 뒤 컴퓨터 점검", words: ["전원켜기", "운영체제설치", "드라이버설치", "온도확인"], difficulty: 4 },
    ],
  },
  {
    id: 416,
    groups: [
      { category: "게임 개발 직군", words: ["게임기획자", "게임프로그래머", "게임그래픽디자이너", "사운드디자이너"], difficulty: 1 },
      { category: "게임 기획서 요소", words: ["게임목표", "조작방법", "캐릭터설정", "보상체계"], difficulty: 2 },
      { category: "게임 개발 테스트", words: ["오류재현", "난이도점검", "조작감확인", "밸런스조정"], difficulty: 3 },
      { category: "게임 출시 준비", words: ["등급분류신청", "스토어등록", "홍보영상제작", "업데이트계획"], difficulty: 4 },
    ],
  },
  {
    id: 417,
    groups: [
      { category: "천문관의 관측 장비", words: ["굴절망원경", "반사망원경", "천체카메라", "분광기"], difficulty: 1 },
      { category: "천문관 돔 상영 요소", words: ["별자리투영", "은하영상", "행성모형", "해설음성"], difficulty: 2 },
      { category: "밤하늘에서 관측하는 천체", words: ["토성", "안드로메다은하", "오리온성운", "플레이아데스성단"], difficulty: 3 },
      { category: "별 관측 준비물", words: ["붉은빛손전등", "방한외투", "관측일지", "별자리앱"], difficulty: 4 },
    ],
  },
  {
    id: 418,
    groups: [
      { category: "학교 방송부 장비", words: ["조정실콘솔", "인터폰", "헤드셋마이크", "방송용컴퓨터"], difficulty: 1 },
      { category: "교내 방송 대본 순서", words: ["방송시작안내", "오늘의소식", "행사공지", "방송마무리"], difficulty: 2 },
      { category: "방송부 음향 점검", words: ["마이크테스트", "배경음악확인", "스피커음량조절", "잡음확인"], difficulty: 3 },
      { category: "방송부 당번 업무", words: ["사연함확인", "대본인쇄", "장비전원끄기", "방송일지작성"], difficulty: 4 },
    ],
  },
  {
    id: 419,
    groups: [
      { category: "해외여행 환전 전 확인", words: ["현지통화확인", "환전한도확인", "수령지점확인", "신청일확인"], difficulty: 1 },
      { category: "환전 가능한 주요 통화", words: ["미국달러", "유로", "일본엔", "영국파운드"], difficulty: 2 },
      { category: "환율표에서 보는 항목", words: ["매매기준율", "살때환율", "팔때환율", "환전수수료"], difficulty: 3 },
      { category: "여행용 현금 보관 방법", words: ["지갑나눠넣기", "호텔금고이용", "복사본따로보관", "분실연락처기록"], difficulty: 4 },
    ],
  },
  {
    id: 420,
    groups: [
      { category: "향초의 왁스 종류", words: ["파라핀왁스", "비즈왁스", "팜왁스", "젤왁스"], difficulty: 1 },
      { category: "캔들 용기 재질", words: ["유리컵", "틴케이스", "도자기잔", "내열유리용기"], difficulty: 2 },
      { category: "향초 향 계열", words: ["라벤더향", "시트러스향", "우디향", "파우더향"], difficulty: 3 },
      { category: "향초 안전 수칙", words: ["환기하며태우기", "불붙은채방치않기", "가연물치우기", "완전히식힌뒤뚜껑닫기"], difficulty: 4 },
    ],
  },
  {
    id: 421,
    groups: [
      { category: "보호동물 입양 상담 내용", words: ["주거형태", "가족동의", "알레르기여부", "돌봄시간"], difficulty: 1 },
      { category: "입양 동물 건강 기록", words: ["구충일", "접종이력", "중성화여부", "건강검진결과"], difficulty: 2 },
      { category: "반려동물 맞이 준비", words: ["급수기", "울타리문", "발톱깎이", "칫솔세트"], difficulty: 3 },
      { category: "입양 첫 주 돌봄", words: ["숨을곳마련", "조용한공간유지", "식사량기록", "배변상태관찰"], difficulty: 4 },
    ],
  },
  {
    id: 422,
    groups: [
      { category: "신문 제작 단계", words: ["기사취재", "원고작성", "원고검토", "인쇄발행"], difficulty: 1 },
      { category: "신문 지면 구성", words: ["1면", "사회면", "문화면", "스포츠면"], difficulty: 2 },
      { category: "신문 편집 도구", words: ["편집용컴퓨터", "레이아웃프로그램", "사진스캐너", "교정지"], difficulty: 3 },
      { category: "신문 배달 준비", words: ["신문묶음", "배달가방", "배달명단", "배달수레"], difficulty: 4 },
    ],
  },
  {
    id: 423,
    groups: [
      { category: "마라톤 대회 참가 물품", words: ["배번", "기록칩", "팔밴드", "스포츠양말"], difficulty: 1 },
      { category: "마라톤 길목 표지", words: ["출발게이트", "계측매트", "응원펜스", "코스유도원"], difficulty: 2 },
      { category: "달리기 전 준비 운동", words: ["목돌리기", "종아리늘리기", "허벅지늘리기", "발목돌리기"], difficulty: 3 },
      { category: "마라톤 완주 뒤 관리", words: ["쿨다운걷기", "전해질음료마시기", "스트레칭", "기록확인"], difficulty: 4 },
    ],
  },
  {
    id: 424,
    groups: [
      { category: "라디오 드라마 음향 효과", words: ["문여는소리", "발자국소리", "전화벨소리", "빗소리"], difficulty: 1 },
      { category: "라디오 드라마 연기 지시", words: ["감정표현", "대사속도", "호흡간격", "발음점검"], difficulty: 2 },
      { category: "라디오 녹음 장비", words: ["마이크윈드스크린", "스튜디오마이크", "헤드폰앰프", "녹음부스"], difficulty: 3 },
      { category: "라디오 드라마 제작 순서", words: ["대본리딩", "배역선정", "효과음삽입", "전파송신"], difficulty: 4 },
    ],
  },
  {
    id: 425,
    groups: [
      { category: "자동판매기 판매 품목", words: ["탄산수", "착즙음료", "에너지바", "즉석수프"], difficulty: 1 },
      { category: "자동판매기 결제 수단", words: ["동전투입", "지폐투입", "교통카드태그", "휴대폰결제"], difficulty: 2 },
      { category: "자동판매기 관리 업무", words: ["상품채우기", "잔돈보충", "유통기한확인", "고장신고"], difficulty: 3 },
      { category: "자동판매기 이용 안내", words: ["상품번호누르기", "결제방식고르기", "구매버튼누르기", "상품꺼내기"], difficulty: 4 },
    ],
  },
  {
    id: 426,
    groups: [
      { category: "전통혼례 신랑 예복", words: ["관모", "단령", "각대", "목화"], difficulty: 1 },
      { category: "신부 전통 머리장식", words: ["떨잠", "봉황잠", "댕기", "용잠"], difficulty: 2 },
      { category: "전통 혼례 절차", words: ["전안례", "교배례", "합근례", "폐백"], difficulty: 3 },
      { category: "전통 혼례 상차림", words: ["대추", "곶감", "육포", "유과"], difficulty: 4 },
    ],
  },
  {
    id: 427,
    groups: [
      { category: "화상 회의 화면 기능", words: ["화면공유", "발언요청표시", "대화창", "가상배경"], difficulty: 1 },
      { category: "화상 회의 참가 전 점검", words: ["카메라켜기", "마이크켜기", "통신상태확인", "회의링크확인"], difficulty: 2 },
      { category: "화상 회의 진행 역할", words: ["회의주최자", "발표자", "회의서기", "참가자"], difficulty: 3 },
      { category: "화상 회의 예절", words: ["발언전음소거해제", "차례지켜말하기", "회의중자리비우지않기", "자료미리읽기"], difficulty: 4 },
    ],
  },
  {
    id: 428,
    groups: [
      { category: "온라인 강의 수강 도구", words: ["노트북", "태블릿", "유선헤드셋", "공책과펜"], difficulty: 1 },
      { category: "온라인 강의 화면 구성", words: ["강의영상", "목차목록", "학습진도", "질문게시판"], difficulty: 2 },
      { category: "온라인 학습 습관", words: ["학습시간정하기", "알림끄기", "핵심내용필기", "복습일정잡기"], difficulty: 3 },
      { category: "온라인 강의 과제 제출", words: ["파일첨부", "마감시간확인", "제출버튼누르기", "제출완료확인"], difficulty: 4 },
    ],
  },
  {
    id: 429,
    groups: [
      { category: "새 관찰 준비 장비", words: ["단안망원경", "위장망토", "관찰의자", "녹음펜"], difficulty: 1 },
      { category: "새 관찰 기록 항목", words: ["종이름", "관찰날짜", "관찰장소", "행동특징"], difficulty: 2 },
      { category: "도심에서 만나는 새", words: ["까마귀", "청둥오리", "왜가리", "박새"], difficulty: 3 },
      { category: "새 관찰 주의 사항", words: ["둥지가까이가지않기", "정해진길걷기", "새울음흉내내지않기", "관찰거리두기"], difficulty: 4 },
    ],
  },
  {
    id: 430,
    groups: [
      { category: "기차표 예매 정보", words: ["출발역", "도착역", "탑승일", "좌석등급"], difficulty: 1 },
      { category: "기차역 안내 시설", words: ["승강장대기의자", "철도역분실물센터", "역무원안내소", "유아휴게실"], difficulty: 2 },
      { category: "열차 안 승객 편의", words: ["짐선반", "콘센트", "좌석등받이", "창가테이블"], difficulty: 3 },
      { category: "기차 여행 예절", words: ["통화음량낮추기", "통로비워두기", "쓰레기챙기기", "하차준비미리하기"], difficulty: 4 },
    ],
  },
  {
    id: 431,
    groups: [
      { category: "수족관 대표 생물", words: ["클라운피시", "해마", "가오리", "바다거북"], difficulty: 1 },
      { category: "수족관 전시 수조 유형", words: ["산호수조", "산호초수조", "해파리전시관", "터널수조"], difficulty: 2 },
      { category: "생물 설명판 내용", words: ["서식해역", "먹이종류", "몸길이", "보호등급"], difficulty: 3 },
      { category: "수족관 관람 예절", words: ["수조두드리지않기", "유리벽기대지않기", "관람통로뛰지않기", "손넣지않기"], difficulty: 4 },
    ],
  },
  {
    id: 432,
    groups: [
      { category: "도예 공방 기본 재료", words: ["찰흙", "도자기물레", "유약", "성형용고무헤라"], difficulty: 1 },
      { category: "도자기 그릇 형태", words: ["커피잔", "국그릇", "화병", "밥그릇"], difficulty: 2 },
      { category: "물레 성형 순서", words: ["흙반죽하기", "중심잡기", "형태만들기", "입구다듬기"], difficulty: 3 },
      { category: "도자기 가마 굽기 단계", words: ["첫가마굽기", "유약바르기", "마감가마굽기", "완전히식히기"], difficulty: 4 },
    ],
  },
  {
    id: 433,
    groups: [
      { category: "태권도 보호 장비", words: ["몸통보호대", "머리보호구", "팔꿈치보호구", "정강이보호구"], difficulty: 1 },
      { category: "태권도 품새 차기 동작", words: ["반달차기", "안차기", "바깥차기", "뒤후려차기"], difficulty: 2 },
      { category: "태권도 기본 동작", words: ["준비서기", "아래막기", "몸통지르기", "얼굴막기"], difficulty: 3 },
      { category: "태권도 수련 예절", words: ["입장인사", "도복단정히하기", "지시경청하기", "짝과인사하기"], difficulty: 4 },
    ],
  },
  {
    id: 434,
    groups: [
      { category: "벽화 제작 도구", words: ["롤러붓", "납작붓", "페인트트레이", "보양비닐"], difficulty: 1 },
      { category: "벽화 밑그림 준비", words: ["벽면청소", "스케치그리기", "색상배치정하기", "윤곽선표시"], difficulty: 2 },
      { category: "벽화 표현 기법", words: ["명암표현", "색면나누기", "반복무늬", "원근표현"], difficulty: 3 },
      { category: "벽화 완성 뒤 관리", words: ["붓세척", "페인트뚜껑닫기", "작업장환기", "건조상태확인"], difficulty: 4 },
    ],
  },
  {
    id: 435,
    groups: [
      { category: "자동차 정비 점검 장비", words: ["차량정비용리프트", "진단기", "토크렌치", "공기압측정기"], difficulty: 1 },
      { category: "자동차 정기 교체 부품", words: ["변속기오일", "점화플러그", "연료필터", "에어컨필터"], difficulty: 2 },
      { category: "자동차 정비 요청 내용", words: ["이상소음확인", "경고등점검", "타이어마모확인", "냉각수점검"], difficulty: 3 },
      { category: "자동차 정비 완료 확인", words: ["정비내역서받기", "시험주행하기", "비용결제하기", "다음점검일기록하기"], difficulty: 4 },
    ],
  },
  {
    id: 436,
    groups: [
      { category: "스키장 기본 장비", words: ["활강용스키", "스키고정구", "스키헬멧", "방수스키복"], difficulty: 1 },
      { category: "스키장 슬로프 특징", words: ["완만한슬로프", "굽이진슬로프", "가파른슬로프", "모굴슬로프"], difficulty: 2 },
      { category: "리프트 탑승 준비", words: ["폴스트랩풀기", "안전바내리기", "탑승선맞추기", "하차지점확인"], difficulty: 3 },
      { category: "스키 활강 안전 수칙", words: ["앞사람거리두기", "코스중앙멈추지않기", "속도조절하기", "역주행하지않기"], difficulty: 4 },
    ],
  },
  {
    id: 437,
    groups: [
      { category: "꽃집 절화 종류", words: ["스위트피", "스톡", "라넌큘러스", "알스트로메리아"], difficulty: 1 },
      { category: "생화 꽃다발 포장 재료", words: ["크라프트지", "새틴리본", "철사끈", "보습지"], difficulty: 2 },
      { category: "화병 꽃 관리법", words: ["물매일갈기", "줄기비스듬히자르기", "잎물에잠기지않게하기", "직사광선피하기"], difficulty: 3 },
      { category: "꽃 주문 확인 사항", words: ["수령일", "수령시간", "꽃색상", "예산금액"], difficulty: 4 },
    ],
  },
  {
    id: 438,
    groups: [
      { category: "피아노 기본 구성", words: ["흰건반", "검은건반", "피아노다리", "건반덮개"], difficulty: 1 },
      { category: "피아노 악보 기호", words: ["높은음자리표", "낮은음자리표", "마디줄", "쉼표"], difficulty: 2 },
      { category: "피아노 연주 전 준비", words: ["손가락스트레칭", "박자소리내기", "손모양확인", "악보페이지넘길곳확인"], difficulty: 3 },
      { category: "피아노 레슨 뒤 연습", words: ["연습곡표시", "메트로놈사용", "어려운마디반복", "연습일지쓰기"], difficulty: 4 },
    ],
  },
  {
    id: 439,
    groups: [
      { category: "텃밭 채소 모종", words: ["케일", "치커리", "콜라비", "공심채"], difficulty: 1 },
      { category: "텃밭 가꾸기 도구", words: ["모종삽날", "물조리개", "작물지지대", "유기질비료"], difficulty: 2 },
      { category: "채소 재배 관리", words: ["곁순따기", "잡초제거하기", "흙북돋우기", "병든잎제거"], difficulty: 3 },
      { category: "채소 수확 준비", words: ["수확바구니", "가위소독", "수확시기확인", "세척용대야"], difficulty: 4 },
    ],
  },
  {
    id: 440,
    groups: [
      { category: "소방서 차량과 장비", words: ["화학소방차", "고가사다리차", "산소호흡기", "열화상카메라"], difficulty: 1 },
      { category: "화재 대피 때 행동", words: ["비상계단이용", "젖은수건으로입가리기", "연기반대방향이동", "엘리베이터피하기"], difficulty: 2 },
      { category: "소화기 사용 순서", words: ["안전핀뽑기", "노즐잡기", "불뿌리향하기", "손잡이누르기"], difficulty: 3 },
      { category: "소방서 견학에서 배우는 직업", words: ["구급대원", "화재조사관", "구조대원", "상황실요원"], difficulty: 4 },
    ],
  },
  {
    id: 441,
    groups: [
      { category: "법정에 있는 사람", words: ["주심판사", "배석판사", "검찰관", "피고인"], difficulty: 1 },
      { category: "법정의 자리", words: ["증언대", "변호인석", "방청좌석", "판사단상"], difficulty: 2 },
      { category: "재판 방청 전 준비", words: ["방청일정확인", "신분증지참", "입장시간맞추기", "법정호수확인"], difficulty: 3 },
      { category: "법정 방청 예절", words: ["휴대전화전원끄기", "재판중말하지않기", "사진촬영하지않기", "재판장지시따르기"], difficulty: 4 },
    ],
  },
  {
    id: 442,
    groups: [
      { category: "기상 관측 기구", words: ["노점계", "적설계", "일사계", "증발계"], difficulty: 1 },
      { category: "일기 예보에 쓰는 자료", words: ["기상위성영상", "위성사진", "등압선지도", "수치예보모델"], difficulty: 2 },
      { category: "관측소가 재는 값", words: ["기온", "상대습도", "강우강도", "기압"], difficulty: 3 },
      { category: "기상특보 발령 단계", words: ["황사주의보", "대설경보", "폭염주의보", "강풍경보"], difficulty: 4 },
    ],
  },
  {
    id: 443,
    groups: [
      { category: "수산물 경매 생선", words: ["참조기", "갈치", "광어", "소라"], difficulty: 1 },
      { category: "수산물 경매장 도구", words: ["경매종", "방수장화", "얼음삽", "운반수레"], difficulty: 2 },
      { category: "생선 신선도 확인", words: ["아가미색보기", "눈투명도확인", "살탄력눌러보기", "비린내맡아보기"], difficulty: 3 },
      { category: "낙찰 뒤 처리 절차", words: ["낙찰표받기", "대금정산", "상자포장", "냉장차상차"], difficulty: 4 },
    ],
  },
  {
    id: 444,
    groups: [
      { category: "도로 진행 방향 기호", words: ["직진화살표", "좌회전화살표", "우회전화살표", "유턴화살표"], difficulty: 1 },
      { category: "보행자 안전 표지", words: ["횡단보도표지", "어린이보호구역", "보행자전용길", "육교안내"], difficulty: 2 },
      { category: "운전자 규제 표지", words: ["진입금지", "주차금지", "속도제한", "유턴금지"], difficulty: 3 },
      { category: "교차로 진로 표지", words: ["좌회전전용", "우회전전용", "직진전용", "차로변경금지"], difficulty: 4 },
    ],
  },
  {
    id: 445,
    groups: [
      { category: "주택 리모델링 공구", words: ["전동드릴", "수평자", "줄긋개", "실리콘건"], difficulty: 1 },
      { category: "벽지 시공 준비물", words: ["도배풀", "도배용칼", "도배솔", "이음매롤러"], difficulty: 2 },
      { category: "욕실 교체 설비", words: ["세면볼", "샤워수전", "배수트랩", "환풍기"], difficulty: 3 },
      { category: "공사 전 이웃 배려", words: ["공사일정알리기", "소음시간지키기", "공용복도보호", "폐기물바로치우기"], difficulty: 4 },
    ],
  },
  {
    id: 446,
    groups: [
      { category: "영상 편집 프로그램 기능", words: ["클립자르기", "장면붙이기", "자막넣기", "오디오게인조절"], difficulty: 1 },
      { category: "촬영본 파일 관리", words: ["폴더분류", "파일이름정리", "원본백업", "버전기록"], difficulty: 2 },
      { category: "영상 색보정 항목", words: ["밝기", "검정점", "그림자", "색온도"], difficulty: 3 },
      { category: "완성 영상 내보내기", words: ["해상도선택", "파일형식지정", "인코딩시작", "재생확인"], difficulty: 4 },
    ],
  },
  {
    id: 447,
    groups: [
      { category: "재활용 센터 분류 품목", words: ["무색페트용기", "음료캔", "골판지", "폐건전지"], difficulty: 1 },
      { category: "플라스틱 배출 전 처리", words: ["내용물비우기", "물로헹구기", "라벨떼기", "재질별나누기"], difficulty: 2 },
      { category: "재활용 선별 장비", words: ["자력선별기", "압축기", "컨베이어벨트", "광학선별기"], difficulty: 3 },
      { category: "재활용품 수거 과정", words: ["수거차량도착", "선별장반입", "품목분리", "재생원료출하"], difficulty: 4 },
    ],
  },
  {
    id: 448,
    groups: [
      { category: "철물점에서 파는 고정 부품", words: ["목재나사", "육각볼트", "평와셔", "앵커핀"], difficulty: 1 },
      { category: "철물점 측정 도구", words: ["접이식자", "수직추", "두께게이지", "레이저거리측정기"], difficulty: 2 },
      { category: "문 손잡이 교체 부품", words: ["레버핸들", "래치", "스트라이크판", "사각심"], difficulty: 3 },
      { category: "철물 구매 전 확인", words: ["필요수량세기", "규격재기", "설치장소사진찍기", "호환여부묻기"], difficulty: 4 },
    ],
  },
  {
    id: 449,
    groups: [
      { category: "국악 관현악기", words: ["단소", "편종", "편경", "특종"], difficulty: 1 },
      { category: "국악 장단", words: ["굿거리", "휘모리", "세마치", "도드리"], difficulty: 2 },
      { category: "국악 공연장 관람 준비", words: ["공연시간확인", "좌석번호찾기", "공연안내책읽기", "입장권제시"], difficulty: 3 },
      { category: "국악 공연 관람 예절", words: ["연주중대화삼가기", "박수타이밍지키기", "좌석이동자제", "휴대전화무음설정"], difficulty: 4 },
    ],
  },
  {
    id: 450,
    groups: [
      { category: "한지 공예에 쓰는 종이", words: ["창호지", "색한지", "닥종이", "운용지"], difficulty: 1 },
      { category: "한지 공예 기본 도구", words: ["풀솔", "한지재단가위", "접착매트", "눌림막대"], difficulty: 2 },
      { category: "한지로 만드는 표현 기법", words: ["한지찢기", "한지꼬기", "한지겹치기", "한지구기기"], difficulty: 3 },
      { category: "한지 작품 완성 뒤 작업", words: ["작품말리기", "가장자리다듬기", "뒷면보강하기", "액자에넣기"], difficulty: 4 },
    ],
  },
  {
    id: 451,
    groups: [
      { category: "벌통 안의 꿀벌", words: ["산란여왕벌", "채집일벌", "교미수벌", "꿀벌유충"], difficulty: 1 },
      { category: "양봉에 쓰는 장비", words: ["소초집게", "봉개도", "벌털이", "꿀저장통"], difficulty: 2 },
      { category: "꿀을 채취하는 순서", words: ["소초광꺼내기", "밀랍뚜껑벗기기", "원심분리하기", "꿀거르기"], difficulty: 3 },
      { category: "양봉장에서 지킬 안전 수칙", words: ["보호망모자쓰기", "향수바르지않기", "벌통앞가로막지않기", "쏘인곳바로살피기"], difficulty: 4 },
    ],
  },
  {
    id: 452,
    groups: [
      { category: "오케스트라 관악기", words: ["잉글리시호른", "콘트라바순", "피콜로", "베이스클라리넷"], difficulty: 1 },
      { category: "오케스트라 타악기", words: ["차임벨", "슬랩스틱", "브레이크드럼", "귀로"], difficulty: 2 },
      { category: "지휘자가 악단에 주는 신호", words: ["시작알리기", "셈여림표현", "빠르기바꾸기", "연주멈추기"], difficulty: 3 },
      { category: "오케스트라 공연 전 단원 준비", words: ["악기조율하기", "보면대높이맞추기", "악보순서확인", "연주복갈아입기"], difficulty: 4 },
    ],
  },
  {
    id: 453,
    groups: [
      { category: "카누의 구성 부분", words: ["뱃머리", "배꼬리", "배옆면", "바닥뼈"], difficulty: 1 },
      { category: "카누 타기 안전 장비", words: ["패들리시", "구조투척줄", "물빠짐통", "방수지도통"], difficulty: 2 },
      { category: "카누를 앞으로 움직이는 법", words: ["J스트로크", "프라이스트로크", "크로스보우드로", "크로스보우러더"], difficulty: 3 },
      { category: "카누 출발 전 확인할 것", words: ["수위확인", "바람방향확인", "동승자역할정하기", "구명장비맞춰입기"], difficulty: 4 },
    ],
  },
  {
    id: 454,
    groups: [
      { category: "골프채 종류", words: ["치핑웨지", "로브웨지", "유틸리티클럽", "주니어클럽"], difficulty: 1 },
      { category: "골프 코스의 구역", words: ["에이프런", "티마커", "해저드", "카트도로"], difficulty: 2 },
      { category: "골프에서 공을 치는 방법", words: ["페이드샷", "드로샷", "칩샷", "로브샷"], difficulty: 3 },
      { category: "골프장 라운드 예절", words: ["뒤팀길비켜주기", "벙커모래고르기", "깃발대조심하기", "휴대전화무음두기"], difficulty: 4 },
    ],
  },
  {
    id: 455,
    groups: [
      { category: "로봇 경진대회 로봇 부품", words: ["서보모터", "초음파센서", "마이크로컨트롤러", "바퀴모듈"], difficulty: 1 },
      { category: "로봇을 조립할 때 쓰는 공구", words: ["토크드라이버", "세라믹핀셋", "열수축기", "전선압착기"], difficulty: 2 },
      { category: "로봇 주행 코드를 만들 때 정하는 것", words: ["출발조건", "센서기준값", "회전각도", "정지조건"], difficulty: 3 },
      { category: "로봇 경기 전 점검", words: ["배터리충전량확인", "모터회전확인", "센서반응시험", "예비부품챙기기"], difficulty: 4 },
    ],
  },
  {
    id: 456,
    groups: [
      { category: "응급실에서 쓰는 측정 장비", words: ["맥박산소측정기", "자동혈압계", "체온계", "심전도기"], difficulty: 1 },
      { category: "응급실 환자 분류 기준", words: ["호흡상태", "의식수준", "통증정도", "출혈여부"], difficulty: 2 },
      { category: "응급실 접수 뒤 절차", words: ["문진받기", "활력징후재기", "중증도분류받기", "진료구역안내받기"], difficulty: 3 },
      { category: "응급실에서 보호자가 할 일", words: ["복용약알리기", "증상시작시간말하기", "환자신분확인돕기", "의료진설명기록하기"], difficulty: 4 },
    ],
  },
  {
    id: 457,
    groups: [
      { category: "수족관에서 기르는 산호", words: ["사슴뿔산호", "접시산호", "망상산호", "꽃산호"], difficulty: 1 },
      { category: "해수 수조를 관리하는 장치", words: ["섬프수조", "칼슘반응기", "자동보충기", "파도발생기"], difficulty: 2 },
      { category: "해수 수조 물갈이 준비", words: ["인공해수녹이기", "새물온도맞추기", "염도맞추기", "바닥찌꺼기빼기"], difficulty: 3 },
      { category: "해수어 먹이 줄 때 주의", words: ["소량씩나누기", "남은먹이건지기", "종류별먹이확인", "급여시간일정하게하기"], difficulty: 4 },
    ],
  },
  {
    id: 458,
    groups: [
      { category: "선박 조타실 장비", words: ["자이로컴퍼스", "항해용레이더", "전자해도표시장치", "선박자동식별장치"], difficulty: 1 },
      { category: "배가 정박할 때 쓰는 장비", words: ["앵커체인", "계류비트", "방충재", "계류윈치"], difficulty: 2 },
      { category: "선박 출항 전 확인 사항", words: ["연료량점검", "기상통보확인", "항로계획확인", "통신장비시험"], difficulty: 3 },
      { category: "배 위에서 비상 상황을 알리는 법", words: ["경보음울리기", "조난신호보내기", "구명정내리기", "승객집결안내"], difficulty: 4 },
    ],
  },
  {
    id: 459,
    groups: [
      { category: "국립공원 탐방 안내 시설", words: ["탐방안내소", "대피소", "탐방로이정표", "야영장"], difficulty: 1 },
      { category: "국립공원 탐방 배낭 물품", words: ["정수알약", "응급담요", "지도케이스", "야생동물퇴치종"], difficulty: 2 },
      { category: "탐방로에서 만나는 자연 흔적", words: ["동물발자국", "깃털", "낙엽", "솔방울"], difficulty: 3 },
      { category: "국립공원 자연을 지키는 행동", words: ["지정탐방로걷기", "야생화꺾지않기", "야생동물접촉피하기", "소리낮추기"], difficulty: 4 },
    ],
  },
  {
    id: 460,
    groups: [
      { category: "나전칠기에 쓰는 자개 재료", words: ["전복껍데기", "소라껍데기", "진주조개껍데기", "복자개"], difficulty: 1 },
      { category: "나전칠기 작업 도구", words: ["실톱", "줄칼", "자개칼", "옻칠붓"], difficulty: 2 },
      { category: "나전칠기 장식 기법", words: ["끊음질", "줄음질", "타찰법", "상감법"], difficulty: 3 },
      { category: "나전칠기 완성 순서", words: ["밑그림옮기기", "자개오리기", "옻칠바르기", "광내기"], difficulty: 4 },
    ],
  },
  {
    id: 461,
    groups: [
      { category: "스쿼시 코트의 면", words: ["전면벽", "왼쪽벽", "오른쪽벽", "뒷벽"], difficulty: 1 },
      { category: "스쿼시에서 쓰는 장비", words: ["스쿼시채", "스쿼시공", "안구보호안경", "손목밴드"], difficulty: 2 },
      { category: "스쿼시의 대표 샷", words: ["스트레이트드라이브", "보스트", "스쿼시드롭", "로브"], difficulty: 3 },
      { category: "스쿼시 경기 용어", words: ["PAR방식", "렛판정", "스트로크판정", "틴"], difficulty: 4 },
    ],
  },
  {
    id: 462,
    groups: [
      { category: "휴대전화 안의 주요 부품", words: ["디스플레이패널", "배터리셀", "진동모터", "충전단자"], difficulty: 1 },
      { category: "휴대전화 분해 도구", words: ["흡착컵", "오프닝픽", "정밀드라이버", "가열패드"], difficulty: 2 },
      { category: "휴대전화 수리가 필요한 증상", words: ["터치먹통", "급격한방전", "충전불량", "스피커무음"], difficulty: 3 },
      { category: "휴대전화 수리 맡기기 전 할 일", words: ["데이터백업", "전원끄기", "잠금암호기록", "수리비견적확인"], difficulty: 4 },
    ],
  },
  {
    id: 463,
    groups: [
      { category: "컬링 팀의 선수 역할", words: ["리드", "세컨드", "서드", "스킵"], difficulty: 1 },
      { category: "컬링에서 구사하는 샷", words: ["드로우", "테이크아웃", "가드", "프리즈"], difficulty: 2 },
      { category: "컬링 선수가 신는 장비", words: ["슬라이더", "그리퍼", "슈즈커버", "발보호대"], difficulty: 3 },
      { category: "컬링 득점 구역 표식", words: ["버튼", "사피트원", "팔피트원", "십이피트원"], difficulty: 4 },
    ],
  },
  {
    id: 464,
    groups: [
      { category: "소프트웨어 테스트 단계", words: ["단위테스트", "통합테스트", "시스템테스트", "인수테스트"], difficulty: 1 },
      { category: "앱에서 발견하는 오류 유형", words: ["앱강제종료", "화면멈춤", "데이터손상", "화면배치깨짐"], difficulty: 2 },
      { category: "앱 출시 페이지에 준비할 것", words: ["앱아이콘", "출시노트", "개인정보처리방침", "스토어스크린샷"], difficulty: 3 },
      { category: "오류 보고서에 기록할 정보", words: ["재현절차", "기대결과", "실제결과", "기기정보"], difficulty: 4 },
    ],
  },
  {
    id: 465,
    groups: [
      { category: "경찰의 주요 업무 분야", words: ["순찰", "교통단속", "범죄수사", "과학수사"], difficulty: 1 },
      { category: "경찰관이 휴대하는 장비", words: ["수갑", "무전기", "보디캠", "호루라기"], difficulty: 2 },
      { category: "사건 신고 때 알려야 할 정보", words: ["발생장소", "발생시각", "인상착의", "증거유무"], difficulty: 3 },
      { category: "분실 신고 뒤 챙길 일", words: ["접수번호보관", "연락처남기기", "분실물조회", "찾은물건반납신고"], difficulty: 4 },
    ],
  },
  {
    id: 466,
    groups: [
      { category: "색소폰의 종류", words: ["소프라노색소폰", "알토색소폰", "테너색소폰", "바리톤색소폰"], difficulty: 1 },
      { category: "색소폰 연주에 필요한 부속품", words: ["갈대리드", "리거처", "색소폰마우스피스", "넥스트랩"], difficulty: 2 },
      { category: "색소폰 기본 연주법", words: ["엠부슈어", "텅잉", "롱톤", "비브라토"], difficulty: 3 },
      { category: "색소폰 연주 뒤 관리", words: ["스왑통과시키기", "코르크기름바르기", "패드물기제거", "케이스보관"], difficulty: 4 },
    ],
  },
  {
    id: 467,
    groups: [
      { category: "양모 펠트 공예에 쓰는 양모", words: ["메리노울", "코리데일울", "펠팅울", "카드울"], difficulty: 1 },
      { category: "양모 펠트 공예 도구", words: ["펠팅니들", "폼매트", "가죽골무", "펠트핀셋"], difficulty: 2 },
      { category: "양모 펠트로 만드는 소품", words: ["동물인형", "가방장식", "열쇠고리", "벽장식"], difficulty: 3 },
      { category: "양모 펠트 작품 제작 순서", words: ["도안그리기", "양모겹치기", "바늘로엉키기", "표면매만지기"], difficulty: 4 },
    ],
  },
  {
    id: 468,
    groups: [
      { category: "식물 표본에서 관찰하는 부분", words: ["잎맥", "줄기마디", "잎자루", "뿌리털"], difficulty: 1 },
      { category: "식물 표본을 누르는 도구", words: ["식물압착기", "신문지", "흡수지", "통풍판"], difficulty: 2 },
      { category: "식물 표본 라벨에 쓰는 정보", words: ["채집날짜", "채집지", "국명", "채집자이름"], difficulty: 3 },
      { category: "식물 표본 제작 순서", words: ["식물고르기", "형태펴기", "종이사이에끼우기", "완전히말리기"], difficulty: 4 },
    ],
  },
  {
    id: 469,
    groups: [
      { category: "하모니카의 종류", words: ["다이아토닉하모니카", "크로매틱하모니카", "트레몰로하모니카", "베이스하모니카"], difficulty: 1 },
      { category: "하모니카의 구성 부품", words: ["리드플레이트", "커버플레이트", "콤", "고정나사"], difficulty: 2 },
      { category: "하모니카 연주 기법", words: ["블로잉", "드로잉", "밴딩", "오버블로우"], difficulty: 3 },
      { category: "하모니카 연주 뒤 관리", words: ["침털기", "마른천닦기", "통풍보관", "리드상태점검"], difficulty: 4 },
    ],
  },
  {
    id: 470,
    groups: [
      { category: "전통 부채의 종류", words: ["합죽선", "둥근부채", "접선", "방구부채"], difficulty: 1 },
      { category: "전통 부채 만들기 재료", words: ["대나무살", "한지", "부채선", "풀"], difficulty: 2 },
      { category: "전통 부채에 그리는 소재", words: ["해태", "모란", "학", "십장생"], difficulty: 3 },
      { category: "전통 부채 제작 순서", words: ["대나무쪼개기", "살엮기", "한지붙이기", "그림그리기"], difficulty: 4 },
    ],
  },
  {
    id: 471,
    groups: [
      { category: "혼성 합창의 성부", words: ["여성고음", "여성저음", "남성고음", "남성저음"], difficulty: 1 },
      { category: "합창 지휘자가 하는 동작", words: ["박자젓기", "시작신호주기", "강약표현", "마침표시"], difficulty: 2 },
      { category: "합창 연습 전 발성법", words: ["허밍", "립트릴", "스케일연습", "횡격막호흡"], difficulty: 3 },
      { category: "합창 무대에서 지킬 예절", words: ["지휘자보기", "악보넘기는소리줄이기", "옆사람목소리듣기", "끝까지자세유지"], difficulty: 4 },
    ],
  },
  {
    id: 472,
    groups: [
      { category: "실내 조명의 종류", words: ["펜던트등", "매입등", "스탠드등", "벽등"], difficulty: 1 },
      { category: "조명 기구의 주요 부품", words: ["LED모듈", "소켓", "확산판", "전원선"], difficulty: 2 },
      { category: "공간별 알맞은 조명", words: ["식탁펜던트", "독서스탠드", "현관센서등", "욕실방습등"], difficulty: 3 },
      { category: "조명 설치 전 확인할 사항", words: ["차단기내리기", "천장하중확인", "배선상태점검", "전구규격확인"], difficulty: 4 },
    ],
  },
  {
    id: 473,
    groups: [
      { category: "와인 잔의 종류", words: ["보르도잔", "부르고뉴잔", "튜립잔", "샴페인쿠페"], difficulty: 1 },
      { category: "와인 맛을 설명하는 말", words: ["산도", "타닌", "바디", "당도"], difficulty: 2 },
      { category: "와인에 어울리는 음식", words: ["스테이크", "굴", "치즈", "초콜릿"], difficulty: 3 },
      { category: "와인 보관 시 지킬 점", words: ["빛피하기", "병눕혀두기", "온도일정하게하기", "진동줄이기"], difficulty: 4 },
    ],
  },
  {
    id: 474,
    groups: [
      { category: "체스의 기물", words: ["king", "queen", "rook", "bishop"], difficulty: 1 },
      { category: "체스 기물의 이동 방식", words: ["나이트L자이동", "룩직선이동", "비숍대각선이동", "킹한칸이동"], difficulty: 2 },
      { category: "체스의 특수 규칙", words: ["캐슬링", "앙파상", "프로모션", "스테일메이트"], difficulty: 3 },
      { category: "체스 대국 기록에 쓰는 기호", words: ["체크기호", "체크메이트기호", "잡기기호", "캐슬링기호"], difficulty: 4 },
    ],
  },
  {
    id: 475,
    groups: [
      { category: "전통 장을 담그는 재료", words: ["메줏가루", "염수", "우물물", "건고추"], difficulty: 1 },
      { category: "장독대에 두는 항아리", words: ["간장항아리", "된장항아리", "고추장항아리", "청국장항아리"], difficulty: 2 },
      { category: "장을 관리할 때 하는 일", words: ["메주건지기", "간장달이기", "된장뒤집기", "항아리뚜껑닦기"], difficulty: 3 },
      { category: "장 담그기에 알맞은 날씨", words: ["맑은날", "건조한날", "바람부는날", "일교차큰날"], difficulty: 4 },
    ],
  },
  {
    id: 476,
    groups: [
      { category: "로드자전거의 주요 부품", words: ["스템", "브레이크후드", "앞변속기", "체인텐셔너"], difficulty: 1 },
      { category: "자전거 장거리 주행 물품", words: ["하이드레이션팩", "예비튜브", "CO2인플레이터", "젤리보충식"], difficulty: 2 },
      { category: "자전거 오르막 주행 요령", words: ["낮은기어쓰기", "상체숙이기", "일정한호흡", "페달원그리기"], difficulty: 3 },
      { category: "자전거 라이딩 뒤 점검", words: ["체인닦기", "공기압측정", "림마모확인", "볼트조임확인"], difficulty: 4 },
    ],
  },
  {
    id: 477,
    groups: [
      { category: "주방 칼의 종류", words: ["셰프나이프", "페티나이프", "톱니칼", "사시미칼"], difficulty: 1 },
      { category: "칼 손질에 쓰는 도구", words: ["숫돌", "연마봉", "칼갈이", "마른행주"], difficulty: 2 },
      { category: "식재료별 알맞은 칼질", words: ["채썰기", "다지기", "깍둑썰기", "어슷썰기"], difficulty: 3 },
      { category: "칼 사용 시 지킬 안전 수칙", words: ["도마위에서썰기", "칼날안쪽으로옮기기", "젖은손닦기", "칼집에보관하기"], difficulty: 4 },
    ],
  },
  {
    id: 478,
    groups: [
      { category: "인쇄물의 기본 구성 요소", words: ["표제지", "헌사", "머리말", "찾아보기"], difficulty: 1 },
      { category: "인쇄 전 교정에서 살필 것", words: ["오탈자", "줄바꿈", "쪽번호", "이미지해상도"], difficulty: 2 },
      { category: "인쇄 방식의 종류", words: ["옵셋인쇄", "활판인쇄", "콜로타이프", "리소그래프"], difficulty: 3 },
      { category: "책 제본 방식", words: ["무선제본", "중철제본", "양장제본", "스프링제본"], difficulty: 4 },
    ],
  },
  {
    id: 479,
    groups: [
      { category: "경매에서 쓰는 사람 이름", words: ["입찰진행요원", "출품자", "응찰자", "낙찰자"], difficulty: 1 },
      { category: "경매 진행 순서", words: ["물품확인", "시작가제시", "호가올리기", "낙찰선언"], difficulty: 2 },
      { category: "미술품 상태를 설명하는 말", words: ["진품", "복제품", "컨디션리포트", "출처"], difficulty: 3 },
      { category: "경매 낙찰 뒤 할 일", words: ["낙찰서서명", "대금결제", "작품보험가입", "운송일정조율"], difficulty: 4 },
    ],
  },
  {
    id: 480,
    groups: [
      { category: "파스타 면의 종류", words: ["리가토니", "오레키에테", "카바타피", "파르팔레"], difficulty: 1 },
      { category: "생면 반죽에 넣는 재료", words: ["세몰리나가루", "달걀노른자", "듀럼밀가루", "반죽용물"], difficulty: 2 },
      { category: "생면을 만드는 순서", words: ["반죽치대기", "반죽휴지시키기", "밀대로펴기", "면썰기"], difficulty: 3 },
      { category: "파스타 소스의 종류", words: ["볼로네제", "알프레도", "페스토", "아라비아타"], difficulty: 4 },
    ],
  },
  {
    id: 481,
    groups: [
      { category: "전기차 충전 방식", words: ["완속충전", "급속충전", "초급속충전", "이동형충전"], difficulty: 1 },
      { category: "전기차 충전에 쓰는 기기", words: ["충전기본체", "전력계", "충전건", "충전카드"], difficulty: 2 },
      { category: "충전 시작 전 확인할 사항", words: ["충전구위치확인", "충전구덮개열기", "케이블손상점검", "차종호환성확인"], difficulty: 3 },
      { category: "충전 앱에서 확인하는 정보", words: ["충전소위치", "이용가능여부", "충전요금", "충전완료알림"], difficulty: 4 },
    ],
  },
  {
    id: 482,
    groups: [
      { category: "대금의 구멍", words: ["취구", "청공", "지공", "칠성공"], difficulty: 1 },
      { category: "대금 연주에 쓰는 재료", words: ["대나무관", "갈대청", "청풀", "감개실"], difficulty: 2 },
      { category: "대금의 대표 연주 기법", words: ["청울리기", "요성", "퇴성", "추성"], difficulty: 3 },
      { category: "대금 연주 뒤 관리", words: ["청상태살피기", "관안쪽닦기", "습기말리기", "전용집에넣기"], difficulty: 4 },
    ],
  },
  {
    id: 483,
    groups: [
      { category: "필름 사진의 종류", words: ["흑백필름", "컬러네거필름", "슬라이드필름", "일회용카메라"], difficulty: 1 },
      { category: "필름 현상에 쓰는 도구", words: ["현상탱크", "필름릴", "약품온도계", "필름집게"], difficulty: 2 },
      { category: "필름 현상에 쓰는 약품", words: ["현상액", "정지액", "정착액", "수세촉진제"], difficulty: 3 },
      { category: "필름 현상의 주요 순서", words: ["암백에서필름감기", "약품온도맞추기", "정해진시간흔들기", "필름말리기"], difficulty: 4 },
    ],
  },
  {
    id: 484,
    groups: [
      { category: "해양 구조에 쓰는 장비", words: ["구조보트", "구명보드", "투척줄", "잠수헬멧"], difficulty: 1 },
      { category: "바다에서 보내는 구조 신호", words: ["불꽃신호기", "구조무전", "호루라기신호", "신호거울반사"], difficulty: 2 },
      { category: "물에 빠진 사람을 도울 때 할 일", words: ["구명부환던지기", "안전한곳으로유도하기", "호흡상태확인", "체온유지하기"], difficulty: 3 },
      { category: "구조 보트 출항 전 점검", words: ["연료량확인", "통신장비점검", "구급상자확인", "기상특보확인"], difficulty: 4 },
    ],
  },
  {
    id: 485,
    groups: [
      { category: "집에서 기르기 좋은 버섯", words: ["양송이버섯", "목이버섯", "만가닥버섯", "노루궁뎅이버섯"], difficulty: 1 },
      { category: "버섯 재배에 쓰는 재료", words: ["버섯배지", "버섯종균", "재배봉", "습도측정기"], difficulty: 2 },
      { category: "버섯이 잘 자라는 환경", words: ["높은습도", "서늘한온도", "간접광", "공기순환"], difficulty: 3 },
      { category: "버섯을 수확할 때 하는 일", words: ["갓모양확인", "밑동비틀기", "이물질털기", "통풍용기에담기"], difficulty: 4 },
    ],
  },
  {
    id: 486,
    groups: [
      { category: "만두의 종류", words: ["고기만두", "김치만두", "새우만두", "채소만두"], difficulty: 1 },
      { category: "만두소에 넣는 재료", words: ["다진돼지고기", "부추", "두부", "당면"], difficulty: 2 },
      { category: "만두를 빚을 때 하는 동작", words: ["만두피에소올리기", "가장자리에물묻히기", "주름잡기", "끝맞붙이기"], difficulty: 3 },
      { category: "만두를 익히는 방법", words: ["찜기에찌기", "물에삶기", "팬에굽기", "기름에튀기기"], difficulty: 4 },
    ],
  },
  {
    id: 487,
    groups: [
      { category: "피아노 조율에 쓰는 도구", words: ["조율망치", "음차", "뮤트고무", "조율레버"], difficulty: 1 },
      { category: "피아노 안의 주요 부품", words: ["피아노줄", "해머", "댐퍼", "음향판"], difficulty: 2 },
      { category: "피아노 조율에서 맞추는 것", words: ["기준음높이", "옥타브간격", "현의장력", "화음울림"], difficulty: 3 },
      { category: "피아노 조율 뒤 확인할 점", words: ["건반반응확인", "페달작동확인", "잡음듣기", "조율기록남기기"], difficulty: 4 },
    ],
  },
  {
    id: 488,
    groups: [
      { category: "유성우 관측에 쓰는 물건", words: ["별자리판", "야광시계", "붉은손전등", "기록수첩"], difficulty: 1 },
      { category: "유성우를 설명하는 말", words: ["복사점", "유성체", "화구", "잔광"], difficulty: 2 },
      { category: "유성우 관측에 알맞은 조건", words: ["달빛적은밤", "구름없는하늘", "도시불빛적은곳", "넓게트인시야"], difficulty: 3 },
      { category: "유성을 본 뒤 기록할 정보", words: ["발견시각", "이동방향", "관측개수", "색깔"], difficulty: 4 },
    ],
  },
  {
    id: 489,
    groups: [
      { category: "연의 종류", words: ["방패연", "가오리연", "꼬리연", "액막이연"], difficulty: 1 },
      { category: "연을 만드는 재료", words: ["연살대", "가벼운종이", "연실", "풀칠붓"], difficulty: 2 },
      { category: "연을 띄울 때 하는 동작", words: ["바람방향살피기", "연줄풀기", "연줄당기기", "실감개돌리기"], difficulty: 3 },
      { category: "연날리기 뒤 하는 정리", words: ["연줄감기", "연살대점검", "종이찢어진곳붙이기", "건조한곳보관"], difficulty: 4 },
    ],
  },
];

export function getTodaysPuzzle(): Puzzle {
  const days = getDaysSinceStart();
  return puzzles[((days % puzzles.length) + puzzles.length) % puzzles.length];
}

export function getPuzzleNumber(): number {
  return getDaysSinceStart() + 1;
}
