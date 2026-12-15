export interface ShadeOption {
  id: string;
  name: string;
  eng: string;
  hex: string;
  light: string;
  dark: string;
  tone: string;
  desc: string;
  rec: string;
  isNew?: boolean;
}

export const SHADES: ShadeOption[] = [
  {
    id: '13',
    name: '13 포슬린',
    eng: 'PORCELAIN',
    hex: '#F5DFD2',
    light: '#FBF0E9',
    dark: '#E7C9B8',
    tone: '맑고 화사한 쿨 핑크 아이보리',
    desc: '노란기 없이 피부를 가장 환하고 투명하게 밝혀주는 13호 포슬린 쉐이드.',
    rec: '13호 추천 · 맑은 쿨톤 베이스',
  },
  {
    id: '20',
    name: '20 바닐라',
    eng: 'VANILLA',
    hex: '#F2D5BE',
    light: '#FAE9DB',
    dark: '#E2BEA3',
    tone: '깨끗한 라이트 뉴트럴 바닐라',
    desc: '부담 없이 화사하면서도 자연스럽게 정돈되는 밝은 20호 바닐라 쉐이드.',
    rec: '20호 추천 · 밝은 21호 대안',
  },
  {
    id: '20.5',
    name: '20.5 피치우롱',
    eng: 'PEACH OOLONG',
    hex: '#F0CEBD',
    light: '#F8E3D8',
    dark: '#DFB6A2',
    tone: '밀키 핑크 베이지 (NEW COLOR)',
    desc: '은은한 피치 빛에 우롱티를 섞은 듯 노란기는 보정하고 혈색을 살려주는 밀키 핑크 베이지.',
    rec: '20.5호 추천 · 21호보다 반 톤 화사한 표현',
    isNew: true,
  },
  {
    id: '21',
    name: '21 아이보리',
    eng: 'IVORY',
    hex: '#EBC9AF',
    light: '#F6E0CE',
    dark: '#D9B193',
    tone: '정석 뉴트럴 아이보리',
    desc: '붉거나 노란 치우침 없이 누구에게나 자연스럽게 어우러지는 스탠다드 21호.',
    rec: '21호 추천 · 정석 뉴트럴 톤',
  },
  {
    id: '22',
    name: '22 페탈',
    eng: 'PETAL',
    hex: '#E6BFA8',
    light: '#F3D8C8',
    dark: '#D3A68D',
    tone: '차분한 로지 핑크 베이지',
    desc: '피부에 자연스러운 생기와 화사한 혈색을 더해주는 차분한 22호 핑크 베이지.',
    rec: '22호 추천 · 차분한 쿨·뉴트럴',
  },
  {
    id: '23',
    name: '23 베이지',
    eng: 'BEIGE',
    hex: '#DFB393',
    light: '#EFCFBA',
    dark: '#C99A77',
    tone: '건강하고 단정한 뉴트럴 베이지',
    desc: '들뜸 없이 피부 톤에 편안하게 녹아들어 매끈하게 정돈되는 23호 베이지.',
    rec: '23호 추천 · 차분한 미디엄 톤',
  },
  {
    id: '25',
    name: '25 탠',
    eng: 'TAN',
    hex: '#CFA07C',
    light: '#E3C0A5',
    dark: '#B88660',
    tone: '깊이 있는 웜 탠 베이지',
    desc: '건강하고 세련된 윤곽과 톤을 자연스럽게 살려주는 25호 탠 쉐이드.',
    rec: '25호 추천 · 건강한 웜 탠 톤',
  },
];

export type SkinBaseNumber = '13' | '20' | '21' | '22' | '23' | '25';
export type ToneGoal = 'brighter' | 'natural' | 'cool_peach';

