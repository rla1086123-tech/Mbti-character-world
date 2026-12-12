# 🎀 MBTI 꼬마 월드

5가지 테마 × 16명 = **꼬마 캐릭터 80종**으로 즐기는 한국어 MBTI 심리테스트입니다.
빌드 도구 없이 **정적 파일만으로** 동작해서 어디든 바로 올릴 수 있어요.

| 테마 | 아이콘 | 문항 | 캐릭터 |
| --- | --- | --- | --- |
| 일상 (기본) | 🍓 | 12 | 16 |
| 회사생활 (직장인) | 💼 | 12 | 16 |
| 학교생활 (중·고등학생) | 🏫 | 12 | 16 |
| 대학생활 (캠퍼스) | 🎓 | 12 | 16 |
| 대학원생활 (랩실) | 🔬 | 12 | 16 |

## ✨ 기능

- 테마 허브에서 테마를 고르면 테마별 색·아이콘·캐릭터로 화면이 바뀝니다.
- 12문항 2지선다 → MBTI 유형 계산 → 유형별 캐릭터·한줄 대사·태그·특징 3가지 표시
- 축별 성향 비율 막대 그래프 (E/I, S/N, T/F, J/P)
- 케미 도감 (환상의 짝꿍 / 의외의 조합) — 눌러서 바로 이동
- 테마별 16종 도감
- 결과 카드 **PNG 이미지 저장** (캔버스로 기기에서 바로 생성)
- 최근 결과 브라우저 저장(localStorage) 후 다시 보기
- 다크 모드(시스템 설정) 대응, 반응형(모바일/태블릿/PC)
- Google AdSense 광고 슬롯 2곳 + 개인정보처리방침 + ads.txt 템플릿

## 📁 파일 구조

```
mbti-character-world/
├── index.html            메인 페이지 (화면 5개 + 광고 슬롯 주석)
├── privacy.html          개인정보처리방침 (AdSense 심사용)
├── ads.txt               AdSense ads.txt 템플릿
├── robots.txt            검색 로봇 안내
├── README.md
├── css/
│   └── style.css         전체 스타일 (테마 색은 CSS 변수로 교체)
└── js/
    ├── data-everyday.js  일상 테마 (12문항 + 16캐릭터)
    ├── data-office.js    회사생활 테마
    ├── data-school.js    학교생활 테마
    ├── data-campus.js    대학생활 테마
    ├── data-lab.js       대학원생활 테마
    └── core.js           캐릭터 SVG 렌더러 · 퀴즈 · 결과 · PNG 저장 · AdSense 로더
```

## 🖥️ 로컬에서 미리 보기

1. 폴더째로 다운로드한 뒤 `index.html` 을 브라우저로 열면 바로 동작합니다.
   (파일을 더블클릭해도 되고, 폰트만 인터넷에서 불러옵니다.)
2. 로컬 서버로 보고 싶다면:

```bash
cd mbti-character-world
python3 -m http.server 8080
# 브라우저에서 http://localhost:8080 접속
```

> 광고 ID가 placeholder(`ca-pub-XXXXXXXXXXXXXXXX`)인 동안에는 광고가 요청되지 않고
> “광고 영역 · AdSense 승인 후 표시됩니다” 안내만 보입니다. 미리보기가 깨지지 않습니다.

## 💰 AdSense 설정 (승인 후)

AdSense에서 **사이트 승인**을 받은 다음 아래 4곳을 바꿔 주세요.

### 1) `js/core.js` — 광고 ID와 슬롯 번호

```js
var SITE = {
  name: 'MBTI 꼬마 월드',
  adsense: {
    client: 'ca-pub-1234567890123456',   // ← 내 게시자 ID
    adSlotTop: '1234567890',             // ← 홈 광고 단위 슬롯 번호
    adSlotResult: '0987654321'           // ← 결과 화면 광고 단위 슬롯 번호
  }
};
```

- `client` 값이 `ca-pub-` + 숫자 16자리 형식이 되면 core.js가 AdSense 스크립트를
  자동으로 한 번만 불러오고, 아래 `ins` 태그에 `data-ad-client` / `data-ad-slot` 을 채워 광고를 요청합니다.
- 슬롯 번호는 AdSense → 광고 → **광고 단위별** 에서 만든 뒤 확인할 수 있습니다.

### 2) `index.html` `<head>` — 스크립트 주석 해제 (선택)

`<head>` 안에 주석으로 감싼 AdSense 스크립트가 있습니다.
core.js의 자동 로더를 쓰지 않고 직접 넣고 싶을 때만 주석을 풀고 ID를 바꿔 주세요.
둘 다 설정해도 스크립트가 중복으로 로드되지는 않습니다.

### 3) `ads.txt`

```
google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0
```

`pub-XXXXXXXXXXXXXXXX` 을 실제 ID로 바꾼 뒤, 배포 도메인의 루트에서
`https://내도메인/ads.txt` 로 접속되는지 확인하세요.

### 4) 광고 슬롯 위치

`index.html` 안에 주석으로 표시되어 있습니다.

