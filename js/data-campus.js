/* =========================================================
   테마 3 · 대학생활 (캠퍼스 버전) 🎓
   - 수강신청, 공강, 팀플, 동아리, 축제, 시험기간 밤샘 등 12문항
   - 캠퍼스 테마 꼬마 캐릭터 16종
   ========================================================= */
window.MBTI_THEMES = window.MBTI_THEMES || {};

window.MBTI_THEMES.campus = {
  id: 'campus',
  icon: '🎓',
  name: '대학생활',
  sub: '캠퍼스',
  tagline: '수강신청부터 축제까지, 캠퍼스 속 내 모습은?',
  kicker: '캠퍼스 12문항 · 1분 심리테스트',
  introTitle: '캠퍼스에 숨은<br>내 꼬마 캐릭터는 누구?',
  introSub: '수강신청, 공강, 팀플, 축제, 밤샘까지<br>12가지 선택으로 찾는 캠퍼스 MBTI 16종',
  heroCodes: ['ENFP', 'INFP', 'ESFP', 'ENTJ', 'ISFJ', 'INTP'],
  axes: { E: '함께', I: '혼자', S: '현실', N: '상상', T: '논리', F: '공감', J: '계획', P: '즉흥' },
  palette: {
    light: {
      bg: '#F6F2FF', bgDot: '#E0D3FF', surface: '#FFFFFF', surfaceSoft: '#F1EAFF',
      border: '#DCCDFA', text: '#3B3150', textSub: '#8B7FA6', accent: '#8B6BE0',
      accentDark: '#7050C7', accentSoft: '#EDE4FF', butter: '#FFE382',
      mint: '#7CE0C3', lavender: '#C7B2FF', shadow: 'rgba(139, 107, 224, 0.16)'
    },
    dark: {
      bg: '#1B1626', bgDot: '#2E2540', surface: '#241C33', surfaceSoft: '#2F2541',
      border: '#45375C', text: '#F7F2FF', textSub: '#B6A6CE', accent: '#B09BFF',
      accentDark: '#8D74E6', accentSoft: '#332845', butter: '#FFE382',
      mint: '#7CE0C3', lavender: '#C7B2FF', shadow: 'rgba(0, 0, 0, 0.42)'
    }
  },
  questions: [
    {
      axis: 'EI',
      q: '수강신청 전날 밤, 나는?',
      a: { text: '단톡방에서 시간 맞춰 같이 하자고 약속을 잡는다', val: 'E' },
      b: { text: '혼자 조용히 로그인 준비하고 시간만 기다린다', val: 'I' }
    },
    {
      axis: 'EI',
      q: '3교시 공강 2시간이 생겼다. 나는?',
      a: { text: '친구들을 만나 카페 가서 수다 떤다', val: 'E' },
      b: { text: '도서관이나 빈 강의실에서 혼자 쉰다', val: 'I' }
    },
    {
      axis: 'EI',
      q: '축제 첫날 밤, 내 모습은?',
      a: { text: '사람 많은 무대 앞에서 다 같이 떠든다', val: 'E' },
      b: { text: '조용한 구석에서 구경하고 일찍 들어간다', val: 'I' }
    },
    {
      axis: 'SN',
      q: '수강신청을 할 때 가장 중요한 기준은?',
      a: { text: '졸업 요건, 시간표, 교수 평가를 꼼꼼히 확인한다', val: 'S' },
      b: { text: '재밌어 보이는 강의, 끌리는 주제부터 고른다', val: 'N' }
    },
    {
      axis: 'SN',
      q: '팀플 주제 회의에서 내가 먼저 꺼내는 이야기는?',
      a: { text: '현실적으로 가능한 범위와 쓸 수 있는 자료', val: 'S' },
      b: { text: '아무도 생각 못 한 새로운 컨셉과 아이디어', val: 'N' }
    },
    {
      axis: 'SN',
      q: '축제 부스를 둘러볼 때 나는?',
      a: { text: '실제로 뭘 하는 곳인지 하나하나 확인한다', val: 'S' },
      b: { text: '이 부스의 컨셉이 뭘까 상상하며 즐긴다', val: 'N' }
    },
    {
      axis: 'TF',
      q: '팀플에서 한 명이 계속 참여하지 않는다. 내 대응은?',
      a: { text: '역할과 마감을 문자로 명확히 정리해 공유한다', val: 'T' },
      b: { text: '먼저 사정이 있는지 물어보고 마음을 헤아린다', val: 'F' }
    },
    {
      axis: 'TF',
      q: '친구가 "나 이번 학기 학점 망한 것 같아"라고 한다.',
      a: { text: '"성적 계산해 보자, 아직 기말 남았어"', val: 'T' },
      b: { text: '"많이 힘들었겠다…" 하고 먼저 토닥인다', val: 'F' }
    },
    {
      axis: 'TF',
      q: '교수님께 듣고 싶은 피드백은?',
      a: { text: '"분석이 아주 논리적이었어요"', val: 'T' },
      b: { text: '"발표에서 배려가 느껴졌어요"', val: 'F' }
    },
    {
      axis: 'JP',
      q: '개강 첫 주, 내 시간표는?',
      a: { text: '색깔별로 정리된 캘린더에 다 입력해 둔다', val: 'J' },
      b: { text: '대충 머릿속으로 기억하고 다닌다', val: 'P' }
    },
    {
      axis: 'JP',
      q: '시험기간 밤샘 스타일은?',
      a: { text: '3일 전부터 계획표대로 나눠서 조금씩 한다', val: 'J' },
      b: { text: '전날 밤에 몰아서 집중한다', val: 'P' }
    },
    {
      axis: 'JP',
      q: '친구가 "오늘 1교시 안 갈래?"라고 한다.',
      a: { text: '"안 돼, 출석 체크 있어" 하고 챙긴다', val: 'J' },
      b: { text: '"음… 그럴까?" 하다가 같이 빠진다', val: 'P' }
    }
  ],
  types: {
    ENFP: {
      name: '동아리 홍보 강아지',
      quote: '"이번 축제 우리 동아리 부스 같이 하자! 진짜 재밌어!"',
      tags: ['#동아리인싸', '#축제요정', '#아이디어뱅크'],
      traits: [
        '새 동아리, 새 모임을 발견하면 일단 가입해 봐요.',
        '축제 준비만 시작하면 텐션이 두 배가 돼요.',
        '벌인 일이 많아서 마감이 겹치면 조금 힘들어해요.'
      ],
      bg: '#F3EEFF', body: '#FFD0B5', cheek: '#FF8FAB',
      shape: 'puppy', eyes: 'sparkle', mouth: 'happy', prop: 'headphones'
    },
    ENFJ: {
      name: '오티 조장 골든베어',
      quote: '"모르는 거 있으면 언제든 물어봐, 내가 알려줄게!"',
      tags: ['#캠퍼스엄마', '#친절한선배', '#네트워킹왕'],
      traits: [
        '새내기에게 먼저 다가가 학교 생활을 알려줘요.',
        '과 단톡방의 분위기를 늘 따뜻하게 만들어요.',
        '내 고민은 뒤로 미루고 사람들부터 챙겨요.'
      ],
      bg: '#FFF6DF', body: '#FFE08A', cheek: '#FF8FA3',
      shape: 'bear', eyes: 'sparkle', mouth: 'smile', prop: 'heart'
    },
    ENTP: {
      name: '토론수업 여우',
      quote: '"교수님, 그 주장 반대 입장에서 말해 봐도 될까요?"',
      tags: ['#토론가', '#뻔한답안싫어', '#말빨'],
      traits: [
        '강의실에서 질문이 떠오르면 참지 못해요.',
        '남들이 당연하게 여기는 것을 뒤집어 생각해 봐요.',
        '토론이 길어져도 신나서 계속 말해요.'
      ],
      bg: '#EFEAFF', body: '#FFB085', cheek: '#FF7B9C',
      shape: 'fox', eyes: 'wink', mouth: 'cat', prop: 'laptop'
    },
    ENTJ: {
      name: '공모전 사자',
      quote: '"이번 공모전 팀 내가 리드할게. 역할 분담부터 하자."',
      tags: ['#공모전러버', '#리더십', '#목표지향'],
      traits: [
        '공모전이나 대외활동 소식이 뜨면 바로 팀을 꾸려요.',
        '일정과 역할을 명확히 정리해 팀을 이끌어요.',
        '바쁜데도 성과를 내면 혼자 뿌듯해해요.'
      ],
      bg: '#F0E9FF', body: '#FFC46B', cheek: '#FF85A1',
      shape: 'lion', eyes: 'sparkle', mouth: 'happy', prop: 'laptop'
    },
    INFP: {
      name: '중앙도서관 낭만 토끼',
      quote: '"노을 질 때 도서관 창가 자리… 거기서 공부하면 집중돼."',
      tags: ['#캠퍼스감성', '#혼자산책', '#상상력'],
      traits: [
        '캠퍼스의 예쁜 장소를 혼자 찾아다녀요.',
        '전공보다 하고 싶은 것에 마음이 더 크게 움직여요.',
        '노트 가장자리에 몰래 시나 그림을 그려요.'
      ],
      bg: '#F7F1FF', body: '#FFFFFF', cheek: '#FFA8C5',
      shape: 'bunny', eyes: 'dreamy', mouth: 'cat', prop: 'book'
    },
    INFJ: {
      name: '학과 상담 부엉이',
      quote: '"너 요즘 힘들어 보여서… 밥은 먹었어?"',
      tags: ['#조용한선배', '#공감능력', '#진로고민상담'],
      traits: [
        '후배의 고민을 끝까지 들어줘요.',
        '사람 많은 자리보다 소수와 깊게 이야기하는 걸 좋아해요.',
        '진로 고민을 혼자 오래 생각하는 편이에요.'
      ],
      bg: '#EEF0FF', body: '#B8C4FF', cheek: '#FFADCC',
      shape: 'owl', eyes: 'sparkle', mouth: 'smile', prop: 'coffee'
    },
    INTP: {
      name: '연구동 아기고양이',
      quote: '"이 이론 진짜 신기하지 않아? 밤새 찾아봤어."',
      tags: ['#밤샘탐구', '#관심집중', '#게으른천재'],
      traits: [
        '관심 있는 주제는 새벽까지 파고들어요.',
        '강의는 조용히 듣지만 머릿속은 아주 바빠요.',
        '출석보다 이해가 중요하다고 생각해요.'
      ],
      bg: '#EAF7F3', body: '#D9E2EC', cheek: '#FFA6B8',
      shape: 'cat', eyes: 'sleepy', mouth: 'cat', prop: 'laptop'
    },
    INTJ: {
      name: '수강신청 펭귄',
      quote: '"수강신청 로그인 10분 전에 대기 타야 해."',
      tags: ['#수강신청장인', '#시간표설계', '#전략가'],
      traits: [
        '학기 시작 전에 졸업 요건까지 계산해 시간표를 짜요.',
        '수강신청 서버 시간에 맞춰 미리 준비해요.',
        '계획대로 흘러갈 때 가장 편안해요.'
      ],
      bg: '#EFEAFA', body: '#8D99AE', cheek: '#FFA8B8',
      shape: 'penguin', eyes: 'sparkle', mouth: 'tiny', prop: 'memo'
    },
    ESFP: {
      name: '축제 무대 햄스터',
      quote: '"이번 축제 무대 서는 거 봤어? 나야! 같이 가자!"',
      tags: ['#축제주인공', '#분위기메이커', '#사진부자'],
      traits: [
        '축제와 공연 소식을 제일 먼저 알아요.',
        '사진을 백 장씩 찍어도 하나도 안 아까워요.',
        '친구가 많아서 축제장에서 아는 사람을 계속 만나요.'
      ],
      bg: '#FFF0F5', body: '#FFE0CC', cheek: '#FF6B9D',
      shape: 'hamster', eyes: 'happy', mouth: 'happy', prop: 'headphones'
    },
    ESFJ: {
      name: '과대표 다람쥐',
      quote: '"단톡 공지 내가 정리해서 올려 줄게!"',
      tags: ['#과대표', '#공지정리', '#친화력'],
      traits: [
        '학과 공지와 일정을 정리해 단톡방에 올려 줘요.',
        '팀플에서 모두가 불편하지 않게 조율해요.',
        '고맙다는 말에 진심으로 힘을 얻어요.'
      ],
      bg: '#FFF7E8', body: '#F7B787', cheek: '#FF85A1',
      shape: 'squirrel', eyes: 'sparkle', mouth: 'smile', prop: 'memo'
    },
    ESTP: {
      name: '새벽 라멘 냥이',
      quote: '"2차 가자! 이 시간에 그 가게 열어."',
      tags: ['#캠퍼스액티브', '#발이먼저', '#순발력'],
      traits: [
        '시험 끝나면 제일 먼저 놀러 갈 곳을 찾아요.',
        '고민보다 일단 부딪혀 보는 편이에요.',
        '몸으로 하는 활동이 잘 맞아요.'
      ],
      bg: '#FFF2E2', body: '#FFBE76', cheek: '#FF7979',
      shape: 'cat', eyes: 'wink', mouth: 'happy', prop: 'bolt'
    },
    ESTJ: {
      name: '출석 체크 비버',
      quote: '"과제 마감 오늘 23:59야, 다들 제출 확인해."',
      tags: ['#마감철저', '#규칙생활', '#믿고맡김'],
      traits: [
        '제출 기한과 출석을 철저히 챙겨요.',
        '팀플에서 일정표를 만들어 공유해요.',
        '맡은 역할은 끝까지 책임져요.'
      ],
      bg: '#F0F2FA', body: '#D4A373', cheek: '#FF8FAB',
      shape: 'bear', eyes: 'sparkle', mouth: 'tiny', prop: 'cap'
    },
    ISFP: {
      name: '미대 앞 카페 개구리',
      quote: '"여기 라떼 맛있어… 과제하러 오면 여기 앉아."',
      tags: ['#감성카페', '#조용한작업', '#취향장인'],
      traits: [
        '나만 아는 예쁜 카페와 자리를 알고 있어요.',
        '과제도 음악 들으며 내 페이스로 해요.',
        '경쟁보다 편안함을 중요하게 여겨요.'
      ],
      bg: '#EDFBEE', body: '#9BF6B0', cheek: '#FF9EBB',
      shape: 'frog', eyes: 'sleepy', mouth: 'cat', prop: 'coffee'
    },
    ISFJ: {
      name: '학생식당 요정 유령',
      quote: '"이거 먹어? 내가 사 줄게, 아침 굶지 마."',
      tags: ['#밥챙김', '#숨은천사', '#세심함'],
      traits: [
        '친구가 아침을 굶었는지 먼저 물어봐요.',
        '조용히 준비물을 챙겨 주는 편이에요.',
        '한번 친해진 인연을 오래 소중히 여겨요.'
      ],
      bg: '#FFF0F7', body: '#FFFFFF', cheek: '#FFA8C5',
      shape: 'ghost', eyes: 'dreamy', mouth: 'smile', prop: 'heart'
    },
    ISTP: {
      name: '자취방 수리 너구리',
      quote: '"세탁기? 그거 호스만 바꾸면 돼, 내가 할게."',
      tags: ['#자취고수', '#손재주', '#쿨한해결'],
      traits: [
        '자취방 고장 난 물건을 스스로 고쳐요.',
        '말은 적지만 실력으로 보여줘요.',
        '관심 없는 일은 쿨하게 넘겨요.'
      ],
      bg: '#EDF1F7', body: '#B0BEC5', cheek: '#FFA6B8',
      shape: 'fox', eyes: 'sleepy', mouth: 'tiny', prop: 'wrench'
    },
    ISTJ: {
      name: '학점관리 다람쥐',
      quote: '"이번 학기 계획표 이미 짰다. 출석은 기본이야."',
      tags: ['#학점관리', '#플래너', '#성실의아이콘'],
      traits: [
        '학기 계획과 학점 계산을 미리 해 둬요.',
        '출석과 과제 제출을 한 번도 놓치지 않아요.',
        '묵묵히 쌓아 올린 결과로 신뢰를 얻어요.'
      ],
      bg: '#F6F2EC', body: '#D9A074', cheek: '#FF9EBB',
      shape: 'squirrel', eyes: 'sparkle', mouth: 'tiny', prop: 'book'
    }
  }
};
