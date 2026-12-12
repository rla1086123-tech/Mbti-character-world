/* =========================================================
   테마 2 · 학교생활 (중·고등학생 버전) 🏫
   - 쉬는 시간, 급식, 수행평가, 시험기간, 체육대회 등 12문항
   - 학교생활 테마 꼬마 캐릭터 16종
   ========================================================= */
window.MBTI_THEMES = window.MBTI_THEMES || {};

window.MBTI_THEMES.school = {
  id: 'school',
  icon: '🏫',
  name: '학교생활',
  sub: '중·고등학생',
  tagline: '쉬는 시간부터 체육대회까지, 우리 반 꼬마는?',
  kicker: '학생 12문항 · 1분 심리테스트',
  introTitle: '우리 반에 숨어 있는<br>꼬마 캐릭터는 누구?',
  introSub: '쉬는 시간, 급식, 수행평가, 시험기간까지<br>12가지 선택으로 찾는 학교 MBTI 16종',
  heroCodes: ['ENFP', 'ESFP', 'ESFJ', 'INFP', 'ISTJ', 'ESTP'],
  axes: { E: '친구들과', I: '혼자충전', S: '현실', N: '상상', T: '팩트', F: '마음', J: '계획', P: '즉흥' },
  palette: {
    light: {
      bg: '#FFF9EE', bgDot: '#FFE6BC', surface: '#FFFFFF', surfaceSoft: '#FFF4DF',
      border: '#F6DDB4', text: '#4A3A2A', textSub: '#9A8064', accent: '#F2994A',
      accentDark: '#D97A2B', accentSoft: '#FFEBD3', butter: '#FFE382',
      mint: '#7CE0C3', lavender: '#C7B2FF', shadow: 'rgba(242, 153, 74, 0.16)'
    },
    dark: {
      bg: '#221B12', bgDot: '#3A2E1E', surface: '#2A2218', surfaceSoft: '#362C1F',
      border: '#4E4029', text: '#FFF6E8', textSub: '#C9B392', accent: '#FFB26B',
      accentDark: '#E29049', accentSoft: '#3D2E1C', butter: '#FFE382',
      mint: '#7CE0C3', lavender: '#C7B2FF', shadow: 'rgba(0, 0, 0, 0.42)'
    }
  },
  questions: [
    {
      axis: 'EI',
      q: '쉬는 시간 10분, 나는?',
      a: { text: '친구들 모여 있는 곳으로 가서 수다 떤다', val: 'E' },
      b: { text: '자리에 앉아 조용히 쉬거나 책을 본다', val: 'I' }
    },
    {
      axis: 'EI',
      q: '체육대회 응원석에서 내 모습은?',
      a: { text: '목이 쉬도록 응원하고 분위기를 띄운다', val: 'E' },
      b: { text: '조용히 박수 치며 옆 친구와 이야기한다', val: 'I' }
    },
    {
      axis: 'EI',
      q: '모둠 활동으로 새 조가 짜였다.',
      a: { text: '먼저 인사하고 대화를 이끌어 본다', val: 'E' },
      b: { text: '누가 말을 걸어 줄 때까지 조용히 있는다', val: 'I' }
    },
    {
      axis: 'SN',
      q: '수행평가 안내를 받으면 제일 먼저 하는 일은?',
      a: { text: '평가 기준표와 제출 형식을 꼼꼼히 읽는다', val: 'S' },
      b: { text: '주제를 어떻게 풀어낼지 상상을 펼친다', val: 'N' }
    },
    {
      axis: 'SN',
      q: '오늘 급식 메뉴를 볼 때 나는?',
      a: { text: '뭐가 나오는지 정확히 확인하고 기대한다', val: 'S' },
      b: { text: '"이거 먹으면 기분이 어떨까" 상상하며 고른다', val: 'N' }
    },
    {
      axis: 'SN',
      q: '시험 범위를 들었을 때 머릿속에 먼저 그려지는 건?',
      a: { text: '교과서 페이지와 출제 포인트 목록', val: 'S' },
      b: { text: '선생님 의도와 나올 것 같은 문제의 그림', val: 'N' }
    },
    {
      axis: 'TF',
      q: '친구가 시험을 망쳤다며 울먹인다. 내 첫 반응은?',
      a: { text: '"어디서 틀렸는지 보자, 다음엔 맞출 수 있어"', val: 'T' },
      b: { text: '"많이 속상했겠다…" 먼저 마음을 달랜다', val: 'F' }
    },
    {
      axis: 'TF',
      q: '모둠 과제 역할 분담에서 더 중요한 건?',
      a: { text: '공평하고 효율적으로 나누는 것', val: 'T' },
      b: { text: '서로 기분 상하지 않게 정하는 것', val: 'F' }
    },
    {
      axis: 'TF',
      q: '선생님께 듣고 싶은 칭찬은?',
      a: { text: '"네가 낸 아이디어가 정말 논리적이었어"', val: 'T' },
      b: { text: '"너는 늘 친구들을 배려하는구나"', val: 'F' }
    },
    {
      axis: 'JP',
      q: '시험 2주 전, 내 공부 계획은?',
      a: { text: '날짜별 계획표를 세워 하나씩 지워 나간다', val: 'J' },
      b: { text: '그날그날 기분과 급한 것에 따라 공부한다', val: 'P' }
    },
    {
      axis: 'JP',
      q: '친구가 갑자기 "지금 놀러 가자"고 한다.',
      a: { text: '"잠깐, 숙제부터 끝내고 갈 수 있어?"', val: 'J' },
      b: { text: '"좋아 바로 가자!" 하고 따라 나선다', val: 'P' }
    },
    {
      axis: 'JP',
      q: '가방 싸는 나만의 스타일은?',
      a: { text: '시간표 보고 교과서와 준비물을 미리 다 챙긴다', val: 'J' },
      b: { text: '아침에 필요한 것만 대충 챙긴다', val: 'P' }
    }
  ],
  types: {
    ENFP: {
      name: '쉬는시간 텐션 강아지',
      quote: '"야 이거 진짜 웃긴데 들어봐!"',
      tags: ['#쉬는시간히어로', '#웃음담당', '#친구많음'],
      traits: [
        '쉬는 시간 종이 울리면 제일 먼저 교실 밖으로 나가요.',
        '웃긴 이야기로 주변을 항상 웃게 해요.',
        '숙제는 가끔 마지막 날 기억력에 맡길 때가 있어요.'
      ],
      bg: '#FFF4E3', body: '#FFD0B5', cheek: '#FF8FAB',
      shape: 'puppy', eyes: 'sparkle', mouth: 'happy', prop: 'pencil'
    },
    ENFJ: {
      name: '우리 반 반장 골든베어',
      quote: '"다 같이 하면 재밌잖아, 내가 준비해 볼게!"',
      tags: ['#반장감성', '#챙김왕', '#단체활동러버'],
      traits: [
        '조별 활동에서 자연스럽게 역할을 나눠 줘요.',
        '친구가 힘들어 보이면 먼저 다가가 물어봐요.',
        '칭찬을 아끼지 않아서 모두의 기분이 좋아져요.'
      ],
      bg: '#FFF8DD', body: '#FFE08A', cheek: '#FF8FA3',
      shape: 'bear', eyes: 'sparkle', mouth: 'smile', prop: 'heart'
    },
    ENTP: {
      name: '질문 폭격 여우',
      quote: '"선생님, 근데 이거 반대로 하면 안 돼요?"',
      tags: ['#꼬리질문', '#토론러버', '#엉뚱한발상'],
      traits: [
        '수업 중 궁금한 게 생기면 손을 들고 바로 물어요.',
        '"왜 그렇게 해야 해요?"를 참지 못해요.',
        '엉뚱한 아이디어로 조별 과제를 재밌게 만들어요.'
      ],
      bg: '#EAF6FF', body: '#FFB085', cheek: '#FF7B9C',
      shape: 'fox', eyes: 'wink', mouth: 'cat', prop: 'book'
    },
    ENTJ: {
      name: '체육대회 작전 사자',
      quote: '"이기려면 순서를 짜야 해. 내가 계획 짤게."',
      tags: ['#승부욕', '#계획대장', '#체육대회MVP'],
      traits: [
        '체육대회 종목 순서까지 머릿속으로 짜 놓아요.',
        '맡은 일은 끝까지 해내고 친구들도 챙겨요.',
        '지는 걸 싫어하지만 이기고 나면 다 같이 하이파이브해요.'
      ],
      bg: '#FFF0DE', body: '#FFC46B', cheek: '#FF85A1',
      shape: 'lion', eyes: 'sparkle', mouth: 'happy', prop: 'ball'
    },
    INFP: {
      name: '옥상 낭만 토끼',
      quote: '"우리 학교 옥상 하늘이 제일 예뻐… 거기서 쉬자."',
      tags: ['#감성충만', '#일기장친구', '#상상력부자'],
      traits: [
        '창밖 풍경과 노을을 유난히 좋아해요.',
        '친한 친구에게만 속마음을 살짝 보여줘요.',
        '머릿속에는 항상 작은 소설이 한 편 있어요.'
      ],
      bg: '#F6F0FF', body: '#FFFFFF', cheek: '#FFA8C5',
      shape: 'bunny', eyes: 'dreamy', mouth: 'cat', prop: 'book'
    },
    INFJ: {
      name: '고민 상담 부엉이',
      quote: '"너 요즘 표정이 안 좋아 보여… 무슨 일 있어?"',
      tags: ['#고민상담', '#조용한관찰자', '#다정함'],
      traits: [
        '친구의 작은 변화도 금방 알아차려요.',
        '비밀을 잘 지켜서 고민 상담 상대로 인기 만점이에요.',
        '혼자 조용히 생각하는 시간이 필요해요.'
      ],
      bg: '#F0F2FF', body: '#B8C4FF', cheek: '#FFADCC',
      shape: 'owl', eyes: 'sparkle', mouth: 'smile', prop: 'book'
    },
    INTP: {
      name: '도서관 아기고양이',
      quote: '"아 그 공식 원리가 궁금해서 책 찾아보고 있어."',
      tags: ['#호기심', '#도서관단골', '#혼자탐구'],
      traits: [
        '관심 있는 주제는 끝까지 파고들어요.',
        '수업 시간엔 조용하지만 질문은 아주 깊어요.',
        '급식 줄보다 도서관을 먼저 찾을 때가 있어요.'
      ],
      bg: '#EDF7F3', body: '#D9E2EC', cheek: '#FFA6B8',
      shape: 'cat', eyes: 'sleepy', mouth: 'cat', prop: 'glasses'
    },
    INTJ: {
      name: '시험 대비 펭귄',
      quote: '"시험 2주 전 계획표 이미 다 짰어."',
      tags: ['#플래너장인', '#효율공부', '#목표달성'],
      traits: [
        '시험 범위를 나눠 날짜별 계획표를 만들어요.',
        '벼락치기보다 미리 준비하는 게 편해요.',
        '목표한 성적을 이루면 조용히 혼자 뿌듯해해요.'
      ],
      bg: '#F1EEFB', body: '#8D99AE', cheek: '#FFA8B8',
      shape: 'penguin', eyes: 'sparkle', mouth: 'tiny', prop: 'memo'
    },
    ESFP: {
      name: '급식 리액션 햄스터',
      quote: '"오늘 급식 카레래!! 빨리 가자!!"',
      tags: ['#급식기대주', '#리액션부자', '#인기쟁이'],
      traits: [
        '아침에 급식 식단표부터 확인해요.',
        '웃음소리가 커서 어디 있는지 금방 알 수 있어요.',
        '사진 찍기와 장식 꾸미기를 좋아해요.'
      ],
      bg: '#FFF0F1', body: '#FFE0CC', cheek: '#FF6B9D',
      shape: 'hamster', eyes: 'happy', mouth: 'happy', prop: 'lunchbox'
    },
    ESFJ: {
      name: '친구 챙기는 다람쥐',
      quote: '"너 오늘 체육복 안 챙겼지? 내 여분 있어."',
      tags: ['#준비만전', '#친구걱정', '#기억력천재'],
      traits: [
        '친구 생일과 준비물을 다 기억해요.',
        '챙겨 주고 고맙다는 말을 들으면 하루가 좋아요.',
        '무리 안에서 분위기가 안 좋지 않게 살펴요.'
      ],
      bg: '#FFF6E6', body: '#F7B787', cheek: '#FF85A1',
      shape: 'squirrel', eyes: 'sparkle', mouth: 'smile', prop: 'lunchbox'
    },
    ESTP: {
      name: '쉬는시간 축구 냥이',
      quote: '"고민은 나중에, 일단 공 찰 사람!"',
      tags: ['#몸이먼저', '#순발력', '#운동장주인공'],
      traits: [
        '가만히 앉아 있기보다 몸을 움직이는 게 좋아요.',
        '운동장에서 누구보다 빠르게 달려요.',
        '시원시원한 성격으로 친구가 많아요.'
      ],
      bg: '#FFF3E0', body: '#FFBE76', cheek: '#FF7979',
      shape: 'cat', eyes: 'wink', mouth: 'happy', prop: 'ball'
    },
    ESTJ: {
      name: '시간표 지키는 비버',
      quote: '"다음 시간 준비물 다 챙겼지? 나는 다 챙겼어."',
      tags: ['#규칙생활', '#준비철저', '#믿음직'],
      traits: [
        '시간표와 준비물을 항상 미리 확인해요.',
        '반 규칙을 잘 지키고 친구들에게도 알려줘요.',
        '맡은 청소 구역은 끝까지 깔끔하게 해요.'
      ],
      bg: '#F2F4F8', body: '#D4A373', cheek: '#FF8FAB',
      shape: 'bear', eyes: 'sparkle', mouth: 'tiny', prop: 'memo'
    },
    ISFP: {
      name: '미술실 개구리',
      quote: '"이 색 조합 진짜 예쁘지 않아? 나 이거 그릴래."',
      tags: ['#감성충만', '#조용한화가', '#취향확고'],
      traits: [
        '미술 시간이 제일 기다려져요.',
        '예쁜 문구와 색에 조용히 마음을 빼앗겨요.',
        '말은 적어도 자기 취향은 확실해요.'
      ],
      bg: '#EDFBEE', body: '#9BF6B0', cheek: '#FF9EBB',
      shape: 'frog', eyes: 'sleepy', mouth: 'cat', prop: 'pencil'
    },
    ISFJ: {
      name: '보건실 요정 유령',
      quote: '"머리 아프면 보건실 가자, 내가 같이 가 줄게."',
      tags: ['#숨은천사', '#세심함', '#믿음직친구'],
      traits: [
        '넘어진 친구를 조용히 일으켜 줘요.',
        '준비물을 두 개씩 챙겨서 없는 친구에게 빌려줘요.',
        '약속은 꼭 지키는 편이에요.'
      ],
      bg: '#FFF1F6', body: '#FFFFFF', cheek: '#FFA8C5',
      shape: 'ghost', eyes: 'dreamy', mouth: 'smile', prop: 'lunchbox'
    },
    ISTP: {
      name: '실과실 너구리',
      quote: '"그거 이렇게 하면 돼. 내가 해 줄게."',
      tags: ['#손재주', '#쿨한친구', '#무뚝뚝다정'],
      traits: [
        '만들기나 수리 과제를 척척 해내요.',
        '말수는 적지만 필요한 순간에 딱 나타나요.',
        '남 눈치 보지 않고 내 방식대로 해요.'
      ],
      bg: '#EDF1F6', body: '#B0BEC5', cheek: '#FFA6B8',
      shape: 'fox', eyes: 'sleepy', mouth: 'tiny', prop: 'pencil'
    },
    ISTJ: {
      name: '과제 기록 다람쥐',
      quote: '"숙제 다 적어 뒀어, 하나도 안 빠졌어."',
      tags: ['#숙제체크', '#성실', '#메모왕'],
      traits: [
        '칠판 숙제를 한 글자도 빠짐없이 적어요.',
        '제출 기한을 어기는 법이 없어요.',
        '조용하지만 반에서 제일 믿음직해요.'
      ],
      bg: '#F7F3EA', body: '#D9A074', cheek: '#FF9EBB',
      shape: 'squirrel', eyes: 'sparkle', mouth: 'tiny', prop: 'memo'
    }
  }
};
