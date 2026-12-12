/* =========================================================
   테마 5 · 일상 꼬마 캐릭터 (기본 버전) 🍓
   - 일상 12문항 / 16캐릭터
   - 기존 mini-apps/mbti-character-test 의 문항·캐릭터를 그대로 이어받았습니다.
   ========================================================= */
window.MBTI_THEMES = window.MBTI_THEMES || {};

window.MBTI_THEMES.everyday = {
  "id": "everyday",
  "icon": "🍓",
  "name": "일상",
  "sub": "기본 버전",
  "tagline": "쉬는 날부터 쇼핑까지, 내 속마음 꼬마는?",
  "badge": "기본",
  "kicker": "몽글몽글 12문항 · 1분 심리테스트",
  "introTitle": "내 마음속에 사는<br>꼬마 캐릭터는 누구?",
  "introSub": "일상 속 12가지 선택으로 찾아보는<br>나만의 뽀짝 MBTI 꼬마 친구 16종",
  "heroCodes": [
    "ENFP",
    "INFP",
    "ESFP",
    "ISFP",
    "INFJ",
    "ENTP"
  ],
  "questions": [
    {
      "axis": "EI",
      "q": "오랜만에 아무 약속 없는 토요일! 눈 뜨자마자 드는 생각은?",
      "a": {
        "text": "심심한데 누구 불러낼까? 단톡방에 슬쩍 톡 보내 본다",
        "val": "E"
      },
      "b": {
        "text": "오늘 하루는 나만의 것! 이불 속에서 충전부터 한다",
        "val": "I"
      }
    },
    {
      "axis": "EI",
      "q": "처음 가는 모임 자리, 어색한 침묵이 흐를 때 나는?",
      "a": {
        "text": "먼저 스몰토크를 꺼내서 분위기를 풀려고 한다",
        "val": "E"
      },
      "b": {
        "text": "누가 말 걸어주길 기다리며 조용히 미소 짓는다",
        "val": "I"
      }
    },
    {
      "axis": "EI",
      "q": "하루 종일 사람들과 어울리고 집에 돌아온 밤, 내 배터리는?",
      "a": {
        "text": "재밌었다! 여운이 남아서 기분이 오히려 더 들떠 있다",
        "val": "E"
      },
      "b": {
        "text": "즐거웠지만 영혼이 살짝 방전… 혼자만의 시간이 꼭 필요하다",
        "val": "I"
      }
    },
    {
      "axis": "SN",
      "q": "새로운 맛집을 고를 때 내가 더 믿는 쪽은?",
      "a": {
        "text": "메뉴판 사진, 리뷰 수, 실제 방문 후기가 확실한 곳",
        "val": "S"
      },
      "b": {
        "text": "간판 느낌이나 이름이 왠지 끌리는 감성적인 곳",
        "val": "N"
      }
    },
    {
      "axis": "SN",
      "q": "버스 창밖을 멍하니 바라보고 있을 때 머릿속은?",
      "a": {
        "text": "저 건물은 새로 지었네, 오늘 저녁 뭐 먹지 등 현실 생각",
        "val": "S"
      },
      "b": {
        "text": "내가 만약 투명인간이면… 으로 시작하는 끝없는 망상 여행",
        "val": "N"
      }
    },
    {
      "axis": "SN",
      "q": "친구가 \"나 요즘 새로운 일 해볼까 봐\"라고 할 때 내 첫 반응은?",
      "a": {
        "text": "오 무슨 일? 비용이나 시간은 어떻게 되는데?",
        "val": "S"
      },
      "b": {
        "text": "헐 완전 잘 어울려! 나중에 대박 나면 어떡해?",
        "val": "N"
      }
    },
    {
      "axis": "TF",
      "q": "친구가 \"나 오늘 너무 속상해서 탕진해 버렸어\"라고 말하면?",
      "a": {
        "text": "무슨 일 있었어? 얼마나 썼는데? 상황부터 파악한다",
        "val": "T"
      },
      "b": {
        "text": "헐 많이 힘들었구나ㅠㅠ 잘 샀어! 오늘 무슨 일 있었어?",
        "val": "F"
      }
    },
    {
      "axis": "TF",
      "q": "조별 과제나 팀 프로젝트에서 의견이 부딪힐 때 더 중요한 건?",
      "a": {
        "text": "감정 상하더라도 더 효율적이고 논리적인 쪽을 고르는 것",
        "val": "T"
      },
      "b": {
        "text": "다 같이 기분 상하지 않고 둥글게 합의점을 찾는 것",
        "val": "F"
      }
    },
    {
      "axis": "TF",
      "q": "내가 \"고마워!\"라는 말을 들었을 때 더 기분 좋은 칭찬은?",
      "a": {
        "text": "와, 너 덕분에 문제 진짜 깔끔하게 해결됐어!",
        "val": "T"
      },
      "b": {
        "text": "네가 내 마음 알아줘서 진짜 큰 위로가 됐어!",
        "val": "F"
      }
    },
    {
      "axis": "JP",
      "q": "친구들과 1박 2일 여행을 떠나기 전날 밤, 내 모습은?",
      "a": {
        "text": "체크리스트 보며 짐 싸기 끝! 시간표도 대충 머리에 있다",
        "val": "J"
      },
      "b": {
        "text": "내일 아침에 일어나서 대충 챙기지 뭐~ 일단 잔다",
        "val": "P"
      }
    },
    {
      "axis": "JP",
      "q": "가려던 카페가 갑자기 임시 휴무일 때 나는?",
      "a": {
        "text": "미리 알아둔 플랜 B 카페 리스트를 바로 꺼낸다",
        "val": "J"
      },
      "b": {
        "text": "오히려 좋아! 근처 골목 돌다 예쁜 데 들어가자",
        "val": "P"
      }
    },
    {
      "axis": "JP",
      "q": "책상이나 스마트폰 홈 화면을 정리하는 스타일은?",
      "a": {
        "text": "폴더별, 색깔별로 제자리에 있어야 마음이 편하다",
        "val": "J"
      },
      "b": {
        "text": "어디에 뭐가 있는지만 대충 알면 장땡! 자유로운 배치",
        "val": "P"
      }
    }
  ],
  "types": {
    "ENFP": {
      "name": "반짝이 솜사탕 강아지",
      "quote": "“오 이거 완전 재밌겠다! 같이 해볼래?”",
      "bg": "#FFE8EE",
      "body": "#FFD0B5",
      "belly": "#FFF6EE",
      "cheek": "#FF8FAB",
      "accent": "#FF7096",
      "shape": "puppy",
      "prop": "sparkle",
      "eyes": "sparkle",
      "mouth": "happy",
      "tags": [
        "#아이디어폭발",
        "#인간비타민",
        "#금방친해짐"
      ],
      "traits": [
        "호기심이 반짝반짝해서 하고 싶은 게 매일 새로 생겨요.",
        "사람들의 장점을 기가 막히게 찾아내고 분위기를 띄워요.",
        "시작은 빛의 속도지만 마무리는 가끔 내일의 나에게 맡겨요."
      ],
      "best": "INFJ",
      "worst": "ISTJ"
    },
    "ENFJ": {
      "name": "햇살 응원단 골든베어",
      "quote": "“네가 잘될 거라는 거 난 처음부터 알았지!”",
      "bg": "#FFF2CC",
      "body": "#FFE08A",
      "belly": "#FFF9E6",
      "cheek": "#FF8FA3",
      "accent": "#FF9F1C",
      "shape": "bear",
      "prop": "heart",
      "eyes": "sparkle",
      "mouth": "smile",
      "tags": [
        "#다정대장",
        "#눈치백단",
        "#모두의편"
      ],
      "traits": [
        "주변 사람이 기운 없어 보이면 그냥 지나치지 못해요.",
        "모임에서 자연스럽게 모두를 챙기는 따뜻한 리더예요.",
        "정작 내 속상한 마음은 티 안 내고 혼자 삼킬 때가 많아요."
      ],
      "best": "INFP",
      "worst": "ISTP"
    },
    "ENTP": {
      "name": "장난꾸러기 번개 여우",
      "quote": "“잠깐만, 반대로 생각하면 이것도 되잖아?”",
      "bg": "#E3F6FF",
      "body": "#FFB085",
      "belly": "#FFF6EE",
      "cheek": "#FF7B9C",
      "accent": "#4EA8DE",
      "shape": "fox",
      "prop": "bolt",
      "eyes": "wink",
      "mouth": "cat",
      "tags": [
        "#티키타카장인",
        "#뻔한거싫어",
        "#발명가"
      ],
      "traits": [
        "남들이 당연하게 여기는 것도 한 번씩 비틀어 보고 싶어요.",
        "말싸움이나 아이디어 회의에 들어가면 눈이 반짝여요.",
        "진지한 분위기에서도 장난기 한 스푼은 못 참는 편이에요."
      ],
      "best": "INFJ",
      "worst": "ISFJ"
    },
    "ENTJ": {
      "name": "작은 왕관 사자 대장",
      "quote": "“좋아, 목표 정했으니까 바로 실행하자!”",
      "bg": "#FFE5EC",
      "body": "#FFC46B",
      "belly": "#FFF6DC",
      "cheek": "#FF85A1",
      "accent": "#FF6B6B",
      "shape": "lion",
      "prop": "crown",
      "eyes": "sparkle",
      "mouth": "happy",
      "tags": [
        "#추진력만렙",
        "#목표달성",
        "#효율중독"
      ],
      "traits": [
        "어려운 문제가 보이면 오히려 승부욕이 불타올라요.",
        "계획이 척척 돌아갈 때 가장 큰 쾌감을 느껴요.",
        "차가워 보일 수 있지만 내 사람 챙기는 건 누구보다 확실해요."
      ],
      "best": "INTP",
      "worst": "ISFP"
    },
    "INFP": {
      "name": "구름 위 몽상가 토끼",
      "quote": "“저 구름 왠지 마시멜로 같지 않아…?”",
      "bg": "#F4E8FF",
      "body": "#FFFFFF",
      "belly": "#FFF5FA",
      "cheek": "#FFA8C5",
      "accent": "#B583FF",
      "shape": "bunny",
      "prop": "cloud",
      "eyes": "dreamy",
      "mouth": "cat",
      "tags": [
        "#감성충만",
        "#망상여행가",
        "#속마음부자"
      ],
      "traits": [
        "작은 노래나 하늘 색깔에도 혼자 깊은 감동을 받아요.",
        "겉으론 조용해 보여도 머릿속엔 우주 하나가 들어있어요.",
        "내 가치관이랑 안 맞는 일은 아무리 쉬워도 하기 싫어요."
      ],
      "best": "ENFJ",
      "worst": "ESTJ"
    },
    "INFJ": {
      "name": "별빛 산책 부엉이",
      "quote": "“말 안 해도 네 마음 대충 알 것 같아.”",
      "bg": "#E4F0FF",
      "body": "#B8C4FF",
      "belly": "#F6F7FF",
      "cheek": "#FFADCC",
      "accent": "#7B8CDE",
      "shape": "owl",
      "prop": "star",
      "eyes": "sparkle",
      "mouth": "smile",
      "tags": [
        "#통찰력요정",
        "#조용한다정함",
        "#완벽주의"
      ],
      "traits": [
        "사람의 말투나 표정만 봐도 속마음을 꽤 정확히 읽어요.",
        "겉으론 부드럽지만 속에는 단단한 나만의 기준이 있어요.",
        "혼자 조용히 생각 정리하는 밤 시간이 꼭 필요해요."
      ],
      "best": "ENFP",
      "worst": "ESTP"
    },
    "INTP": {
      "name": "새벽 연구실 아기 고양이",
      "quote": "“근데 왜 그게 그렇게 작동하는 거지?”",
      "bg": "#E5F7F3",
      "body": "#D9E2EC",
      "belly": "#FFFFFF",
      "cheek": "#FFA6B8",
      "accent": "#4CC9B0",
      "shape": "cat",
      "prop": "glasses",
      "eyes": "sleepy",
      "mouth": "cat",
      "tags": [
        "#궁금증해결사",
        "#게으른천재",
        "#혼자잘놈"
      ],
      "traits": [
        "관심 있는 주제 하나에 꽂히면 밤새 파고드는 탐구자예요.",
        "불필요한 감정 소모나 형식적인 인사치레가 제일 피곤해요.",
        "무심해 보여도 내가 좋아하는 사람한텐 은근 다정해요."
      ],
      "best": "ENTJ",
      "worst": "ESFJ"
    },
    "INTJ": {
      "name": "체스판 설계자 펭귄",
      "quote": "“이미 3수 앞까지 계산 끝냈어.”",
      "bg": "#EFE8FF",
      "body": "#8D99AE",
      "belly": "#FFFFFF",
      "cheek": "#FFA8B8",
      "accent": "#8367C7",
      "shape": "penguin",
      "prop": "ribbon",
      "eyes": "sparkle",
      "mouth": "tiny",
      "tags": [
        "#치밀한전략가",
        "#독립만세",
        "#팩트장인"
      ],
      "traits": [
        "무슨 일을 하든 전체 그림과 최단 경로를 먼저 그려요.",
        "혼자 조용히 목표를 이루는 데 엄청난 집중력을 발휘해요.",
        "괜히 감정적인 위로보다 현실적인 해결책을 줄 때가 많아요."
      ],
      "best": "ENFP",
      "worst": "ESFP"
    },
    "ESFP": {
      "name": "무대체질 딸기 햄스터",
      "quote": "“오늘 맛있는 거 먹고 사진 백 장 찍자!”",
      "bg": "#FFE6EC",
      "body": "#FFE0CC",
      "belly": "#FFF9F5",
      "cheek": "#FF6B9D",
      "accent": "#FF758F",
      "shape": "hamster",
      "prop": "strawberry",
      "eyes": "happy",
      "mouth": "happy",
      "tags": [
        "#오늘을살자",
        "#분위기메이커",
        "#리액션부자"
      ],
      "traits": [
        "지금 이 순간을 가장 신나게 즐기는 법을 누구보다 잘 알아요.",
        "맛있는 음식, 예쁜 풍경, 신나는 음악이 에너지를 채워줘요.",
        "고민이 생겨도 금방 털고 일어나는 긍정 에너지가 있어요."
      ],
      "best": "ISFJ",
      "worst": "INTJ"
    },
    "ESFJ": {
      "name": "따끈한 식빵 다람쥐",
      "quote": "“밥은 먹었어? 여기 간식 챙겨 왔지!”",
      "bg": "#FFF3D6",
      "body": "#F7B787",
      "belly": "#FFF6E8",
      "cheek": "#FF85A1",
      "accent": "#F4A261",
      "shape": "squirrel",
      "prop": "heart",
      "eyes": "sparkle",
      "mouth": "smile",
      "tags": [
        "#인간알람시계",
        "#배려왕",
        "#기억력천재"
      ],
      "traits": [
        "친구가 흘린 사소한 말까지 기억해서 챙겨주는 감동 요정이에요.",
        "모두가 불편하지 않게 분위기를 세심하게 살피는 편이에요.",
        "고맙다는 한마디를 들으면 하루 종일 힘이 나요."
      ],
      "best": "ISFP",
      "worst": "INTP"
    },
    "ESTP": {
      "name": "불꽃 질주 치즈 냥이",
      "quote": "“고민할 시간에 일단 해보면 답 나오지!”",
      "bg": "#FFF0DB",
      "body": "#FFBE76",
      "belly": "#FFF8EB",
      "cheek": "#FF7979",
      "accent": "#FF9F43",
      "shape": "cat",
      "prop": "bolt",
      "eyes": "wink",
      "mouth": "happy",
      "tags": [
        "#행동파",
        "#스릴러버",
        "#위기대처갑"
      ],
      "traits": [
        "앉아서 걱정하기보다 몸으로 부딪혀서 바로 해결해요.",
        "위기 상황이 와도 당황하지 않고 순발력으로 넘겨요.",
        "솔직하고 시원시원해서 주변에 팬이 많은 편이에요."
      ],
      "best": "ISTJ",
      "worst": "INFJ"
    },
    "ESTJ": {
      "name": "딱부러진 알람 비버",
      "quote": "“자, 일정표대로 차근차근 끝내자.”",
      "bg": "#E3F0FF",
      "body": "#D4A373",
      "belly": "#FEFAE0",
      "cheek": "#FF8FAB",
      "accent": "#5A9BD5",
      "shape": "bear",
      "prop": "ribbon",
      "eyes": "sparkle",
      "mouth": "tiny",
      "tags": [
        "#믿고맡김",
        "#시간엄수",
        "#현실감각"
      ],
      "traits": [
        "약속 시간, 마감 기한, 규칙을 지키는 걸 아주 중요하게 여겨요.",
        "어수선한 상황을 정리해서 질서를 세우는 데 재능이 있어요.",
        "말보다 행동과 결과로 신뢰를 보여주는 타입이에요."
      ],
      "best": "ISFP",
      "worst": "INFP"
    },
    "ISFP": {
      "name": "새싹 물감 개구리",
      "quote": "“그냥 내 느낌 가는 대로 쉬고 싶어…”",
      "bg": "#E2FCE9",
      "body": "#9BF6B0",
      "belly": "#F2FFF5",
      "cheek": "#FF9EBB",
      "accent": "#38B000",
      "shape": "frog",
      "prop": "sprout",
      "eyes": "sleepy",
      "mouth": "cat",
      "tags": [
        "#평화주의자",
        "#감각미학",
        "#침대일체"
      ],
      "traits": [
        "억지로 경쟁하기보다 내 페이스대로 여유롭게 사는 걸 좋아해요.",
        "색감, 음악, 향기 같은 작은 미적 취향이 확고해요.",
        "거절을 잘 못해서 혼자 속으로 끙끙 앓을 때도 있어요."
      ],
      "best": "ESFJ",
      "worst": "ENTJ"
    },
    "ISFJ": {
      "name": "포근한 모찌 유령",
      "quote": "“혹시 몰라서 우산 하나 더 챙겨 왔어.”",
      "bg": "#FFEAF4",
      "body": "#FFFFFF",
      "belly": "#FFF8FB",
      "cheek": "#FFA8C5",
      "accent": "#FF70A6",
      "shape": "ghost",
      "prop": "clover",
      "eyes": "dreamy",
      "mouth": "smile",
      "tags": [
        "#숨은천사",
        "#세심함끝판",
        "#안정지향"
      ],
      "traits": [
        "티 내지 않고 뒤에서 묵묵히 필요한 걸 챙겨두는 편이에요.",
        "익숙한 사람, 익숙한 루틴 속에서 가장 편안함을 느껴요.",
        "한번 맺은 인연은 오래오래 진심으로 소중히 여겨요."
      ],
      "best": "ESFP",
      "worst": "ENTP"
    },
    "ISTP": {
      "name": "쿨한 공구함 너구리",
      "quote": "“어, 그거? 5분이면 고칠 수 있는데.”",
      "bg": "#E8EEF5",
      "body": "#B0BEC5",
      "belly": "#F8FAFC",
      "cheek": "#FFA6B8",
      "accent": "#607D8B",
      "shape": "fox",
      "prop": "glasses",
      "eyes": "sleepy",
      "mouth": "tiny",
      "tags": [
        "#만능해결사",
        "#최소에너지",
        "#마이웨이"
      ],
      "traits": [
        "말은 적어도 손재주와 문제 해결력이 엄청나요.",
        "남 눈치 보지 않고 내가 하고 싶은 대로 쿨하게 움직여요.",
        "관심 없는 일엔 에너지 1도 안 쓰지만, 꽂히면 장인이 돼요."
      ],
      "best": "ESTJ",
      "worst": "ENFJ"
    },
    "ISTJ": {
      "name": "정리정돈 도토리 다람쥐",
      "quote": "“체크리스트 하나씩 지울 때가 제일 좋아.”",
      "bg": "#F3EFEA",
      "body": "#D9A074",
      "belly": "#FFF6EB",
      "cheek": "#FF9EBB",
      "accent": "#9C6644",
      "shape": "squirrel",
      "prop": "star",
      "eyes": "sparkle",
      "mouth": "tiny",
      "tags": [
        "#성실의아이콘",
        "#메모왕",
        "#단단한믿음"
      ],
      "traits": [
        "계획한 일은 끝까지 책임지고 해내는 믿음직한 사람이에요.",
        "갑작스러운 변수보다 미리 검증된 안전한 방법을 선호해요.",
        "겉으론 무뚝뚝해 보여도 맡은 일과 내 사람은 끝까지 지켜요."
      ],
      "best": "ESTP",
      "worst": "ENFP"
    }
  },
  "axes": {
    "E": "함께",
    "I": "혼자충전",
    "S": "현실",
    "N": "상상",
    "T": "논리",
    "F": "감성",
    "J": "계획",
    "P": "즉흥"
  },
  "palette": {
    "light": {
      "bg": "#FFF7FA",
      "bgDot": "#FFDCE8",
      "surface": "#FFFFFF",
      "surfaceSoft": "#FFF0F5",
      "border": "#F7D1DF",
      "text": "#463237",
      "textSub": "#947882",
      "accent": "#FF6B9D",
      "accentDark": "#E84D83",
      "accentSoft": "#FFE4EE",
      "butter": "#FFE382",
      "mint": "#7CE0C3",
      "lavender": "#C7B2FF",
      "shadow": "rgba(255, 107, 157, 0.14)"
    },
    "dark": {
      "bg": "#1D1821",
      "bgDot": "#312738",
      "surface": "#27202D",
      "surfaceSoft": "#33293A",
      "border": "#4A3B54",
      "text": "#FFF4F8",
      "textSub": "#C3AFBA",
      "accent": "#FF7FAD",
      "accentDark": "#E65D8F",
      "accentSoft": "#47283A",
      "butter": "#FFE382",
      "mint": "#7CE0C3",
      "lavender": "#C7B2FF",
      "shadow": "rgba(0, 0, 0, 0.4)"
    }
  }
};