export function recommendShade(base: SkinBaseNumber, goal: ToneGoal): { shadeId: string; reason: string } {
  if (base === '13') {
    return {
      shadeId: '13',
      reason: '맑고 투명한 13호 피부에는 노란기를 덜어낸 13 포슬린이 가장 깨끗하게 밀착됩니다.',
    };
  }
  if (base === '20') {
    if (goal === 'cool_peach' || goal === 'brighter') {
      return {
        shadeId: '20.5',
        reason: '20호 바닐라보다 한결 쿨한 채도감과 생기 있는 피치 베이지 표현을 원할 때 20.5 피치우롱을 추천합니다.',
      };
    }
    return {
      shadeId: '20',
      reason: '자연스럽고 맑은 20호 톤을 그대로 유지하고 싶다면 20 바닐라가 가장 안정적입니다.',
    };
  }
  if (base === '21') {
    if (goal === 'brighter' || goal === 'cool_peach') {
      return {
        shadeId: '20.5',
        reason: '21호 아이보리보다 반 톤 화사하면서 노란기를 보정해 주는 20.5 피치우롱이 최적입니다.',
      };
    }
    return {
      shadeId: '21',
      reason: '본래 피부와 경계 없이 자연스러운 결 커버를 원한다면 정석 뉴트럴 21 아이보리를 추천합니다.',
    };
  }
  if (base === '22') {
    if (goal === 'brighter') {
      return {
        shadeId: '20.5',
        reason: '22호 피부에 전체적으로 화사한 톤업과 맑은 혈색감을 원한다면 20.5 피치우롱이 잘 맞습니다.',
      };
    }
    return {
      shadeId: '22',
      reason: '차분하면서도 핑크 베이지 생기가 감도는 22 페탈이 본연의 톤과 자연스럽게 어우러집니다.',
    };
  }
  if (base === '23') {
    if (goal === 'brighter') {
      return {
        shadeId: '22',
        reason: '23호보다 살짝 화사하고 생기 있는 마무리를 원한다면 한 단계 밝은 22 페탈을 추천합니다.',
      };
    }
    return {
      shadeId: '23',
      reason: '들뜸 없이 차분하고 매끈한 피부 정돈을 원한다면 뉴트럴 23 베이지가 가장 자연스럽습니다.',
    };
  }
  return {
    shadeId: '25',
    reason: '건강하고 깊이감 있는 피부 톤에는 경계 지지 않는 25 탠을 추천합니다.',
  };
}

export type FinishModeKey = 'matte' | 'glow';
export type SkinTypeKey = 'dry' | 'combo' | 'oily';

export interface FinishModeData {
  code: string;
  title: string;
  puffName: string;
  puffDesc: string;
  prepName: string;
  prepDesc: string;
  guidePrefix: string;
  guideHighlight: string;
  guideSuffix: string;
}

export const FINISH_MODES: Record<FinishModeKey, FinishModeData> = {
  matte: {
    code: 'SILK MATTE FINISH',
    title: '탄탄하고 매끈한 실크매트 피니쉬 조합',
    puffName: 'NEW 실크 스킨 3중 레이어 퍼프',
    puffDesc: '텍스처의 광감을 컨트롤하고 탄탄하게 메이크업을 다지는 3중 레이어 구조 퍼프.',
    prepName: '본딩 프라이머',
    prepDesc: '더욱 매티파잉하고 흔들림 없는 모공·결 고정력을 원할 때 쿠션 전 단계에 추천합니다.',
    guidePrefix:
      '“퍼프 이외에도 실크 스킨 레이어 쿠션 사용 전 기초제품 또는 프렙제품을 조절하며 최종 피니쉬를 유연하게 조절해 보세요. 더욱 매티파잉한 피부표현은 ',
    guideHighlight: '본딩 프라이머',
    guideSuffix: '를 추천합니다.”',
  },
  glow: {
    code: 'GLOW LAYERING FINISH',
    title: '윤기를 레이어링한 글로우 피니쉬 조합',
    puffName: '비글로우 퍼프 호환 레이어링',
    puffDesc: '기존 비글로우 퍼프와 함께 사용하여 윤기를 레이어링한 듯 은은한 광감을 더합니다.',
    prepName: '워터 스플래시 선크림 세라마이드',
    prepDesc: '피부 속부터 맑고 촉촉한 수분 광감을 살리고 싶을 때 쿠션 전 단계에 추천합니다.',
    guidePrefix:
      '“퍼프 이외에도 실크 스킨 레이어 쿠션 사용 전 기초제품 또는 프렙제품을 조절하며 최종 피니쉬를 유연하게 조절해 보세요. 광감을 더욱 살리고 싶다면 ',
    guideHighlight: '워터 스플래시 선크림 세라마이드',
    guideSuffix: '를 추천합니다.”',
  },
};

