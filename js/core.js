/* =========================================================
   MBTI 꼬마 월드 · 앱 로직
   ---------------------------------------------------------
   1) 사이트 설정 (AdSense ID는 여기 한 곳에서 바꾸면 됩니다)
   2) 꼬마 캐릭터 SVG 렌더러
   3) 테마 허브 / 인트로 / 퀴즈 / 결과 / 도감 화면
   4) 결과 카드 PNG 저장
   5) AdSense 로더
   ========================================================= */
(function () {
  'use strict';

  /* -------------------------------------------------------
     1) 사이트 설정
     -------------------------------------------------------
     AdSense 승인 후 아래 두 값을 실제 값으로 바꿔 주세요.
       client      : ca-pub-0000000000000000 형식의 게시자 ID
       adSlotTop   : 홈(테마 목록 아래) 광고 단위의 data-ad-slot 번호
       adSlotResult: 결과 화면 광고 단위의 data-ad-slot 번호
     값이 그대로(placeholder)면 광고는 요청되지 않고,
     화면에는 '광고 영역' 안내 문구만 남습니다. (로컬 미리보기 안전)
     ------------------------------------------------------- */
  var SITE = {
    name: 'MBTI 꼬마 월드',
    adsense: {
      client: 'ca-pub-XXXXXXXXXXXXXXXX',
      adSlotTop: '0000000000',
      adSlotResult: '0000000000'
    }
  };

  var THEMES = window.MBTI_THEMES || {};
  var THEME_ORDER = ['everyday', 'office', 'school', 'campus', 'lab'].filter(function (id) {
    return !!THEMES[id];
  });
  var TYPE_CODES = ['ENFP', 'ENFJ', 'ENTP', 'ENTJ', 'INFP', 'INFJ', 'INTP', 'INTJ',
    'ESFP', 'ESFJ', 'ESTP', 'ESTJ', 'ISFP', 'ISFJ', 'ISTP', 'ISTJ'];

  /* MBTI 궁합 (모든 테마 공통) */
  var MATCH = {
    ENFP: { best: 'INFJ', worst: 'ISTJ' },
    ENFJ: { best: 'INFP', worst: 'ISTP' },
    ENTP: { best: 'INFJ', worst: 'ISFJ' },
    ENTJ: { best: 'INTP', worst: 'ISFP' },
    INFP: { best: 'ENFJ', worst: 'ESTJ' },
    INFJ: { best: 'ENFP', worst: 'ESTP' },
    INTP: { best: 'ENTJ', worst: 'ESFJ' },
    INTJ: { best: 'ENFP', worst: 'ESFP' },
    ESFP: { best: 'ISFJ', worst: 'INTJ' },
    ESFJ: { best: 'ISFP', worst: 'INTP' },
    ESTP: { best: 'ISTJ', worst: 'INFJ' },
    ESTJ: { best: 'ISFP', worst: 'INFP' },
    ISFP: { best: 'ESFJ', worst: 'ENTJ' },
    ISFJ: { best: 'ESFP', worst: 'ENTP' },
    ISTP: { best: 'ESTJ', worst: 'ENFJ' },
    ISTJ: { best: 'ESTP', worst: 'ENFP' }
  };

  var STROKE = '#5A3E36';

  /* -------------------------------------------------------
     2) 꼬마 캐릭터 SVG 렌더러
     ------------------------------------------------------- */
  function propSVG(t) {
    var p = t.prop;
    var a = t.accent;

    if (p === 'coffee') {
      return '<g>' +
        '<path d="M143,130 h24 v13 a9,9 0 0 1 -9,9 h-6 a9,9 0 0 1 -9,-9 z" fill="#FFFFFF" stroke="' + STROKE + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M167,133 q7,1 7,6 q0,5 -7,6" fill="none" stroke="' + STROKE + '" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="143" y="129" width="24" height="5" rx="2" fill="' + a + '" stroke="' + STROKE + '" stroke-width="2.4"/>' +
        '<path d="M150,121 q3,-5 0,-9" fill="none" stroke="' + STROKE + '" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>' +
        '<path d="M159,121 q3,-5 0,-9" fill="none" stroke="' + STROKE + '" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>' +
        '</g>';
    }
    if (p === 'laptop') {
      return '<g>' +
        '<path d="M72,155 h56 a5,5 0 0 1 5,5 h-66 a5,5 0 0 1 5,-5 z" fill="#E3EAF4" stroke="' + STROKE + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M77,155 v-20 a3,3 0 0 1 3,-3 h40 a3,3 0 0 1 3,3 v20" fill="#D7E2F2" stroke="' + STROKE + '" stroke-width="3"/>' +
        '<rect x="83" y="136" width="34" height="14" rx="2" fill="#FFFFFF" opacity="0.92"/>' +
        '<circle cx="100" cy="158" r="2.2" fill="' + a + '"/>' +
        '</g>';
    }
    if (p === 'memo') {
      return '<g transform="rotate(-9 44 132)">' +
        '<rect x="28" y="112" width="32" height="40" rx="6" fill="#FFF8E1" stroke="' + STROKE + '" stroke-width="3.2"/>' +
        '<rect x="38" y="106" width="12" height="8" rx="3" fill="#C9B8A0" stroke="' + STROKE + '" stroke-width="2.4"/>' +
        '<path d="M34,126 h20 M34,134 h20 M34,142 h13" stroke="' + STROKE + '" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>' +
        '</g>';
    }
    if (p === 'tie') {
      return '<path d="M95,121 l5,5 l5,-5 l-2,9 l4,16 l-7,6 l-7,-6 l4,-16 z" fill="' + a + '" stroke="' + STROKE + '" stroke-width="2.8" stroke-linejoin="round"/>';
    }
    if (p === 'pencil') {
      return '<g transform="rotate(32 156 134)">' +
        '<rect x="150" y="102" width="11" height="44" rx="2" fill="#FFE07A" stroke="' + STROKE + '" stroke-width="2.8"/>' +
        '<rect x="150" y="102" width="11" height="9" fill="#FF9FB5" stroke="' + STROKE + '" stroke-width="2.8"/>' +
        '<polygon points="150,146 161,146 155.5,159" fill="#F7D4B0" stroke="' + STROKE + '" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<polygon points="152.6,153.5 158.4,153.5 155.5,159" fill="#4A343A"/>' +
        '</g>';
    }
    if (p === 'lunchbox') {
      return '<g>' +
        '<rect x="70" y="132" width="60" height="20" rx="7" fill="#FFD9E2" stroke="' + STROKE + '" stroke-width="3.2"/>' +
        '<rect x="70" y="138" width="60" height="4.5" fill="#FF8FAB"/>' +
        '<path d="M86,132 v-4 a14,10 0 0 1 28,0 v4" fill="none" stroke="' + STROKE + '" stroke-width="3"/>' +
        '<circle cx="100" cy="143" r="2.6" fill="#FFFFFF"/>' +
        '</g>';
    }
    if (p === 'ball') {
      return '<g>' +
        '<circle cx="157" cy="140" r="17" fill="#FFFFFF" stroke="' + STROKE + '" stroke-width="3.2"/>' +
        '<path d="M157,124 l6.4,4.8 -2.4,7.6 h-8 l-2.4,-7.6 z" fill="' + a + '" stroke="' + STROKE + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M146,131 l-6,1 M168,131 l6,1 M149,152 l-3,5 M165,152 l3,5" stroke="' + STROKE + '" stroke-width="2.2" stroke-linecap="round"/>' +
        '</g>';
    }
    if (p === 'book') {
      return '<g>' +
        '<path d="M60,144 q20,-9 40,0 q20,-9 40,0 v12 q-20,-8 -40,0 q-20,-8 -40,0 z" fill="#FFFFFF" stroke="' + STROKE + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M100,144 v12" stroke="' + STROKE + '" stroke-width="2.6"/>' +
        '<path d="M68,146 q12,-4 24,0 M108,146 q12,-4 24,0" fill="none" stroke="' + STROKE + '" stroke-width="1.8" opacity="0.55" stroke-linecap="round"/>' +
        '</g>';
    }
    if (p === 'headphones') {
      return '<g>' +
        '<path d="M58,94 a42,42 0 0 1 84,0" fill="none" stroke="' + a + '" stroke-width="6" stroke-linecap="round"/>' +
        '<rect x="50" y="88" width="11" height="24" rx="5.5" fill="' + a + '" stroke="' + STROKE + '" stroke-width="2.8"/>' +
        '<rect x="139" y="88" width="11" height="24" rx="5.5" fill="' + a + '" stroke="' + STROKE + '" stroke-width="2.8"/>' +
        '</g>';
    }
    if (p === 'cap') {
      return '<g>' +
        '<polygon points="100,26 156,44 100,62 44,44" fill="#4A3F5C" stroke="' + STROKE + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<rect x="76" y="54" width="48" height="9" rx="3" fill="#4A3F5C" stroke="' + STROKE + '" stroke-width="2.8"/>' +
        '<path d="M100,44 v-6" stroke="' + STROKE + '" stroke-width="0"/>' +
        '<path d="M156,44 v18" stroke="' + a + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<circle cx="156" cy="64" r="4" fill="' + a + '"/>' +
        '</g>';
    }
    if (p === 'goggles') {
      return '<g>' +
        '<rect x="58" y="76" width="84" height="17" rx="8.5" fill="rgba(255,255,255,0.72)" stroke="' + STROKE + '" stroke-width="3"/>' +
        '<circle cx="78" cy="84.5" r="6.6" fill="' + a + '" opacity="0.45"/>' +
        '<circle cx="122" cy="84.5" r="6.6" fill="' + a + '" opacity="0.45"/>' +
        '</g>';
    }
    if (p === 'flask') {
      return '<g>' +
        '<path d="M148,120 h14 v14 l13,24 a7,7 0 0 1 -6,10 h-28 a7,7 0 0 1 -6,-10 l13,-24 z" fill="rgba(255,255,255,0.6)" stroke="' + STROKE + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M148,120 h14" stroke="' + STROKE + '" stroke-width="3.2"/>' +
        '<path d="M144,146 q13,7 26,0 l9,17 a6,6 0 0 1 -5,9 h-34 a6,6 0 0 1 -5,-9 z" fill="' + a + '" opacity="0.5"/>' +
        '<circle cx="156" cy="130" r="2" fill="' + STROKE + '" opacity="0.5"/>' +
        '</g>';
    }
    if (p === 'testtube') {
      return '<g transform="rotate(20 157 132)">' +
        '<rect x="149" y="102" width="16" height="50" rx="8" fill="rgba(255,255,255,0.65)" stroke="' + STROKE + '" stroke-width="3"/>' +
        '<path d="M149,132 v12 a8,8 0 0 0 16,0 v-12 z" fill="#FFB3C7" opacity="0.8"/>' +
        '<rect x="146" y="98" width="22" height="6" rx="3" fill="' + a + '" stroke="' + STROKE + '" stroke-width="2.4"/>' +
        '</g>';
    }
    if (p === 'wrench') {
      return '<g transform="rotate(-24 44 132)">' +
        '<rect x="39" y="126" width="12" height="26" rx="4" fill="#C9D6E3" stroke="' + STROKE + '" stroke-width="2.8"/>' +
        '<path d="M37,122 a8,8 0 1 1 16,0 a8,8 0 0 1 -16,0 z" fill="#C9D6E3" stroke="' + STROKE + '" stroke-width="2.8"/>' +
        '<circle cx="45" cy="122" r="3.2" fill="#FFFFFF" stroke="' + STROKE + '" stroke-width="2"/>' +
        '</g>';
    }
    /* 기본(일상) 소품 */
    if (p === 'crown') {
      return '<polygon points="78,60 84,40 100,52 116,40 122,60" fill="#FFE382" stroke="' + STROKE + '" stroke-width="3.5" stroke-linejoin="round"/>';
    }
    if (p === 'sprout') {
      return '<path d="M100,58 Q100,40 93,36" fill="none" stroke="' + STROKE + '" stroke-width="3.6" stroke-linecap="round"/>' +
        '<ellipse cx="86" cy="34" rx="10" ry="6" transform="rotate(-24 86 34)" fill="#7CE0C3" stroke="' + STROKE + '" stroke-width="3.2"/>' +
        '<ellipse cx="111" cy="38" rx="9" ry="5.5" transform="rotate(24 111 38)" fill="#7CE0C3" stroke="' + STROKE + '" stroke-width="3.2"/>';
    }
    if (p === 'glasses') {
      return '<circle cx="76" cy="101" r="14" fill="rgba(255,255,255,0.22)" stroke="' + STROKE + '" stroke-width="3.2"/>' +
        '<circle cx="124" cy="101" r="14" fill="rgba(255,255,255,0.22)" stroke="' + STROKE + '" stroke-width="3.2"/>' +
        '<line x1="90" y1="101" x2="110" y2="101" stroke="' + STROKE + '" stroke-width="3.2"/>';
    }
    if (p === 'ribbon') {
      return '<path d="M100,60 L84,48 L84,66 Z" fill="#FF85B0" stroke="' + STROKE + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M100,60 L116,48 L116,66 Z" fill="#FF85B0" stroke="' + STROKE + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<circle cx="100" cy="58" r="5" fill="#FFE382" stroke="' + STROKE + '" stroke-width="3"/>';
    }
    if (p === 'strawberry') {
      return '<path d="M150,46 C158,46 164,54 156,66 C152,70 148,70 144,66 C136,54 142,46 150,46 Z" fill="#FF6B9D" stroke="' + STROKE + '" stroke-width="3"/>' +
        '<path d="M144,46 L150,40 L156,46" fill="#7CE0C3" stroke="' + STROKE + '" stroke-width="2.6" stroke-linejoin="round"/>';
    }
    if (p === 'star') {
      return '<polygon points="156,36 160,46 171,46 162,53 165,64 156,57 147,64 150,53 141,46 152,46" fill="#FFE382" stroke="' + STROKE + '" stroke-width="3" stroke-linejoin="round"/>';
    }
    if (p === 'sparkle') {
      return '<path d="M158,34 L162,46 L174,50 L162,54 L158,66 L154,54 L142,50 L154,46 Z" fill="#FFE382" stroke="' + STROKE + '" stroke-width="3" stroke-linejoin="round"/>';
    }
    if (p === 'heart') {
      return '<path d="M156,48 C156,40 167,40 167,48 C167,56 156,64 156,64 C156,64 145,56 145,48 C145,40 156,40 156,48 Z" fill="#FF6B9D" stroke="' + STROKE + '" stroke-width="3"/>';
    }
    if (p === 'bolt') {
      return '<polygon points="156,36 144,54 154,54 150,70 167,50 157,50" fill="#FFE382" stroke="' + STROKE + '" stroke-width="3" stroke-linejoin="round"/>';
    }
    if (p === 'cloud') {
      return '<path d="M138,58 A8,8 0 0,1 147,46 A10,10 0 0,1 166,48 A7,7 0 0,1 168,60 Z" fill="#FFFFFF" stroke="' + STROKE + '" stroke-width="3"/>';
    }
    if (p === 'clover') {
      return '<circle cx="152" cy="46" r="6" fill="#7CE0C3" stroke="' + STROKE + '" stroke-width="2.8"/>' +
        '<circle cx="162" cy="46" r="6" fill="#7CE0C3" stroke="' + STROKE + '" stroke-width="2.8"/>' +
        '<circle cx="157" cy="55" r="6" fill="#7CE0C3" stroke="' + STROKE + '" stroke-width="2.8"/>';
    }
    return '';
  }

  function characterSVG(theme, code, size) {
    if (size === undefined) size = 160;
    var t = (theme.types && theme.types[code]) || (theme.types && theme.types.INFP);
    if (!t) return '';
    var accent = t.accent || theme.palette.light.accent;
    t = {
      body: t.body || '#FFFFFF',
      belly: t.belly || '#FFF9F6',
      cheek: t.cheek || '#FFA8C5',
      accent: accent,
      shape: t.shape || 'puppy',
      eyes: t.eyes || 'sparkle',
      mouth: t.mouth || 'smile',
      prop: t.prop || ''
    };

    var back = '';
    var headBody = '';
    var paws = '';
    var feet = '';

    feet = '<ellipse cx="78" cy="160" rx="13" ry="8" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="3.8"/>' +
      '<ellipse cx="122" cy="160" rx="13" ry="8" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="3.8"/>';
    paws = '<ellipse cx="46" cy="126" rx="12" ry="9" transform="rotate(-24 46 126)" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="3.8"/>' +
      '<ellipse cx="154" cy="126" rx="12" ry="9" transform="rotate(24 154 126)" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="3.8"/>';

    if (t.shape === 'ghost') {
      feet = '';
      headBody = '<path d="M46,115 C46,56 154,56 154,115 L154,154 C144,146 134,158 124,151 C114,145 104,158 94,151 C84,145 74,158 64,151 C56,146 50,154 46,154 Z" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="4" stroke-linejoin="round"/>';
    } else {
      headBody = '<path d="M44,116 C44,72 68,58 100,58 C132,58 156,72 156,116 C156,149 134,160 100,160 C66,160 44,149 44,116 Z" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="4" stroke-linejoin="round"/>' +
        '<ellipse cx="100" cy="134" rx="34" ry="21" fill="' + t.belly + '" opacity="0.9"/>';
    }

    if (t.shape === 'bunny') {
      back = '<ellipse cx="75" cy="44" rx="14" ry="30" transform="rotate(-12 75 44)" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="4"/>' +
        '<ellipse cx="75" cy="46" rx="7" ry="18" transform="rotate(-12 75 46)" fill="' + t.cheek + '"/>' +
        '<ellipse cx="125" cy="44" rx="14" ry="30" transform="rotate(12 125 44)" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="4"/>' +
        '<ellipse cx="125" cy="46" rx="7" ry="18" transform="rotate(12 125 46)" fill="' + t.cheek + '"/>';
    } else if (t.shape === 'cat' || t.shape === 'fox') {
      back = '<path d="M52,86 Q45,42 78,62 Z" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M56,79 Q53,53 73,65 Z" fill="' + t.cheek + '"/>' +
        '<path d="M148,86 Q155,42 122,62 Z" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M144,79 Q147,53 127,65 Z" fill="' + t.cheek + '"/>';
    } else if (t.shape === 'puppy') {
      back = '<ellipse cx="42" cy="100" rx="14" ry="26" transform="rotate(20 42 100)" fill="' + t.accent + '" opacity="0.8" stroke="' + STROKE + '" stroke-width="4"/>' +
        '<ellipse cx="158" cy="100" rx="14" ry="26" transform="rotate(-20 158 100)" fill="' + t.accent + '" opacity="0.8" stroke="' + STROKE + '" stroke-width="4"/>';
    } else if (t.shape === 'bear' || t.shape === 'hamster' || t.shape === 'squirrel') {
      back = '<circle cx="58" cy="66" r="16" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="4"/>' +
        '<circle cx="58" cy="66" r="8" fill="' + t.cheek + '"/>' +
        '<circle cx="142" cy="66" r="16" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="4"/>' +
        '<circle cx="142" cy="66" r="8" fill="' + t.cheek + '"/>';
      if (t.shape === 'squirrel') {
        back = '<path d="M144,138 C178,136 184,82 154,74 C140,70 138,94 142,110" fill="' + t.accent + '" opacity="0.65" stroke="' + STROKE + '" stroke-width="4" stroke-linecap="round"/>' + back;
      }
    } else if (t.shape === 'lion') {
      back = '<circle cx="100" cy="106" r="64" fill="' + t.accent + '" opacity="0.42" stroke="' + t.accent + '" stroke-width="4" stroke-dasharray="16 6"/>';
    } else if (t.shape === 'frog') {
      back = '<circle cx="68" cy="64" r="17" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="4"/>' +
        '<circle cx="132" cy="64" r="17" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="4"/>';
    } else if (t.shape === 'owl') {
      back = '<path d="M52,72 L44,44 L76,60 Z" fill="' + t.accent + '" stroke="' + STROKE + '" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M148,72 L156,44 L124,60 Z" fill="' + t.accent + '" stroke="' + STROKE + '" stroke-width="4" stroke-linejoin="round"/>';
    } else if (t.shape === 'penguin') {
      headBody = '<path d="M44,116 C44,72 68,58 100,58 C132,58 156,72 156,116 C156,149 134,160 100,160 C66,160 44,149 44,116 Z" fill="' + t.body + '" stroke="' + STROKE + '" stroke-width="4"/>' +
        '<path d="M58,118 C58,86 76,78 100,78 C124,78 142,86 142,118 C142,144 126,154 100,154 C74,154 58,144 58,118 Z" fill="#FFFFFF"/>';
    }

    var eyesSvg = '';
    if (t.eyes === 'happy') {
      eyesSvg = '<path d="M68,103 Q77,91 86,103" fill="none" stroke="' + STROKE + '" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path d="M114,103 Q123,91 132,103" fill="none" stroke="' + STROKE + '" stroke-width="4.5" stroke-linecap="round"/>';
    } else if (t.eyes === 'wink') {
      eyesSvg = '<circle cx="76" cy="102" r="8" fill="' + STROKE + '"/>' +
        '<circle cx="79" cy="99" r="3" fill="#FFFFFF"/>' +
        '<circle cx="74" cy="105" r="1.4" fill="#FFFFFF"/>' +
        '<path d="M114,102 Q123,92 132,102" fill="none" stroke="' + STROKE + '" stroke-width="4.5" stroke-linecap="round"/>';
    } else if (t.eyes === 'sleepy') {
      eyesSvg = '<path d="M68,102 Q77,107 86,102" fill="none" stroke="' + STROKE + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M114,102 Q123,107 132,102" fill="none" stroke="' + STROKE + '" stroke-width="4" stroke-linecap="round"/>';
    } else if (t.eyes === 'dreamy') {
      eyesSvg = '<circle cx="76" cy="101" r="8.2" fill="' + STROKE + '"/>' +
        '<circle cx="79" cy="98" r="3.2" fill="#FFFFFF"/>' +
        '<circle cx="74" cy="104" r="1.5" fill="#FFFFFF"/>' +
        '<circle cx="124" cy="101" r="8.2" fill="' + STROKE + '"/>' +
        '<circle cx="127" cy="98" r="3.2" fill="#FFFFFF"/>' +
        '<circle cx="122" cy="104" r="1.5" fill="#FFFFFF"/>';
    } else {
      eyesSvg = '<circle cx="76" cy="101" r="8" fill="' + STROKE + '"/>' +
        '<circle cx="79" cy="98" r="3.1" fill="#FFFFFF"/>' +
        '<circle cx="74" cy="104" r="1.4" fill="#FFFFFF"/>' +
        '<circle cx="124" cy="101" r="8" fill="' + STROKE + '"/>' +
        '<circle cx="127" cy="98" r="3.1" fill="#FFFFFF"/>' +
        '<circle cx="122" cy="104" r="1.4" fill="#FFFFFF"/>';
    }

    var mouthSvg = '';
    if (t.mouth === 'cat') {
      mouthSvg = '<path d="M91,114 Q95.5,120 100,114 Q104.5,120 109,114" fill="none" stroke="' + STROKE + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>';
    } else if (t.mouth === 'happy') {
      mouthSvg = '<path d="M92,113 Q100,124 108,113 Z" fill="#FF758F" stroke="' + STROKE + '" stroke-width="3" stroke-linejoin="round"/>';
    } else if (t.mouth === 'tiny') {
      mouthSvg = '<ellipse cx="100" cy="115" rx="3.2" ry="2.4" fill="#FF758F"/>';
    } else {
      mouthSvg = '<path d="M93,113 Q100,120 107,113" fill="none" stroke="' + STROKE + '" stroke-width="3.6" stroke-linecap="round"/>';
    }

    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="꼬마 캐릭터">' +
      '<ellipse cx="100" cy="168" rx="46" ry="8" fill="rgba(90,62,54,0.12)"/>' +
      back +
      feet +
      headBody +
      paws +
      '<ellipse cx="62" cy="114" rx="10" ry="6" fill="' + t.cheek + '" opacity="0.72"/>' +
      '<ellipse cx="138" cy="114" rx="10" ry="6" fill="' + t.cheek + '" opacity="0.72"/>' +
      eyesSvg +
      mouthSvg +
      propSVG(t) +
      '</svg>';
  }

  /* -------------------------------------------------------
     3) 화면 / 상태
     ------------------------------------------------------- */
  var state = {
    themeId: null,
    screen: 'home',
    galleryFrom: 'intro',
    idx: 0,
    answers: [],
    code: null,
    scores: null
  };

  function $(id) { return document.getElementById(id); }

  var screens = {};

  function initScreens() {
    screens = {
      home: $('screen-home'),
      intro: $('screen-intro'),
      quiz: $('screen-quiz'),
      result: $('screen-result'),
      gallery: $('screen-gallery')
    };
  }

  function showScreen(name) {
    Object.keys(screens).forEach(function (k) {
      screens[k].classList.remove('active');
    });
    if (screens[name]) screens[name].classList.add('active');
    state.screen = name;
    stopHeroTimer();
    if (name === 'intro') startHeroTimer();
    if (name === 'home') startHomeHero();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showToast(msg) {
    var el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  function prettyQuote(s) {
    return String(s || '').replace(/^"([\s\S]*)"$/, '“$1”');
  }

  function currentTheme() {
    return state.themeId ? THEMES[state.themeId] : null;
  }

  function isDark() {
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function applyPalette(theme) {
    var p = theme.palette[isDark() ? 'dark' : 'light'];
    var root = document.documentElement;
    var vars = {
      '--bg': p.bg, '--bg-dot': p.bgDot, '--surface': p.surface,
      '--surface-soft': p.surfaceSoft, '--border': p.border,
      '--text': p.text, '--text-sub': p.textSub, '--accent': p.accent,
      '--accent-dark': p.accentDark, '--accent-soft': p.accentSoft,
      '--butter': p.butter, '--mint': p.mint, '--lavender': p.lavender,
      '--shadow': '0 10px 26px ' + p.shadow,
      '--btn-text': isDark() ? '#241A2E' : '#FFFFFF'
    };
    Object.keys(vars).forEach(function (k) {
      root.style.setProperty(k, vars[k]);
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', p.bg);
  }

  /* ---------- 테마 허브 ---------- */
  var homeTimer = null;
  var homeHeroIdx = 0;
  var HERO_POOL = [];

  function buildHeroPool() {
    HERO_POOL = [];
    THEME_ORDER.forEach(function (id) {
      var codes = THEMES[id].heroCodes || TYPE_CODES.slice(0, 4);
      codes.forEach(function (code) {
        HERO_POOL.push({ themeId: id, code: code });
      });
    });
  }

  function renderHomeHero() {
    if (!HERO_POOL.length) return;
    var item = HERO_POOL[homeHeroIdx % HERO_POOL.length];
    var theme = THEMES[item.themeId];
    $('heroStage').innerHTML = characterSVG(theme, item.code, 146);
    homeHeroIdx++;
  }

  function startHomeHero() {
    stopHeroTimer();
    homeTimer = setInterval(renderHomeHero, 2400);
  }

  function stopHeroTimer() {
    if (homeTimer) { clearInterval(homeTimer); homeTimer = null; }
    if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
  }

  function buildThemeHub() {
    var hub = $('themeHub');
    hub.innerHTML = '';
    THEME_ORDER.forEach(function (id) {
      var theme = THEMES[id];
      var p = theme.palette[isDark() ? 'dark' : 'light'];
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'theme-card' + (state.themeId === id ? ' active' : '');
      card.setAttribute('data-theme', id);
      card.style.setProperty('--card-accent', p.accent);
      card.style.setProperty('--card-soft', p.accentSoft);
      card.style.setProperty('--card-border', p.border);

      var previewCodes = (theme.heroCodes || TYPE_CODES).slice(0, 2);
      var previewHTML = previewCodes.map(function (code) {
        return characterSVG(theme, code, 52);
      }).join('');

      card.innerHTML =
        '<span class="theme-icon" aria-hidden="true">' + theme.icon + '</span>' +
        '<span class="theme-info">' +
          '<span class="theme-name">' + theme.name + '<span class="theme-sub">' + theme.sub + '</span></span>' +
          '<span class="theme-tagline">' + theme.tagline + '</span>' +
        '</span>' +
        '<span class="theme-preview" aria-hidden="true">' + previewHTML + '</span>';

      card.addEventListener('click', function () { selectTheme(id); });
      hub.appendChild(card);
    });
  }

  /* ---------- 테마 인트로 ---------- */
  var heroTimer = null;
  var heroIdx = 0;

  function renderThemeHero() {
    var theme = currentTheme();
    if (!theme) return;
    var codes = theme.heroCodes || TYPE_CODES.slice(0, 6);
    $('themeHeroStage').innerHTML = characterSVG(theme, codes[heroIdx % codes.length], 146);
    heroIdx++;
  }

  function startHeroTimer() {
    if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
    heroTimer = setInterval(renderThemeHero, 2200);
  }

  function selectTheme(id) {
    var theme = THEMES[id];
    if (!theme) return;
    state.themeId = id;
    state.code = null;
    state.scores = null;
    applyPalette(theme);

    $('themeChip').hidden = false;
    $('themeChip').textContent = theme.icon + ' ' + theme.name;
    $('introKicker').textContent = theme.kicker;
    $('introTitle').innerHTML = theme.introTitle;
    $('introSub').innerHTML = theme.introSub;
    heroIdx = 0;
    renderThemeHero();
    loadSavedBanner(theme);

    Array.prototype.forEach.call(document.querySelectorAll('.theme-card'), function (c) {
      c.classList.toggle('active', c.getAttribute('data-theme') === id);
    });

    showScreen('intro');
  }

  /* ---------- 저장된 결과 ---------- */
  function storageKey(id) { return 'mbtiworld:last:' + id; }

  function loadSavedBanner(theme) {
    var banner = $('savedBanner');
    var saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(storageKey(theme.id)) || 'null');
    } catch (e) { saved = null; }
    if (saved && saved.code && theme.types[saved.code]) {
      banner.style.display = 'flex';
      $('savedMiniSvg').innerHTML = characterSVG(theme, saved.code, 48);
      $('savedName').textContent = saved.code + ' · ' + theme.types[saved.code].name;
      banner.setAttribute('data-code', saved.code);
    } else {
      banner.style.display = 'none';
      banner.removeAttribute('data-code');
    }
  }

  /* ---------- 퀴즈 ---------- */
  function startQuiz() {
    var theme = currentTheme();
    if (!theme) { showScreen('home'); return; }
    state.idx = 0;
    state.answers = [];
    renderQuestion();
    showScreen('quiz');
  }

  function renderQuestion() {
    var theme = currentTheme();
    if (!theme) return;
    var q = theme.questions[state.idx];
    if (!q) return;
    var total = theme.questions.length;
    var pct = Math.round(((state.idx + 1) / total) * 100);

    $('progressLabel').textContent = (state.idx + 1) + ' / ' + total;
    $('progressPct').textContent = Math.round((state.idx / total) * 100) + '%';
    $('progressFill').style.width = pct + '%';
    $('qNum').textContent = 'Q' + (state.idx + 1) + '. ' + theme.icon;
    $('qText').textContent = q.q;
    $('progressPct').textContent = pct + '%';
    $('prevBtn').style.visibility = state.idx === 0 ? 'hidden' : 'visible';

    var box = $('choicesBox');
    box.innerHTML = '';
    [{ badge: 'A', item: q.a }, { badge: 'B', item: q.b }].forEach(function (c) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      var badge = document.createElement('span');
      badge.className = 'choice-badge';
      badge.textContent = c.badge;
      var label = document.createElement('span');
      label.textContent = c.item.text;
      btn.appendChild(badge);
      btn.appendChild(label);
      btn.addEventListener('click', function () {
        state.answers[state.idx] = c.item.val;
        if (state.idx < total - 1) {
          state.idx++;
          renderQuestion();
        } else {
          finishQuiz();
        }
      });
      box.appendChild(btn);
    });
  }

  function finishQuiz() {
    var theme = currentTheme();
    if (!theme) return;
    var counts = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    state.answers.forEach(function (v) {
      if (counts[v] !== undefined) counts[v]++;
    });
    var code = (counts.E >= counts.I ? 'E' : 'I') +
      (counts.S >= counts.N ? 'S' : 'N') +
      (counts.T >= counts.F ? 'T' : 'F') +
      (counts.J >= counts.P ? 'J' : 'P');
    if (!theme.types[code]) code = 'INFP';

    try {
      localStorage.setItem(storageKey(theme.id), JSON.stringify({
        code: code, scores: counts, at: new Date().toISOString()
      }));
    } catch (e) { /* 저장 실패해도 결과는 보여 줍니다 */ }
    loadSavedBanner(theme);
    showResult(code, counts);
  }

  /* ---------- 결과 ---------- */
  function showResult(code, scores) {
    var theme = currentTheme();
    if (!theme || !theme.types[code]) return;
    var t = theme.types[code];
    state.code = code;
    state.scores = scores || null;

    $('resMbti').textContent = theme.icon + ' ' + code;
    $('resTitle').textContent = t.name;
    $('resQuote').textContent = prettyQuote(t.quote);

    var box = $('resSvgBox');
    box.style.background = t.bg;
    box.innerHTML = characterSVG(theme, code, 172);

    $('resTags').innerHTML = '';
    t.tags.forEach(function (tag) {
      var pill = document.createElement('span');
      pill.className = 'tag-pill';
      pill.textContent = tag;
      $('resTags').appendChild(pill);
    });

    $('resTraits').innerHTML = '';
    t.traits.forEach(function (tr) {
      var li = document.createElement('li');
      li.textContent = tr;
      $('resTraits').appendChild(li);
    });
    $('resTraitHead').textContent = theme.icon + ' 이 꼬마 친구는요';

    var axisBlock = $('axisBlock');
    var axesEl = $('resAxes');
    if (scores) {
      axisBlock.style.display = 'block';
      var pairs = [
        ['E', 'I', 'var(--axis1)'],
        ['S', 'N', 'var(--axis2)'],
        ['T', 'F', 'var(--axis3)'],
        ['J', 'P', 'var(--axis4)']
      ];
      axesEl.innerHTML = '';
      pairs.forEach(function (pair) {
        var l = pair[0], r = pair[1];
        var total = (scores[l] || 0) + (scores[r] || 0) || 3;
        var pctL = Math.round(((scores[l] || 0) / total) * 100);
        var row = document.createElement('div');
        row.className = 'axis-row';
        var labelL = document.createElement('span');
        labelL.className = 'axis-label-l';
        labelL.textContent = l + ' ' + pctL + '%';
        var bar = document.createElement('div');
        bar.className = 'axis-bar';
        var fill = document.createElement('div');
        fill.className = 'axis-bar-fill';
        fill.style.width = pctL + '%';
        fill.style.background = pair[2];
        bar.appendChild(fill);
        var labelR = document.createElement('span');
        labelR.className = 'axis-label-r';
        labelR.textContent = (100 - pctL) + '% ' + r;
        row.appendChild(labelL);
        row.appendChild(bar);
        row.appendChild(labelR);
        row.title = (theme.axes && theme.axes[l] ? theme.axes[l] : l) + ' vs ' +
          (theme.axes && theme.axes[r] ? theme.axes[r] : r);
        axesEl.appendChild(row);
      });
    } else {
      axisBlock.style.display = 'none';
    }

    var match = MATCH[code] || MATCH.ENFP;
    var bestCode = theme.types[match.best] ? match.best : 'ENFP';
    var worstCode = theme.types[match.worst] ? match.worst : 'ISTJ';
    var matchesEl = $('resMatches');
    matchesEl.innerHTML = '';
    [{ kind: '💖 환상의 짝꿍', code2: bestCode }, { kind: '⚡ 의외의 조합', code2: worstCode }].forEach(function (m) {
      var card = document.createElement('div');
      card.className = 'match-card';
      var kind = document.createElement('div');
      kind.className = 'match-kind';
      kind.textContent = m.kind;
      var svgBox = document.createElement('div');
      svgBox.className = 'match-svg';
      svgBox.innerHTML = characterSVG(theme, m.code2, 74);
      var typeEl = document.createElement('div');
      typeEl.className = 'match-type';
      typeEl.textContent = m.code2;
      var nameEl = document.createElement('div');
      nameEl.className = 'match-name';
      nameEl.textContent = theme.types[m.code2].name;
      card.appendChild(kind);
      card.appendChild(svgBox);
      card.appendChild(typeEl);
      card.appendChild(nameEl);
      card.addEventListener('click', function () { showResult(m.code2, null); });
      matchesEl.appendChild(card);
    });

    showScreen('result');
    requestAd($('adSlotResult'));
  }

  /* ---------- 도감 ---------- */
  function buildGallery(theme) {
    $('galleryTitle').textContent = theme.icon + ' ' + theme.name + ' 도감 16종';
    $('gallerySub').textContent = '궁금한 캐릭터를 콕 눌러 구경해 보세요';
    var grid = $('galleryGrid');
    grid.innerHTML = '';
    TYPE_CODES.forEach(function (code) {
      var t = theme.types[code];
      if (!t) return;
      var div = document.createElement('div');
      div.className = 'gal-item';
      var pic = document.createElement('div');
      pic.className = 'gal-svg';
      pic.innerHTML = characterSVG(theme, code, 86);
      var mbti = document.createElement('div');
      mbti.className = 'gal-mbti';
      mbti.textContent = code;
      var name = document.createElement('div');
      name.className = 'gal-name';
      name.textContent = t.name;
      div.appendChild(pic);
      div.appendChild(mbti);
      div.appendChild(name);
      div.addEventListener('click', function () { showResult(code, null); });
      grid.appendChild(div);
    });
  }

  /* -------------------------------------------------------
     4) 결과 카드 PNG 저장
     ------------------------------------------------------- */
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function exportCard() {
    var theme = currentTheme();
    var code = state.code;
    if (!theme || !code) return;
    var t = theme.types[code];
    if (!t) return;
    var p = theme.palette.light;
    var canvas = $('exportCanvas');
    var ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, 900, 1200);
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, 900, 1200);

    ctx.fillStyle = p.surface;
    ctx.strokeStyle = p.border;
    ctx.lineWidth = 10;
    roundRect(ctx, 48, 48, 804, 1104, 56);
    ctx.fill();
    ctx.stroke();

    /* 테마 표시 */
    ctx.fillStyle = p.accentSoft;
    roundRect(ctx, 318, 92, 264, 54, 27);
    ctx.fill();
    ctx.fillStyle = p.accent;
    ctx.font = 'bold 27px "Jua", "Apple SD Gothic Neo", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(theme.icon + ' ' + theme.name, 450, 128, 244);

    /* MBTI 코드 + 이름 */
    ctx.fillStyle = p.accent;
    ctx.font = 'bold 30px "Jua", sans-serif';
    ctx.fillText(code, 450, 208, 240);

    ctx.fillStyle = p.text;
    ctx.font = 'bold 46px "Jua", "Apple SD Gothic Neo", sans-serif';
    ctx.fillText(t.name, 450, 268, 740);

    ctx.fillStyle = p.textSub;
    ctx.font = '25px "Gaegu", sans-serif';
    ctx.fillText(prettyQuote(t.quote), 450, 316, 740);

    /* 캐릭터 */
    ctx.fillStyle = t.bg;
    roundRect(ctx, 240, 348, 420, 420, 84);
    ctx.fill();

    var svgStr = characterSVG(theme, code, 360);
    var svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    var url = URL.createObjectURL(svgBlob);
    var img = new Image();

    img.onload = function () {
      ctx.drawImage(img, 270, 378, 360, 360);
      URL.revokeObjectURL(url);
      drawCardRest();
    };
    img.onerror = function () {
      URL.revokeObjectURL(url);
      drawCardRest();
    };
    img.src = url;

    function drawCardRest() {
      ctx.textAlign = 'center';

      ctx.fillStyle = p.accent;
      ctx.font = 'bold 25px "Jua", "Apple SD Gothic Neo", sans-serif';
      ctx.fillText(t.tags.join('   '), 450, 818, 740);

      ctx.fillStyle = p.text;
      ctx.font = '24px "Apple SD Gothic Neo", "Pretendard", sans-serif';
      var y = 880;
      t.traits.forEach(function (tr) {
        wrapText(ctx, '· ' + tr, 452, y, 700, 34);
        y += 60;
      });

      ctx.fillStyle = p.textSub;
      ctx.font = '22px "Jua", sans-serif';
      ctx.fillText(theme.icon + ' ' + SITE.name + ' · ' + theme.name + ' 테마', 450, 1100, 700);

      canvas.toBlob(function (blob) {
        if (!blob) { showToast('이미지를 만들지 못했어요 😢'); return; }
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'mbti-' + theme.id + '-' + code + '.png';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        showToast('결과 카드 이미지를 저장했어요!');
      }, 'image/png');
    }
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    var chars = String(text).split('');
    var line = '';
    var lineCount = 0;
    for (var i = 0; i < chars.length; i++) {
      var test = line + chars[i];
      if (ctx.measureText(test).width > maxWidth && line !== '') {
        ctx.fillText(line, x, y + lineCount * lineHeight);
        line = chars[i];
        lineCount++;
        if (lineCount > 1) break;
      } else {
        line = test;
      }
    }
    if (lineCount <= 1 && line) ctx.fillText(line, x, y + lineCount * lineHeight);
  }

  /* -------------------------------------------------------
     5) AdSense 로더 (설정이 채워졌을 때만 동작)
     ------------------------------------------------------- */
  function isConfigured(id) {
    return /^ca-pub-\d{16}$/.test(String(id || ''));
  }
  function isSlot(slot) {
    return /^\d{6,}$/.test(String(slot || ''));
  }

  function ensureAdsScript() {
    if (document.querySelector('script[src*="adsbygoogle.js"]')) return;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + SITE.adsense.client;
    s.crossOrigin = 'anonymous';
    s.setAttribute('data-adsense-loader', '1');
    document.head.appendChild(s);
  }

  function requestAd(box) {
    if (!box) return;
    if (!isConfigured(SITE.adsense.client)) return;
    var ins = box.querySelector('.adsbygoogle');
    if (!ins) return;
    if (ins.getAttribute('data-ad-status') === 'done') return;
    if (ins.getAttribute('data-ad-filled') === '1') return;

    var slot = box.id === 'adSlotTop' ? SITE.adsense.adSlotTop : SITE.adsense.adSlotResult;
    ins.setAttribute('data-ad-client', SITE.adsense.client);
    if (isSlot(slot)) ins.setAttribute('data-ad-slot', slot);
    else return;

    var ph = box.querySelector('.ad-placeholder');
    if (ph) ph.style.display = 'none';
    ins.setAttribute('data-ad-filled', '1');
    ins.style.display = 'block';

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      ins.removeAttribute('data-ad-filled');
    }
  }

  function initAds() {
    if (!isConfigured(SITE.adsense.client)) return; /* 로컬 미리보기: 안내 문구만 */
    ensureAdsScript();
    requestAd($('adSlotTop'));
  }

  /* -------------------------------------------------------
     6) 이벤트 연결 / 시작
     ------------------------------------------------------- */
  function bindEvents() {
    $('homePill').addEventListener('click', function () {
      buildThemeHub();
      showScreen('home');
    });
    $('introBackBtn').addEventListener('click', function () {
      buildThemeHub();
      showScreen('home');
    });
    $('startBtn').addEventListener('click', startQuiz);
    $('prevBtn').addEventListener('click', function () {
      if (state.idx > 0) {
        state.idx--;
        renderQuestion();
      }
    });
    $('retryBtn').addEventListener('click', startQuiz);
    $('resultHomeBtn').addEventListener('click', function () {
      buildThemeHub();
      showScreen('home');
    });
    $('galleryBtn').addEventListener('click', function () {
      if (!state.themeId) {
        showToast('테마를 먼저 골라 주세요 🎀');
        return;
      }
      state.galleryFrom = state.screen;
      buildGallery(currentTheme());
      showScreen('gallery');
    });
    $('toGalleryBtn').addEventListener('click', function () {
      state.galleryFrom = 'result';
      buildGallery(currentTheme());
      showScreen('gallery');
    });
    $('galleryBackBtn').addEventListener('click', function () {
      showScreen(state.galleryFrom || 'intro');
    });
    $('saveImgBtn').addEventListener('click', exportCard);
    $('savedBanner').addEventListener('click', function () {
      var theme = currentTheme();
      var code = this.getAttribute('data-code');
      if (!theme || !code) return;
      var saved = null;
      try {
        saved = JSON.parse(localStorage.getItem(storageKey(theme.id)) || 'null');
      } catch (e) { saved = null; }
      showResult(code, saved ? saved.scores : null);
    });

    $('footerThemeLink').addEventListener('click', function (e) {
      e.preventDefault();
      buildThemeHub();
      showScreen('home');
    });
    $('footerTopLink').addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* 시스템 다크 모드가 바뀌면 현재 테마 팔레트 다시 적용 */
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function () {
        if (state.themeId) applyPalette(currentTheme());
        else applyPalette(THEMES.everyday || THEMES[THEME_ORDER[0]]);
        buildThemeHub();
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  function init() {
    initScreens();
    if (!THEME_ORDER.length) {
      $('themeHub').textContent = '테마 데이터를 불러오지 못했어요.';
      return;
    }
    applyPalette(THEMES.everyday || THEMES[THEME_ORDER[0]]);
    buildHeroPool();
    buildThemeHub();
    renderHomeHero();
    startHomeHero();
    bindEvents();
    showScreen('home');
    initAds();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* 디버그용 (필요 없으면 지워도 됩니다) */
  window.MBTIWorld = {
    themes: THEMES,
    renderCharacter: characterSVG,
    selectTheme: selectTheme,
    startQuiz: startQuiz,
    showResult: showResult,
    finishQuiz: finishQuiz,
    buildGallery: buildGallery,
    state: state
  };
})();
