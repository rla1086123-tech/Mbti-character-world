/* =========================================================
   테마 4 · 대학원생활 (랩실 버전) 🔬
   - 교수님 미팅, 논문 읽기, 실험/코딩, 세미나, 커피 수혈, 졸업 등 12문항
   - 랩실 테마 꼬마 캐릭터 16종
   ========================================================= */
window.MBTI_THEMES = window.MBTI_THEMES || {};

window.MBTI_THEMES.lab = {
  id: 'lab',
  icon: '🔬',
  name: '대학원생활',
  sub: '랩실',
  tagline: '랩미팅부터 졸업까지, 랩실 속 내 모습은?',
  kicker: '대학원생 12문항 · 1분 심리테스트',
  introTitle: '랩실에 숨어 있는<br>내 꼬마 캐릭터는 누구?',
  introSub: '교수님 미팅, 논문, 실험, 세미나, 커피 수혈까지<br>12가지 선택으로 찾는 랩실 MBTI 16종',
  heroCodes: ['INTP', 'INTJ', 'ENFP', 'ISTJ', 'ESFJ', 'INFJ'],
  axes: { E: '함께', I: '혼자', S: '데이터', N: '가설', T: '논리', F: '공감', J: '계획', P: '유연' },
  palette: {
    light: {
      bg: '#EFFAF7', bgDot: '#CDEDE6', surface: '#FFFFFF', surfaceSoft: '#E6F7F3',
      border: '#C3E8E0', text: '#2C423F', textSub: '#6F8C88', accent: '#2FA98C',
      accentDark: '#1F8A70', accentSoft: '#DCF3EE', butter: '#FFE382',
      mint: '#7CE0C3', lavender: '#C7B2FF', shadow: 'rgba(47, 169, 140, 0.16)'
    },
    dark: {
      bg: '#101F1D', bgDot: '#1E3330', surface: '#162824', surfaceSoft: '#1F3631',
      border: '#2E4E47', text: '#ECFBF7', textSub: '#9FC2BA', accent: '#5FD9BC',
      accentDark: '#3FB89A', accentSoft: '#1B3A34', butter: '#FFE382',
      mint: '#7CE0C3', lavender: '#C7B2FF', shadow: 'rgba(0, 0, 0, 0.42)'
    }
  },
  questions: [
    {
      axis: 'EI',
      q: '랩미팅 전날 밤, 내 모습은?',
      a: { text: '랩실 단톡방에서 자료 공유하며 의견을 나눈다', val: 'E' },
      b: { text: '혼자 조용히 발표 자료를 정리한다', val: 'I' }
    },
    {
      axis: 'EI',
      q: '세미나가 끝나고 다 같이 커피 마시자고 한다.',
      a: { text: '남아서 질문하고 발표자와도 이야기 나눈다', val: 'E' },
      b: { text: '조용히 인사하고 랩실로 돌아간다', val: 'I' }
    },
    {
      axis: 'EI',
      q: '학회 포스터 세션에서 내 모습은?',
      a: { text: '모르는 사람에게도 먼저 말을 걸고 연락처를 교환한다', val: 'E' },
      b: { text: '관심 있는 포스터만 조용히 읽고 돌아온다', val: 'I' }
    },
    {
      axis: 'SN',
      q: '새 논문을 받았을 때 나는?',
      a: { text: '초록, 방법, 결과 순서로 데이터를 꼼꼼히 확인한다', val: 'S' },
      b: { text: '이 연구가 어디까지 확장될지 상상하며 읽는다', val: 'N' }
    },
    {
      axis: 'SN',
      q: '실험이 계속 안 될 때 나는?',
      a: { text: '프로토콜과 변수를 하나씩 다시 확인한다', val: 'S' },
      b: { text: '완전히 다른 접근법을 떠올려 시도해 본다', val: 'N' }
    },
    {
      axis: 'SN',
      q: '교수님이 "새 아이디어 있어?"라고 물으셨다.',
      a: { text: '지금 데이터에서 확인된 사실부터 말씀드린다', val: 'S' },
      b: { text: '아직 검증은 안 됐지만 흥미로운 가설을 꺼낸다', val: 'N' }
    },
    {
      axis: 'TF',
      q: '랩원이 실수를 해서 내 샘플까지 버려졌다.',
      a: { text: '원인과 재발 방지 절차부터 정리한다', val: 'T' },
      b: { text: '"힘들었겠다, 다음엔 같이 하자" 먼저 위로한다', val: 'F' }
    },
    {
      axis: 'TF',
      q: '교수님 피드백이 날카로울 때 나는?',
      a: { text: '팩트만 골라 받아 적고 바로 고친다', val: 'T' },
      b: { text: '마음이 조금 상하지만 괜찮은 척한다', val: 'F' }
    },
    {
      axis: 'TF',
      q: '내가 더 듣고 싶은 말은?',
      a: { text: '"이번 실험 설계 아주 탄탄했어"', val: 'T' },
      b: { text: '"요즘 고생 많은데 잘 버티고 있어"', val: 'F' }
    },
    {
      axis: 'JP',
      q: '실험 계획을 세우는 스타일은?',
      a: { text: '주 단위 계획을 세워 노트에 적어 둔다', val: 'J' },
      b: { text: '그날 컨디션과 결과에 따라 유동적으로 움직인다', val: 'P' }
    },
    {
      axis: 'JP',
      q: '졸업 요건이 하나 부족한 걸 이제 알았다.',
      a: { text: '남은 학기에 맞춰 수강 계획을 바로 짠다', val: 'J' },
      b: { text: '일단 교수님께 여쭤보고 그때그때 맞춘다', val: 'P' }
    },
    {
      axis: 'JP',
      q: '갑자기 장비가 고장 났다.',
      a: { text: '수리 일정을 잡고 그동안 할 일을 다시 짠다', val: 'J' },
      b: { text: '일단 되는 것부터 하고 나중에 생각한다', val: 'P' }
    }
  ],
  types: {
    ENFP: {
      name: '아이디어 샘솟는 강아지',
      quote: '"이거 완전 새로운 방향 아닐까? 한번 실험해 보자!"',
      tags: ['#아이디어공장', '#연구텐션', '#실험러버'],
      traits: [
        '실험 중 갑자기 새로운 가설이 떠올라요.',
        '랩 분위기를 밝게 만드는 에너지 담당이에요.',
        '흥미가 식으면 다른 주제로 마음이 가기도 해요.'
      ],
      bg: '#EAF8F2', body: '#FFD0B5', cheek: '#FF8FAB',
      shape: 'puppy', eyes: 'sparkle', mouth: 'happy', prop: 'flask'
    },
    ENFJ: {
      name: '랩실 엄마 골든베어',
      quote: '"다들 밥 먹었어요? 제가 커피 가져올게요."',
      tags: ['#랩실살림', '#챙김왕', '#분위기메이커'],
      traits: [
        '랩원들의 컨디션을 먼저 살펴요.',
        '새로 온 학생에게 실험실 생활을 잘 알려줘요.',
        '내 스트레스는 웃으면서 넘겨요.'
      ],
      bg: '#FFF6DE', body: '#FFE08A', cheek: '#FF8FA3',
      shape: 'bear', eyes: 'sparkle', mouth: 'smile', prop: 'coffee'
    },
    ENTP: {
      name: '가설 파괴자 여우',
      quote: '"근데 기존 논문들이 이걸 다 놓친 게 이상하지 않아요?"',
      tags: ['#비판적사고', '#토론러브', '#반례찾기'],
      traits: [
        '논문을 읽다가 허점을 발견하면 신이 나요.',
        '"왜 이렇게 했을까"를 끝까지 파고들어요.',
        '토론이 길어져도 즐거워요.'
      ],
      bg: '#E6F7F4', body: '#FFB085', cheek: '#FF7B9C',
      shape: 'fox', eyes: 'wink', mouth: 'cat', prop: 'testtube'
    },
    ENTJ: {
      name: '프로젝트 사자',
      quote: '"이번 학회 마감은 3주 남았습니다. 일정 정리해 드릴게요."',
      tags: ['#목표달성', '#추진력', '#마감사령관'],
      traits: [
        '학회와 과제 일정을 먼저 정리해 공유해요.',
        '논문 진도가 안 나가면 방향을 과감히 바꿔요.',
        '랩의 목표를 향해 모두를 끌고 가요.'
      ],
      bg: '#E9F6EE', body: '#FFC46B', cheek: '#FF85A1',
      shape: 'lion', eyes: 'sparkle', mouth: 'happy', prop: 'laptop'
    },
    INFP: {
      name: '밤샘 감성 토끼',
      quote: '"실험은 실패했지만 오늘 밤하늘은 예쁘네요…"',
      tags: ['#연구감성', '#몽상가', '#조용한회복'],
      traits: [
        '실패한 날엔 혼자 산책하며 마음을 정리해요.',
        '연구의 의미와 가치를 깊이 생각해요.',
        '마음이 상해도 티를 잘 안 내요.'
      ],
      bg: '#F2F0FF', body: '#FFFFFF', cheek: '#FFA8C5',
      shape: 'bunny', eyes: 'dreamy', mouth: 'cat', prop: 'coffee'
    },
    INFJ: {
      name: '랩 분위기 부엉이',
      quote: '"교수님 오늘 기분 좋아 보이세요. 지금 말하면 좋을 것 같아요."',
      tags: ['#눈치백단', '#조용한조언', '#공감력'],
      traits: [
        '교수님과 랩원의 기분을 먼저 알아차려요.',
        '갈등이 생기면 조용히 중재해요.',
        '랩의 분위기를 부드럽게 만드는 사람이에요.'
      ],
      bg: '#E9F1F8', body: '#B8C4FF', cheek: '#FFADCC',
      shape: 'owl', eyes: 'sparkle', mouth: 'smile', prop: 'goggles'
    },
    INTP: {
      name: '새벽 코딩 고양이',
      quote: '"아 이거 왜 안 되는 거지… 아 알겠다."',
      tags: ['#코딩탐구', '#밤샘러', '#원리집착'],
      traits: [
        '밤새 코드를 고치다가 원리를 이해하면 성취감이 커요.',
        '관심 주제엔 끝없이 파고들어요.',
        '발표보다 혼자 하는 연구가 편해요.'
      ],
      bg: '#E6F7F3', body: '#D9E2EC', cheek: '#FFA6B8',
      shape: 'cat', eyes: 'sleepy', mouth: 'cat', prop: 'laptop'
    },
    INTJ: {
      name: '논문 설계 펭귄',
      quote: '"이 실험은 3단계로 나눠야 해요. 순서가 중요합니다."',
      tags: ['#논리설계', '#장기계획', '#효율실험'],
      traits: [
        '실험을 단계별로 설계해 효율을 높여요.',
        '논문의 전체 구조를 먼저 그리고 시작해요.',
        '계획이 흔들리면 예민해져요.'
      ],
      bg: '#E9EFF5', body: '#8D99AE', cheek: '#FFA8B8',
      shape: 'penguin', eyes: 'sparkle', mouth: 'tiny', prop: 'memo'
    },
    ESFP: {
      name: '세미나 리액션 햄스터',
      quote: '"발표 진짜 잘하셨어요! 사진 찍어도 돼요?"',
      tags: ['#리액션부자', '#세미나분위기', '#친화력'],
      traits: [
        '세미나 분위기를 밝게 만들어요.',
        '힘든 실험도 웃으면서 넘겨요.',
        '맛있는 간식으로 랩 회식을 즐겨요.'
      ],
      bg: '#FFF1F3', body: '#FFE0CC', cheek: '#FF6B9D',
      shape: 'hamster', eyes: 'happy', mouth: 'happy', prop: 'testtube'
    },
    ESFJ: {
      name: '간식 요정 다람쥐',
      quote: '"랩실 간식 다 떨어졌길래 채워 놨어요!"',
      tags: ['#간식수혈', '#챙김', '#랩살림'],
      traits: [
        '랩실 간식과 커피를 챙겨요.',
        '랩원들의 생일을 기억해요.',
        '모두가 편안한 분위기를 만들어요.'
      ],
      bg: '#FFF5E4', body: '#F7B787', cheek: '#FF85A1',
      shape: 'squirrel', eyes: 'sparkle', mouth: 'smile', prop: 'coffee'
    },
    ESTP: {
      name: '실험실 해결사 냥이',
      quote: '"장비 안 돼요? 제가 봐볼게요, 금방이에요."',
      tags: ['#장비해결', '#손빠름', '#행동파'],
      traits: [
        '장비가 고장 나면 바로 뜯어 봐요.',
        '실패해도 금방 다시 시도해요.',
        '오래 앉아 있는 것보다 움직이는 게 좋아요.'
      ],
      bg: '#FFF3E3', body: '#FFBE76', cheek: '#FF7979',
      shape: 'cat', eyes: 'wink', mouth: 'happy', prop: 'wrench'
    },
    ESTJ: {
      name: '출석·일정관리 비버',
      quote: '"랩미팅 자료 오늘까지 공유 부탁드려요."',
      tags: ['#일정철저', '#규칙', '#믿고맡김'],
      traits: [
        '랩 일정과 마감을 철저히 챙겨요.',
        '실험 노트 규칙을 잘 지켜요.',
        '맡은 역할은 조용히 끝까지 해요.'
      ],
      bg: '#EDF3F0', body: '#D4A373', cheek: '#FF8FAB',
      shape: 'bear', eyes: 'sparkle', mouth: 'tiny', prop: 'memo'
    },
    ISFP: {
      name: '창가 자리 개구리',
      quote: '"오늘은 조용히 데이터 정리만 하고 싶어요."',
      tags: ['#조용한집중', '#자기페이스', '#감성연구'],
      traits: [
        '조용한 자기 자리에서 집중할 때 능률이 올라요.',
        '데이터 시각화 감각이 좋아요.',
        '무리한 요구엔 속으로 힘들어해요.'
      ],
      bg: '#EDFBEF', body: '#9BF6B0', cheek: '#FF9EBB',
      shape: 'frog', eyes: 'sleepy', mouth: 'cat', prop: 'flask'
    },
    ISFJ: {
      name: '랩실 뒤치다꺼리 유령',
      quote: '"시약 정리해 뒀고, 배송 온 거 확인해 뒀어요."',
      tags: ['#숨은도움', '#세심함', '#안정지향'],
      traits: [
        '뒤에서 묵묵히 실험실을 정리해요.',
        '작은 실수가 생기지 않게 미리 확인해요.',
        '익숙한 사람들과의 루틴에서 편안함을 느껴요.'
      ],
      bg: '#EDF8F4', body: '#FFFFFF', cheek: '#FFA8C5',
      shape: 'ghost', eyes: 'dreamy', mouth: 'smile', prop: 'goggles'
    },
    ISTP: {
      name: '장비 수리 너구리',
      quote: '"그 측정기 다시 연결하면 될 거예요."',
      tags: ['#장비박사', '#최소말', '#실무강자'],
      traits: [
        '고장 난 장비를 말없이 고쳐요.',
        '실험이 안 되면 원인을 하나씩 찾아내요.',
        '필요 없는 형식과 회의를 싫어해요.'
      ],
      bg: '#EAF1EF', body: '#B0BEC5', cheek: '#FFA6B8',
      shape: 'fox', eyes: 'sleepy', mouth: 'tiny', prop: 'wrench'
    },
    ISTJ: {
      name: '실험노트 다람쥐',
      quote: '"실험 노트 날짜순으로 다 정리해 뒀어요."',
      tags: ['#기록왕', '#성실', '#재현성장인'],
      traits: [
        '실험 노트를 날짜순으로 꼼꼼히 정리해요.',
        '같은 결과가 재현되도록 조건을 지켜요.',
        '갑작스러운 계획 변경을 불편해해요.'
      ],
      bg: '#F3F2EC', body: '#D9A074', cheek: '#FF9EBB',
      shape: 'squirrel', eyes: 'sparkle', mouth: 'tiny', prop: 'book'
    }
  }
};