export const SKIN_TYPE_RECIPES: Record<
  SkinTypeKey,
  {
    label: string;
    recommendedFinish: FinishModeKey;
    tip: string;
    touchCount: string;
  }
> = {
  dry: {
    label: '건성 · 속건조',
    recommendedFinish: 'glow',
    tip: '수분 크림 또는 워터 스플래시 선크림으로 얇게 보습막을 깔아준 뒤, 소량을 톡톡 레이어링하면 속건조 없이 매끈한 결광이 오래 유지됩니다.',
    touchCount: '퍼프 소량 취한 뒤 얇게 1~1.5 레이어',
  },
  combo: {
    label: '수부지 · 복합성',
    recommendedFinish: 'matte',
    tip: '유분이 올라오는 T존은 NEW 실크 스킨 퍼프로 꾹 눌러 밀착하고, 건조한 볼 부위는 잔량으로 쓸어 주듯 마무리하면 사계절 내내 균형 잡힌 피부 표현이 됩니다.',
    touchCount: 'T존 두드림 + 볼 결 방향 얇은 1레이어',
  },
  oily: {
    label: '지성 · 모공 고민',
    recommendedFinish: 'matte',
    tip: '모공 부위에 본딩 프라이머를 소량 바른 후 3중 레이어 퍼프로 촘촘히 두드려 주면 24시간 무너짐 없는 세미 매트 커버가 완성됩니다.',
    touchCount: '모공·나비존 집중 2회 초슬림 레이어링',
  },
};

export type LineupKey = 'silk' | 'plump' | 'velvet' | 'glow' | 'natural';

export interface LineupProduct {
  key: LineupKey;
  name: string;
  keyPoint: string;
  finish: string;
  coverageLevel: string;
  needTag: string;
  pos: { left: string; top: string };
  dotColor: string;
  imageUrl: string;
  isHero?: boolean;
}

export const LINEUP_PRODUCTS: LineupProduct[] = [
  {
    key: 'silk',
    name: '실크 스킨 레이어 쿠션',
    keyPoint: '통기성 평가시험 완료 · 결커버 실크 쿠션',
    finish: '세미 매트',
    coverageLevel: '미디엄-하이 결 커버',
    needTag: '통기·결커버',
    pos: { left: '58%', top: '60%' },
    dotColor: '#FFFFFF',
    imageUrl: `${import.meta.env.BASE_URL}assets/lineup/silk.png`,
    isHero: true,
  },
  {
    key: 'plump',
    name: '플럼프 스킨 커버 쿠션',
    keyPoint: '3주 탄력 개선 · 고커버 리프팅 쿠션',
    finish: '세미 글로우',
    coverageLevel: '하이 커버리지',
    needTag: '탄력·리프팅',
    pos: { left: '78%', top: '33%' },
    dotColor: '#D6DDE4',
    imageUrl: `${import.meta.env.BASE_URL}assets/lineup/plump.png`,
  },
  {
    key: 'velvet',
    name: '비벨벳 커버 쿠션',
    keyPoint: '100시간 지속 · 파워 커버 쿠션',
    finish: '매트',
    coverageLevel: '파워 하이 커버',
    needTag: '초고커버·매트',
    pos: { left: '79%', top: '76%' },
    dotColor: '#B65B5B',
    imageUrl: `${import.meta.env.BASE_URL}assets/lineup/velvet.png`,
  },
  {
    key: 'glow',
    name: '비글로우 볼륨 쿠션',
    keyPoint: '24시간 안티다크닝 · 볼륨 광채 쿠션',
    finish: '글로우',
    coverageLevel: '내추럴 미디엄',
    needTag: '볼륨 광채',
    pos: { left: '40%', top: '21%' },
    dotColor: '#F6E6DF',
    imageUrl: `${import.meta.env.BASE_URL}assets/lineup/glow.png`,
  },
  {
    key: 'natural',
    name: '비내추럴 쿠션',
    keyPoint: '타고난 듯 매끈한 반질결광 쿠션',
    finish: '세미 글로우',
    coverageLevel: '라이트 내추럴',
    needTag: '내추럴 결광',
    pos: { left: '20%', top: '35%' },
    dotColor: '#E8D7D1',
    imageUrl: `${import.meta.env.BASE_URL}assets/lineup/natural.png`,
  },
];
