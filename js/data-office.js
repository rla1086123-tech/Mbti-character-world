/* =========================================================
   테마 1 · 회사생활 (직장인 버전) 💼
   - 출근, 점심, 회의, 메신저, 야근, 회식 등 직장인 12문항
   - 직장인 테마 꼬마 캐릭터 16종
   ========================================================= */
window.MBTI_THEMES = window.MBTI_THEMES || {};

window.MBTI_THEMES.office = {
  id: 'office',
  icon: '💼',
  name: '회사생활',
  sub: '직장인',
  tagline: '출근부터 회식까지, 내 안의 직장인 꼬마는?',
  kicker: '직장인 12문항 · 1분 심리테스트',
  introTitle: '내 안의 직장인<br>꼬마 캐릭터는?',
  introSub: '출근, 회의, 점심, 야근까지<br>12가지 선택으로 찾는 직장인 MBTI 16종',
  heroCodes: ['ENFP', 'ENFJ', 'INFP', 'ISTP', 'ESFJ', 'INTJ'],
  axes: { E: '사교', I: '혼자충전', S: '현실', N: '아이디어', T: '논리', F: '공감', J: '계획', P: '유연' },
  palette: {
    light: {
      bg: '#F1F6FD', bgDot: '#D7E6F7', surface: '#FFFFFF', surfaceSoft: '#EEF4FC',
      border: '#CFE1F4', text: '#2F3E52', textSub: '#7C8FA6', accent: '#4F7FD0',
      accentDark: '#3961AC', accentSoft: '#E1EDFC', butter: '#FFE382',
      mint: '#7CE0C3', lavender: '#C7B2FF', shadow: 'rgba(79, 127, 208, 0.16)'
    },
    dark: {
      bg: '#131A24', bgDot: '#25313F', surface: '#1C2530', surfaceSoft: '#26313D',
      border: '#384757', text: '#EEF4FB', textSub: '#A8B8C8', accent: '#7FA8E8',
      accentDark: '#5C85C7', accentSoft: '#24344A', butter: '#FFE382',
      mint: '#7CE0C3', lavender: '#C7B2FF', shadow: 'rgba(0, 0, 0, 0.42)'
    }
  },
  questions: [
    {
      axis: 'EI',
      q: '월요일 아침, 엘리베이터에서 마주친 팀원을 봤을 때 나는?',
      a: { text: '"어? 주말 잘 보냈어요?" 먼저 반갑게 인사하며 대화를 건다', val: 'E' },
      b: { text: '눈인사만 살짝 하고 조용히 내 자리로 향한다', val: 'I' }
    },
    {
      axis: 'EI',
      q: '점심시간, 팀 점심 모임이 잡혔을 때 내 모습은?',
      a: { text: '메뉴 추천도 하고 대화도 이끄는 쪽, 분위기를 띄운다', val: 'E' },
      b: { text: '적당히 맞장구치며 듣는 편, 빨리 돌아가 쉬고 싶다', val: 'I' }
    },
    {
      axis: 'EI',
      q: '퇴근 후 단톡방에 "2차 갈 사람?"이라는 메시지가 올라왔다.',
      a: { text: '오늘 분위기 좋았으니까 한 번 더! 바로 참석한다', val: 'E' },
      b: { text: '오늘은 여기까지, 내일을 위해 조용히 집으로 간다', val: 'I' }
    },
    {
      axis: 'SN',
      q: '새로운 업무를 배정받았을 때 제일 먼저 하는 일은?',
      a: { text: '기존 자료와 매뉴얼, 담당자 이력부터 꼼꼼히 확인한다', val: 'S' },
      b: { text: '이 일을 더 잘할 방법을 상상하며 아이디어를 펼친다', val: 'N' }
    },
    {
      axis: 'SN',
      q: '회의 자료를 훑어볼 때 눈에 먼저 들어오는 것은?',
      a: { text: '숫자, 일정, 실제 데이터와 구체적인 사례', val: 'S' },
      b: { text: '이 흐름이면 앞으로 어떻게 될까 하는 전체 그림', val: 'N' }
    },
    {
      axis: 'SN',
      q: '사수가 "이번 프로젝트 방향을 새로 잡아보자"고 했다.',
      a: { text: '지금까지 잘된 사례와 리스크부터 정리해 본다', val: 'S' },
      b: { text: '완전히 새로운 컨셉을 상상하며 벌써 신이 난다', val: 'N' }
    },
    {
      axis: 'TF',
      q: '동료의 실수 때문에 같이 야근하게 됐다. 내 첫 반응은?',
      a: { text: '원인과 재발 방지책부터 차분하게 정리한다', val: 'T' },
      b: { text: '"괜찮아요, 같이 하면 돼요" 먼저 마음을 달랜다', val: 'F' }
    },
    {
      axis: 'TF',
      q: '회의에서 내 의견이 반대에 부딪혔을 때 나는?',
      a: { text: '근거와 데이터로 논리적으로 설득한다', val: 'T' },
      b: { text: '상대가 왜 그렇게 생각하는지 마음부터 헤아린다', val: 'F' }
    },
    {
      axis: 'TF',
      q: '상사에게 듣고 싶은 피드백은 어느 쪽?',
      a: { text: '"이 부분은 이렇게 고치면 더 정확해요"', val: 'T' },
      b: { text: '"요즘 고생 많아요, 잘하고 있어요"', val: 'F' }
    },
    {
      axis: 'JP',
      q: '이번 주 업무가 산더미다. 내 책상 위 메모는?',
      a: { text: '우선순위대로 정리된 투두리스트가 가지런히 놓여 있다', val: 'J' },
      b: { text: '급한 것부터 손대는 편, 메모는 책상 여기저기 흩어져 있다', val: 'P' }
    },
    {
      axis: 'JP',
      q: '상사가 갑자기 "이거 오늘까지 가능해?"라고 물었다.',
      a: { text: '일정을 조정하고 순서를 다시 짜서 어떻게든 맞춘다', val: 'J' },
      b: { text: '일단 잡고 보면서 그때그때 유연하게 처리한다', val: 'P' }
    },
    {
      axis: 'JP',
      q: '연차를 쓰는 나만의 스타일은?',
      a: { text: '미리 계획해서 업무 인수인계까지 정리해 두고 쓴다', val: 'J' },
      b: { text: '쉬고 싶은 날 바로 쓰는 편, 계획은 그때그때', val: 'P' }
    }
  ],
  types: {
    ENFP: {
      name: '회의실 아이디어 강아지',
      quote: '"이번 프로젝트, 이렇게 하면 완전 재밌지 않아요?"',
      tags: ['#브레인스토밍요정', '#회의실햇살', '#텐션담당'],
      traits: [
        '회의만 들어가면 아이디어가 열 개씩 튀어나와요.',
        '슬랙 이모지와 리액션으로 팀 분위기를 살려요.',
        '시작은 누구보다 빠르지만 마감은 조금 아슬아슬할 때가 있어요.'
      ],
      bg: '#EAF2FF', body: '#FFD0B5', cheek: '#FF8FAB',
      shape: 'puppy', eyes: 'sparkle', mouth: 'happy', prop: 'memo'
    },
    ENFJ: {
      name: '점심 챙기는 골든베어',
      quote: '"밥은 먹었어요? 오늘 점심 제가 쏠게요!"',
      tags: ['#팀의엄마', '#칭찬봇', '#분위기리더'],
      traits: [
        '새로 온 동료에게 먼저 말을 걸고 회사 생활을 알려줘요.',
        '팀원 표정만 봐도 오늘 컨디션을 대충 알아차려요.',
        '정작 내 스트레스는 웃으면서 혼자 삭혀요.'
      ],
      bg: '#FFF6DF', body: '#FFE08A', cheek: '#FF8FA3',
      shape: 'bear', eyes: 'sparkle', mouth: 'smile', prop: 'coffee'
    },
    ENTP: {
      name: '회의실 브레이커 여우',
      quote: '"잠깐, 그 방식 말고 반대로 하면 어때요?"',
      tags: ['#토론환영', '#뻔한안건싫어', '#말발서기'],
      traits: [
        '"원래 이렇게 해왔어요"라는 말을 제일 못 견뎌요.',
        '회의에서 새로운 관점을 던져 판을 흔들 때 짜릿함을 느껴요.',
        '장난처럼 던진 의견이 의외로 좋은 성과를 내기도 해요.'
      ],
      bg: '#E7F3FF', body: '#FFB085', cheek: '#FF7B9C',
      shape: 'fox', eyes: 'wink', mouth: 'cat', prop: 'laptop'
    },
    ENTJ: {
      name: '분기 목표 사자 팀장',
      quote: '"목표는 정했고, 오늘 안에 역할 정리해서 공유할게요."',
      tags: ['#추진력', '#KPI러버', '#회의끝판왕'],
      traits: [
        '목표가 정해지면 할 일과 담당자를 바로 나눠요.',
        '비효율적인 회의는 과감하게 줄이고 결론부터 말해요.',
        '겉은 강해 보여도 팀원 성장은 누구보다 진심으로 챙겨요.'
      ],
      bg: '#E9F0FF', body: '#FFC46B', cheek: '#FF85A1',
      shape: 'lion', eyes: 'sparkle', mouth: 'happy', prop: 'tie'
    },
    INFP: {
      name: '창가 자리 몽상가 토끼',
      quote: '"점심시간엔 잠깐 창밖 하늘 좀 봐도 되죠…?"',
      tags: ['#감성충전', '#점심산책', '#조용한기획자'],
      traits: [
        '점심시간에 혼자 산책하며 머리를 비우는 시간이 꼭 필요해요.',
        '화려한 성과보다 의미 있는 일인지가 더 중요해요.',
        '조용하지만 기획서에는 진심이 잔뜩 담겨 있어요.'
      ],
      bg: '#F1EEFF', body: '#FFFFFF', cheek: '#FFA8C5',
      shape: 'bunny', eyes: 'dreamy', mouth: 'cat', prop: 'coffee'
    },
    INFJ: {
      name: '팀 마음 읽는 부엉이',
      quote: '"그분 오늘 기분이 안 좋아 보여서, 메일을 조금 부드럽게 썼어요."',
      tags: ['#눈치빠름', '#배려메일', '#조용한조언자'],
      traits: [
        '상사와 동료의 기분 변화를 누구보다 먼저 알아차려요.',
        '갈등이 생기면 양쪽 이야기를 다 듣고 조용히 중재해요.',
        '퇴근 후 혼자 생각을 정리하는 시간이 있어야 회복돼요.'
      ],
      bg: '#E8F0FF', body: '#B8C4FF', cheek: '#FFADCC',
      shape: 'owl', eyes: 'sparkle', mouth: 'smile', prop: 'glasses'
    },
    INTP: {
      name: '엑셀 원리 아기고양이',
      quote: '"이 수식 왜 이렇게 되는지 아시는 분…?"',
      tags: ['#원리탐구', '#정시퇴근은진리', '#혼자일잘함'],
      traits: [
        '시키는 일보다 왜 이렇게 하는지가 더 궁금해요.',
        '업무 자동화나 꿀팁을 찾아내 혼자 조용히 개선해요.',
        '불필요한 회식과 형식적인 보고가 제일 피곤해요.'
      ],
      bg: '#E6F7F3', body: '#D9E2EC', cheek: '#FFA6B8',
      shape: 'cat', eyes: 'sleepy', mouth: 'cat', prop: 'laptop'
    },
    INTJ: {
      name: '연간 계획 펭귄',
      quote: '"이번 주에 초안만 끝내면 다음 달이 편해요."',
      tags: ['#장기설계', '#회의준비만렙', '#효율주의'],
      traits: [
        '일 년 치 일정을 머릿속에 그리고 역산해서 움직여요.',
        '회의 전에 자료를 미리 다 읽고 결론까지 준비해요.',
        '감정적인 위로보다 실질적인 해결책을 먼저 꺼내요.'
      ],
      bg: '#ECEFFF', body: '#8D99AE', cheek: '#FFA8B8',
      shape: 'penguin', eyes: 'sparkle', mouth: 'tiny', prop: 'memo'
    },
    ESFP: {
      name: '탕비실 인기 햄스터',
      quote: '"오늘 회식 가는 거죠?! 사진 제가 다 찍을게요!"',
      tags: ['#분위기메이커', '#점심메뉴추천', '#리액션부자'],
      traits: [
        '사무실에 들어서는 순간 텐션이 확 올라가요.',
        '맛집 정보와 점심 메뉴 추천은 항상 최신이에요.',
        '힘든 일도 맛있는 걸 먹고 나면 금방 털어내요.'
      ],
      bg: '#FFF0F3', body: '#FFE0CC', cheek: '#FF6B9D',
      shape: 'hamster', eyes: 'happy', mouth: 'happy', prop: 'coffee'
    },
    ESFJ: {
      name: '탕비실 요정 다람쥐',
      quote: '"커피 다 떨어졌길래 제가 사 왔어요~"',
      tags: ['#탕비실지킴이', '#생일챙김', '#인간알림장'],
      traits: [
        '팀원 생일과 기념일을 혼자 다 기억해요.',
        '누가 뭘 좋아하는지 알아서 슬쩍 챙겨 줘요.',
        '고맙다는 말 한마디에 하루 종일 힘이 나요.'
      ],
      bg: '#FFF7E8', body: '#F7B787', cheek: '#FF85A1',
      shape: 'squirrel', eyes: 'sparkle', mouth: 'smile', prop: 'heart'
    },
    ESTP: {
      name: '위기 해결 냥이',
      quote: '"그거 제가 처리해 볼게요. 30분만 주세요."',
      tags: ['#돌발상황대응', '#행동파', '#손빠름'],
      traits: [
        '갑작스러운 이슈가 생기면 몸이 먼저 움직여요.',
        '위기 상황에서 오히려 침착하고 빠르게 판단해요.',
        '보고서보다 직접 부딪혀 해결하는 걸 좋아해요.'
      ],
      bg: '#FFF3E2', body: '#FFBE76', cheek: '#FF7979',
      shape: 'cat', eyes: 'wink', mouth: 'happy', prop: 'bolt'
    },
    ESTJ: {
      name: '출근 시간 수호 비버',
      quote: '"9시 5분 전엔 다들 자리에 계시죠? 좋아요."',
      tags: ['#시간엄수', '#규정준수', '#체크리스트'],
      traits: [
        '지각과 마감 지연을 정말 싫어해요.',
        '업무 매뉴얼과 규칙을 정리해 팀의 기준을 세워요.',
        '말보다 결과로 신뢰를 쌓는 타입이에요.'
      ],
      bg: '#EDF3FB', body: '#D4A373', cheek: '#FF8FAB',
      shape: 'bear', eyes: 'sparkle', mouth: 'tiny', prop: 'tie'
    },
    ISFP: {
      name: '무드등 개구리',
      quote: '"제 자리 조명만 바꿔도 기분이 좋아지더라고요."',
      tags: ['#조용한감성', '#마이페이스', '#휴게실애호가'],
      traits: [
        '내 책상 소품과 조명에 조용히 취향을 담아요.',
        '경쟁보다 평화로운 분위기에서 일할 때 능률이 올라요.',
        '부탁을 잘 거절하지 못해 혼자 끙끙 앓을 때가 있어요.'
      ],
      bg: '#E9FAF0', body: '#9BF6B0', cheek: '#FF9EBB',
      shape: 'frog', eyes: 'sleepy', mouth: 'cat', prop: 'sprout'
    },
    ISFJ: {
      name: '챙김 요정 유령',
      quote: '"회의실 예약해 뒀고, 우산도 하나 챙겨 왔어요."',
      tags: ['#숨은도우미', '#디테일챙김', '#안정지향'],
      traits: [
        '티 안 나게 뒤에서 필요한 걸 미리 준비해 둬요.',
        '익숙한 루틴과 편한 동료 사이에서 가장 안정돼요.',
        '한번 맡은 일은 조용히 끝까지 책임져요.'
      ],
      bg: '#FFF0F7', body: '#FFFFFF', cheek: '#FFA8C5',
      shape: 'ghost', eyes: 'dreamy', mouth: 'smile', prop: 'memo'
    },
    ISTP: {
      name: '장비 담당 너구리',
      quote: '"프린터요? 종이 걸린 거예요, 제가 뺄게요."',
      tags: ['#만능수리', '#말수적음', '#실무강자'],
      traits: [
        '고장 난 장비를 말없이 고쳐 놓는 해결사예요.',
        '회의보다 혼자 집중해서 일할 때 실력이 나와요.',
        '관심 없는 일엔 에너지를 아끼고, 꽂히면 장인이 돼요.'
      ],
      bg: '#EDF2F8', body: '#B0BEC5', cheek: '#FFA6B8',
      shape: 'fox', eyes: 'sleepy', mouth: 'tiny', prop: 'wrench'
    },
    ISTJ: {
      name: '문서 정리 다람쥐',
      quote: '"파일명 규칙대로 정리해 뒀어요, 찾기 쉬울 거예요."',
      tags: ['#문서정리왕', '#믿음직', '#원칙주의'],
      traits: [
        '폴더와 파일 이름을 규칙대로 정리해 둬요.',
        '맡은 일은 조용히, 정확하게, 끝까지 해내요.',
        '갑작스러운 변화보다 검증된 방법을 선호해요.'
      ],
      bg: '#F4F1EC', body: '#D9A074', cheek: '#FF9EBB',
      shape: 'squirrel', eyes: 'sparkle', mouth: 'tiny', prop: 'memo'
    }
  }
};