- **슬롯 1**: 홈 화면, 테마 목록 아래 (`id="adSlotTop"`)
- **슬롯 2**: 결과 화면, 결과 카드 아래 (`id="adSlotResult"`)

슬롯을 더 넣고 싶다면 같은 `.ad-slot` 블록을 복사하고 core.js의 `requestAd()` 에 연결하면 됩니다.

## 🚀 배포하기

정적 사이트라서 어떤 호스팅이든 됩니다.

### Netlify Drop (가장 쉬움, 무료)
1. <https://app.netlify.com/drop> 접속
2. `mbti-character-world` 폴더를 통째로 드래그 앤 드롭
3. 발급된 주소로 바로 접속 가능 → 사이트 이름 변경은 Site settings에서

### Vercel
```bash
npm i -g vercel
cd mbti-character-world
vercel
```

### GitHub Pages
```bash
git init
git add .
git commit -m "MBTI 꼬마 월드"
git branch -M main
git remote add origin https://github.com/사용자명/저장소명.git
git push -u origin main
```
저장소 → Settings → Pages → Branch: `main` / root 선택.

### Cloudflare Pages
- 대시보드 → Workers & Pages → Pages → Connect to Git → 프레임워크 없음(Build command 비움, Output directory `/`)

### 카페24 · 가비아 등 웹호스팅(FTP)
- `public_html` (또는 `www`) 폴더에 파일 전체 업로드

## ✅ 배포 후 체크리스트

- [ ] `index.html` 의 `canonical`, `og:url` 을 실제 도메인으로 변경
- [ ] `privacy.html` 의 운영자명·이메일을 실제 정보로 변경
- [ ] `https://내도메인/privacy.html` 접속 확인 (푸터 링크도 확인)
- [ ] `https://내도메인/ads.txt` 접속 및 ID 일치 확인
- [ ] 모바일에서 테스트 1회 완료 → 결과 카드 저장이 되는지 확인
- [ ] AdSense 심사 신청 (사이트 승인 후 광고 단위 생성)

### AdSense 승인 팁
- 개인정보처리방침·문의처·콘텐츠가 실제로 보여야 합니다(이 프로젝트는 충족).
- 광고가 콘텐츠를 가리거나 클릭을 유도하는 문구(“광고를 눌러 주세요” 등)를 넣지 마세요.
- 승인 전에는 광고 코드를 넣지 않아도 됩니다. 승인 후 위 1)~3)만 채우면 됩니다.
- 트래픽이 거의 없는 신규 도메인은 승인이 늦어질 수 있으니, 검색 유입(네이버 블로그·인스타 공유 등)을 함께 준비하면 좋습니다.

## 🛠️ 내용 수정하기

### 문항 바꾸기
`js/data-office.js` 등 테마 파일의 `questions` 배열을 수정합니다.

```js
{
  axis: 'EI',                       // EI / SN / TF / JP 중 하나 (각 3문항씩 = 12문항)
  q: '질문 문장',
  a: { text: 'A 선택지', val: 'E' }, // val 은 axis의 앞/뒤 글자
  b: { text: 'B 선택지', val: 'I' }
}
```

### 캐릭터 바꾸기
같은 파일의 `types` 객체에서 유형별로 수정합니다.

```js
ENFP: {
  name: '캐릭터 이름',
  quote: '"한줄 대사"',
  tags: ['#태그1', '#태그2', '#태그3'],
  traits: ['특징 1', '특징 2', '특징 3'],
  bg: '#EAF2FF', body: '#FFD0B5', cheek: '#FF8FAB',  // 색상
  shape: 'puppy',   // puppy bear fox lion bunny owl cat penguin hamster squirrel frog ghost
  eyes: 'sparkle',  // sparkle happy wink sleepy dreamy
  mouth: 'happy',   // smile happy cat tiny
  prop: 'memo'      // coffee laptop memo tie pencil lunchbox ball book headphones cap goggles flask testtube wrench
                    // + crown sprout glasses ribbon strawberry star sparkle heart bolt cloud clover
}
```

### 테마 색 바꾸기
각 테마 파일 상단의 `palette.light` / `palette.dark` 값을 바꾸면
배경·강조색·버튼 색이 한 번에 바뀝니다.

### 테마 순서·추가
`js/core.js` 의 `THEME_ORDER` 배열 순서를 바꾸면 허브 순서가 바뀝니다.
새 테마를 추가하려면 `data-*.js` 를 하나 더 만들고 `index.html` 에 `<script>` 를 추가한 뒤
`THEME_ORDER` 에 id를 넣어 주세요.

## 📌 참고

- 폰트: Google Fonts **Jua**, **Gaegu** / **Pretendard**(CDN) — 인터넷이 없으면 시스템 폰트로 표시됩니다.
- 캐릭터는 모두 코드로 그린 SVG라서 이미지 파일이 필요 없고, 결과 카드도 서버 없이 생성됩니다.
- 이 테스트는 재미를 위한 콘텐츠이며 전문적인 심리 진단이 아닙니다.
