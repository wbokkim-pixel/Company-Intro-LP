export interface CompanyOverviewItem {
  label: string;
  value: string;
}

export interface CoreValue {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  practices: string[];
}

export interface BusinessArea {
  id: string;
  index: string;
  name: string;
  englishName: string;
  summary: string;
  inquiryCategory: string;
  scope: string[];
  strengths: string[];
  applications: string;
}

export type ProjectCategory = '전체' | '주택·재개발' | '건축·플랜트' | '토목·환경';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, '전체'>;
  client: string;
  location: string;
  period: string;
  scale: string;
  image: string;
  summary: string;
  overview: string;
  scope: string[];
  highlights: string[];
  relatedInquiryType: string;
}

export interface QualityPillar {
  index: string;
  category: string;
  title: string;
  standard: string;
  description: string;
  details: string[];
}

export type NoticeCategory = '전체' | '공지·협력사' | '수주 소식' | '경영·결산공고';

export interface NoticeItem {
  id: string;
  category: Exclude<NoticeCategory, '전체'>;
  title: string;
  date: string;
  department: string;
  summary: string;
  content: string[];
  referenceCode: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_yangwoo_architecture_1797338992702.jpg';

export const COMPANY_INFO = {
  nameKo: '양우종합건설',
  fullNameKo: '양우종합건설(주)',
  nameEn: 'YANGWOO ENG & CONSTRUCTION Co., Ltd',
  sloganKo: '도시와 사람, 삶을 잇는 건설 그 이상의 가치',
  sloganEn: 'Value Beyond Construction',
  subSloganKo: '고객과 함께 성장하는 양우종합건설',
  corePhilosophy: '정직한 시공 · 기술혁신 · 고객 신뢰',
  address: '경기도 의왕시 이미로 40 (인덕원IT밸리 B동 308호 ~ 312호)',
  postalCode: '16006',
  phone: '02-2021-0400',
  email: 'contact@ywconst.com',
  website: 'https://www.ywconst.com/',
  businessHours: '평일 09:00 ~ 18:00 (토·일·공휴일 휴무)',
  copyright: 'COPYRIGHT(C) 2010. YANGWOO ENG & CONSTRUCTION Co., Ltd ALL RIGHTS RESERVED.',
};

export const HERO_METRICS = [
  {
    value: '6대',
    label: '핵심 종합건설 사업분야',
    detail: '건축 · 토목 · 플랜트 · 주택 · 정비 · 해외',
  },
  {
    value: 'ISO 3종',
    label: '통합 품질·환경·안전 인증',
    detail: 'ISO 9001 · ISO 14001 · ISO 45001',
  },
  {
    value: '100%',
    label: '공정·원가·품질 투명관리',
    detail: '착공부터 사후관리까지 책임시공 체계',
  },
  {
    value: '공공·민간',
    label: '전국 다각화 수주 포트폴리오',
    detail: 'LH·지자체 공공공사 및 민간 산업·주택',
  },
];

export const COMPANY_OVERVIEW_TABLE: CompanyOverviewItem[] = [
  { label: '회사명', value: '양우종합건설 주식회사 (YANGWOO ENG & CONSTRUCTION Co., Ltd)' },
  { label: '기업 비전', value: '도시와 사람, 삶을 잇는 건설 그 이상의 가치 (Value Beyond Construction)' },
  { label: '핵심 가치', value: '정직한 시공, 기술혁신, 고객 신뢰' },
  { label: '6대 사업분야', value: '건축 · 토목 · 플랜트 · 주택 · 재개발&재건축 · 해외사업' },
  { label: '경영시스템', value: '품질경영(ISO 9001) · 환경경영(ISO 14001) · 안전보건경영(ISO 45001)' },
  { label: '본사 소재지', value: '경기도 의왕시 이미로 40 (인덕원IT밸리 B동 308호 ~ 312호)' },
  { label: '대표 연락처', value: '02-2021-0400  |  https://www.ywconst.com/' },
];

export const CORE_VALUES: CoreValue[] = [
  {
    index: '01',
    title: '정직한 시공',
    subtitle: 'Honest Construction',
    description:
      '보이지 않는 기초 구조물부터 최종 마감 공정까지 설계 기준과 시방 원칙을 철저히 준수하여, 시간이 지날수록 가치가 깊어지는 건축물을 완성합니다.',
    practices: [
      '공정별 단계 검측 및 자재 이력 실명제 운영',
      '무재해 현장 달성을 위한 선제적 안전보건 점검',
      '협력업체와의 공정거래 및 동반성장 파트너십',
    ],
  },
  {
    index: '02',
    title: '기술혁신',
    subtitle: 'Technological Innovation',
    description:
      '축적된 종합건설 시공 노하우에 스마트 공정관리와 친환경·고효율 공법을 결합하여 공기 단축, 원가 최적화, 구조 안정성을 동시에 확보합니다.',
    practices: [
      '공종 간 간섭 최소화 및 정밀 공정 스케줄링',
      '고성능 단열·층간소음 저감 등 주거 성능 고도화',
      '친환경 저탄소 자재 적용 및 현장 환경영향 저감',
    ],
  },
  {
    index: '03',
    title: '고객 신뢰',
    subtitle: 'Customer Trust',
    description:
      '발주처의 사업 목표와 입주민의 일상을 가장 먼저 생각합니다. 투명한 소통과 신속한 의사결정, 준공 이후까지 이어지는 책임 관리로 신뢰에 보답합니다.',
    practices: [
      '발주처 맞춤형 공정 보고 및 원스톱 기술 지원',
      '입주 전 사전점검 강화 및 신속한 하자 대응 체계',
      '약속된 공기와 품질을 지키는 책임 준공 문화',
    ],
  },
];

export const BUSINESS_AREAS: BusinessArea[] = [
  {
    id: 'architecture',
    index: '01',
    name: '건축',
    englishName: 'Architecture',
    summary: '업무·상업·교육·문화·물류 등 도시의 품격을 높이는 고기능 건축 공간을 구현합니다.',
    inquiryCategory: '건축·주택 시공 견적',
    scope: [
      '업무시설, 지식산업센터 및 복합상업시설 신축·리모델링',
      '공공청사, 교육·연구시설 및 의료·복지 건축물 시공',
      '대형 물류센터 및 친환경 스마트 빌딩 에너지 효율화 시공',
    ],
    strengths: [
      '발주처 용도와 공간 동선을 극대화하는 VE(가치공학) 설계 검토',
      '고품질 외장 커튼월·석재 마감 및 정밀 설비 통합 시공 역량',
      '복잡한 도심지 현장의 민원 최소화 및 무결점 공정 관리',
    ],
    applications: '오피스 빌딩 · 지식산업센터 · 공공청사 · 교육/의료시설 · 물류시설',
  },
  {
    id: 'civil',
    index: '02',
    name: '토목',
    englishName: 'Civil Engineering',
    summary: '도시계획도로, 교량, 단지조성 및 환경개선 인프라로 안전하고 쾌적한 국토를 연결합니다.',
    inquiryCategory: '토목·환경 공사 문의',
    scope: [
      '도시계획도로 개설, 확·포장 및 교통 기반시설 구축',
      '택지·산업단지 부지조성, 상하수도 및 우수 저류 인프라',
      '도시공원 산책로, 수변·생태 환경개선 및 재해예방 시설',
    ],
    strengths: [
      '지반 여건과 주변 도심 환경을 고려한 정밀 토공·옹벽 시공',
      '공공 발주처 기준에 부합하는 엄격한 품질시험 및 안전관리',
      '주민 보행 안전과 생태 복원을 아우르는 친환경 인프라 구현',
    ],
    applications: '도시계획도로 · 교량/터널 · 단지조성 · 공원 및 환경개선 인프라',
  },
  {
    id: 'plant',
    index: '03',
    name: '플랜트',
    englishName: 'Plant & Industrial',
    summary: '첨단 제조공장, 산업설비 및 환경·에너지 플랜트에 정밀 엔지니어링 역량을 집중합니다.',
    inquiryCategory: '플랜트·산업시설 시공',
    scope: [
      '첨단 제조공장, 클린룸 및 연구·생산 복합 산업시설 시공',
      '산업용 기계·배관·유틸리티 설비 및 수처리·환경 플랜트',
      '에너지 절감형 산업 인프라 및 노후 생산라인 증설·개보수',
    ],
    strengths: [
      '건축·토목·기계·전기 공종을 통합 제어하는 EPC 기반 협업 체계',
      '공장 가동 일정을 준수하는 고밀도 패스트트랙 공정 관리',
      '고하중 구조 안정성 및 산업안전보건법 준수 무재해 시공',
    ],
    applications: '제조플랜트 · R&D 생산시설 · 환경/수처리 설비 · 유틸리티 인프라',
  },
  {
    id: 'housing',
    index: '04',
    name: '주택',
    englishName: 'Housing',
    summary: '사람 중심의 설계와 세심한 마감 품질로 안심하고 머무를 수 있는 주거 단지를 짓습니다.',
    inquiryCategory: '건축·주택 시공 견적',
    scope: [
      '공공분양·공공임대 아파트 및 대단지 공동주택 건설공사',
      '민간 공동주택, 주상복합 및 주거형 오피스텔 시공',
      '단지 내 커뮤니티, 친환경 조경 및 스마트 홈 인프라 구축',
    ],
    strengths: [
      '세종 행정중심복합도시·시흥하중 등 공공주택 시공 실적 보유',
      '결로·누수·층간소음 등 입주민 체감 품질 집중 사전 관리',
      '생애주기 관점의 유지관리 편의성과 단지 쾌적성 극대화',
    ],
    applications: '공공주택 · 민간 아파트 · 주상복합 · 타운하우스 · 커뮤니티 공간',
  },
  {
    id: 'redevelopment',
    index: '05',
    name: '재개발&재건축',
    englishName: 'Urban Renewal',
    summary: '노후 도심에 새로운 활력을 불어넣고 조합원의 자산 가치를 높이는 정비사업 파트너입니다.',
    inquiryCategory: '재개발·재건축 사업 제안',
    scope: [
      '주택재개발·재건축 및 가로주택정비·소규모 재건축 사업',
      '지역주택조합 및 도심 복합개발 사업 타당성 검토·시공',
      '이주·철거 단계부터 인허가·착공·준공까지 전 과정 기술 지원',
    ],
    strengths: [
      '투명한 공사비 산정과 합리적 사업 조건 제시로 조합 신뢰 확보',
      '도심 밀집 구역 특성에 맞춘 저소음·저분진 정밀 철거 및 시공',
      '지역 랜드마크로 자리 잡는 특화 외관 및 공간 효율 평면 구현',
    ],
    applications: '재개발 · 재건축 · 가로주택정비 · 소규모 정비사업 · 도심 복합개발',
  },
  {
    id: 'overseas',
    index: '06',
    name: '해외사업',
    englishName: 'Overseas Projects',
    summary: '국내에서 검증된 종합건설 기술력과 사업관리 노하우를 글로벌 시장으로 확장합니다.',
    inquiryCategory: '기타 일반 문의',
    scope: [
      '해외 산업단지, 현지 진출 한국 기업 공장 및 물류 인프라 시공',
      '신흥국 도시개발, 주거·상업 복합시설 및 기반 인프라 협력',
      '글로벌 파트너사와의 컨소시엄 기반 기술·시공 관리(CM/PM)',
    ],
    strengths: [
      '현지 법규·기후·자재 수급 여건을 반영한 맞춤형 시공 엔지니어링',
      '국제 품질·안전 표준(ISO)에 기반한 표준화된 현장 관리 프로세스',
      '국내 협력 네트워크와 연계한 안정적 자재 조달 및 공기 준수',
    ],
    applications: '해외 생산기지 · 도시기반 인프라 · 복합 건축물 · 글로벌 파트너십',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sejong-5-2l3bl',
    title: '행정중심복합도시 5-2L3BL 아파트 건설공사',
    category: '주택·재개발',
    client: '한국토지주택공사(LH) 및 공공 발주처',
    location: '세종특별자치시 행정중심복합도시 5-2생활권 L3BL',
    period: '공공주택 공동주택 건설공사',
    scale: '대단지 공동주택 · 지하주차장 및 부대복리시설 일체',
    image: '/src/assets/images/project_sejong_apartment_1797338991837.jpg',
    summary:
      '행정중심복합도시 5-2생활권의 핵심 주거 벨트에 조성되는 고품격 공동주택 건설 프로젝트로, 정밀 골조 품질과 친환경 단지 조경을 구현했습니다.',
    overview:
      '세종시 5-2생활권 스마트시티 인접 주거단지에 건립되는 대규모 공공 공동주택 건설공사입니다. 보행자 중심의 지상에 차 없는 공원형 단지 배치, 고효율 단열 및 친환경 건축 기준을 충실히 반영하여 입주민의 주거 만족도와 장기 내구성을 높였습니다.',
    scope: [
      '공동주택 주동 골조 및 내·외장 정밀 마감공사',
      '광폭 지하주차장 및 지열·태양광 연계 친환경 설비 시공',
      '단지 중앙 녹지광장, 보행 산책로 및 주민 커뮤니티 시설 조성',
    ],
    highlights: [
      '공공주택 품질 기준을 상회하는 단계별 검측 및 하자 예방 프로세스 적용',
      '스마트 공정관리 기반의 공종 간 간섭 제로화 및 정시 공정 달성',
      '전 현장 안전보건경영(ISO 45001) 기준 준수를 통한 체계적 안전 관리',
    ],
    relatedInquiryType: '건축·주택 시공 견적',
  },
  {
    id: 'siheung-hajung-a2bl',
    title: '시흥하중 A-2BL 아파트 건설공사',
    category: '주택·재개발',
    client: '한국토지주택공사(LH) 등 공공주택 발주처',
    location: '경기도 시흥시 하중 공공주택지구 A-2BL',
    period: '공공주택지구 공동주택 건설공사',
    scale: '공동주택 주동 · 커뮤니티 및 근린생활·조경시설',
    image: '/src/assets/images/project_siheung_apartment_1797338994560.jpg',
    summary:
      '수도권 서남부 핵심 주거지인 시흥하중 공공주택지구 내 쾌적한 주거 환경과 실용적 공간 설계를 완성하는 공동주택 시공 프로젝트입니다.',
    overview:
      '경기도 시흥시 하중지구 A-2블록에 들어서는 공동주택 건설공사로, 인근 자연녹지와 조화를 이루는 열린 단지 경관과 에너지 절약형 주거 성능을 목표로 시공합니다. 입주자 관점의 동선 최적화와 결로·소음 저감 디테일을 세심하게 반영했습니다.',
    scope: [
      '공동주택 신축 본공사(토목·건축·기계·조경 통합 공정)',
      '생활밀착형 주민공동시설, 어린이 놀이터 및 보행광장 구축',
      '고성능 창호·단열재 및 에너지 절감형 주거 설비 시공',
    ],
    highlights: [
      '수도권 택지지구 동시 다발 공정 환경에서의 철저한 자재·물류 공정 통제',
      '입주민 체감 품질(방수·단열·소음·마감) 중심의 사전 품질점검 체계 운영',
      '지역사회 상생 및 친환경 저소음 현장 운영으로 인근 민원 최소화',
    ],
    relatedInquiryType: '건축·주택 시공 견적',
  },
  {
    id: 'jongigol-urban-road',
    title: '종이골 느티나무~제생병원 도시계획도로 개설공사',
    category: '토목·환경',
    client: '지방자치단체 공공 토목 발주처',
    location: '경기도 성남시 분당구 일원 (종이골~제생병원 구간)',
    period: '도시계획도로 개설 및 기반시설 정비공사',
    scale: '도심지 간선 연결도로 · 옹벽·배수·교통신호 및 보도 일체',
    image: '/src/assets/images/project_urban_road_1797338994782.jpg',
    summary:
      '지역 내 교통 병목 구간을 해소하고 의료·생활권 접근성을 획기적으로 개선한 도심지 도시계획도로 개설 토목 인프라 프로젝트입니다.',
    overview:
      '종이골 느티나무 일원에서 제생병원 인근까지 연결하는 핵심 도시계획도로 개설공사로, 기존 도심 주거지 및 의료기관 통행 흐름을 유지하면서도 안전하게 도로 선형과 보행 인프라를 확충한 고난도 도심 토목 사업입니다.',
    scope: [
      '도시계획도로 토공, 아스팔트 포장 및 보행자 전용 보도 신설',
      '지형 단차 극복을 위한 구조물(옹벽) 및 우수 배수 관로 정비',
      '가로등, 교통신호체계, 방호울타리 및 교통안전시설물 통합 설치',
    ],
    highlights: [
      '기존 통행 차량과 보행자 안전을 최우선으로 한 단계별 교통처리계획 수립',
      '지하 매설물 사전 정밀 탐사를 통한 무사고 굴착 및 관로 이설 시공',
      '우수 배수 성능 강화 및 내구성 높은 도로 포장 품질 확보',
    ],
    relatedInquiryType: '토목·환경 공사 문의',
  },
  {
    id: 'gajwa-park-improvement',
    title: '가좌공원 산책로 등 환경개선사업',
    category: '토목·환경',
    client: '지방자치단체 공원·녹지 공공 발주처',
    location: '인천광역시 서구 가좌공원 일원',
    period: '도시공원 산책로 정비 및 친환경 환경개선공사',
    scale: '공원 산책로 정비 · 목재 데크·휴게 파고라·식재 및 배수 개선',
    image: '/src/assets/images/project_gajwa_park_1797338994465.jpg',
    summary:
      '노후한 도시 근린공원의 보행로를 무장애 친환경 산책로로 재정비하고 주민 휴식·생태 공간을 확충한 도시 환경개선 사업입니다.',
    overview:
      '지역 주민의 일상 휴식처인 가좌공원의 노후 보행 동선과 배수 환경을 전면 개선하여 사계절 쾌적하고 안전한 생태공원으로 탈바꿈시킨 프로젝트입니다. 기존 수목을 최대한 보전하면서 자연 친화적 화강석·목재 데크 산책로와 휴게 시설을 조화롭게 배치했습니다.',
    scope: [
      '노후 산책로 전면 재포장(친환경 투수블록·화강석·목재 데크로드)',
      '그늘 파고라, 벤치, 운동·휴게 편의시설 및 야간 경관조명 정비',
      '기존 수목 보호, 사면 안정화, 우수 배수로 정비 및 초화류 보식',
    ],
    highlights: [
      '노약자·어린이도 안전하게 이용 가능한 무장애(Barrier-Free) 보행 동선 설계 반영',
      '공원 이용 시민의 불편을 최소화하는 구역별 분할 시공 및 청결 관리',
      '기존 생태 식생을 보존하는 저영향 친환경 공법 적용으로 높은 만족도 달성',
    ],
    relatedInquiryType: '토목·환경 공사 문의',
  },
  {
    id: 'industrial-plant-complex',
    title: '산업·복합건축 및 플랜트 시공 프로젝트',
    category: '건축·플랜트',
    client: '민간 제조기업 및 산업단지 입주 발주처',
    location: '수도권 및 전국 주요 국가·일반산업단지',
    period: '첨단 산업·복합건축 및 플랜트 통합 시공',
    scale: '생산동·R&D 업무동·유틸리티 플랜트 및 물류 인프라 일체',
    image: '/src/assets/images/project_industrial_plant_1797338996128.jpg',
    summary:
      '생산 효율성과 기업 브랜드 가치를 동시에 높이는 첨단 제조공장·R&D 업무 복합건축물 및 산업 플랜트 통합 시공 솔루션입니다.',
    overview:
      '고하중 생산 설비가 배치되는 제조 플랜트동과 임직원의 연구·업무 공간인 커튼월 오피스동을 유기적으로 결합한 산업·복합건축 프로젝트입니다. 발주처의 생산 라인 가동 목표 일정에 맞춰 건축·토목·기계·배관·전기 공정을 일원화하여 정밀 시공했습니다.',
    scope: [
      '고하중 철골·RC 복합구조 생산동 및 R&D 연구·업무동 신축',
      '공정용 유틸리티 배관, 공조·클린룸 설비 및 수처리 환경 플랜트 구축',
      '대형 화물차량 동선을 고려한 고내구성 바닥·물류 하역장 조성',
    ],
    highlights: [
      '건축과 플랜트 설비 간 사전 간섭 검토(VE)를 통한 재시공 제로화',
      '발주처 설비 반입·시운전 일정에 맞춘 정밀 마일스톤 공정 통제',
      '에너지 절감형 외피 단열과 고효율 설비 적용으로 운영비(OPEX) 절감',
    ],
    relatedInquiryType: '플랜트·산업시설 시공',
  },
];

export const QUALITY_PILLARS: QualityPillar[] = [
  {
    index: '01',
    category: '품질경영시스템',
    title: 'ISO 9001 기반 무결점 품질보증',
    standard: 'ISO 9001 Quality Management',
    description:
      '설계 검토 단계부터 자재 검수, 공종별 중간 검측, 준공 후 사후관리까지 국제 표준에 따른 체계적 품질 게이트를 운영합니다.',
    details: [
      '주요 구조·방수·마감 공정 체크리스트 기반 전수 검측',
      '본사 품질관리팀의 정기 현장 순회 진단 및 개선 피드백',
      '공인시험기관 연계 레미콘·철근·주요 자재 품질 성적 검증',
    ],
  },
  {
    index: '02',
    category: '안전보건 · 환경경영',
    title: 'ISO 45001 · 14001 무재해·친환경 현장',
    standard: 'ISO 45001 & ISO 14001',
    description:
      '근로자의 생명과 안전을 모든 경영 가치의 최우선에 두며, 소음·비산먼지·폐기물을 최소화하는 친환경 건설 현장을 실현합니다.',
    details: [
      '위험성 평가 기반 일일 TBM(작업 전 안전점검회의) 정착',
      '중대재해 예방을 위한 본사-현장 통합 안전보건 관리체계',
      '친환경 저탄소 자재 우선 채택 및 건설폐기물 적법 분리·재활용',
    ],
  },
  {
    index: '03',
    category: '시공 기술력 · 인증 및 수상',
    title: '공공·민간 검증 시공 역량과 책임 준공',
    standard: 'Comprehensive Construction Capability',
    description:
      '종합건설업 면허(토목건축공사업 등)와 다수의 공공·민간 우수 시공 경험을 바탕으로 발주처로부터 신뢰받는 시공 파트너로 인정받고 있습니다.',
    details: [
      'LH 및 지방자치단체 공공 주택·도로·환경공사 다수 수행',
      '공종 통합 VE(Value Engineering)를 통한 원가·공기 경쟁력 확보',
      '우수 협력업체 육성 및 상생 평가를 통한 안정적 시공 품질 유지',
    ],
  },
];

export const NOTICES: NoticeItem[] = [
  {
    id: 'notice-2026-partner',
    category: '공지·협력사',
    title: '2026년도 양우종합건설(주) 우수 협력업체 신규 등록 및 정기 갱신 모집 공고',
    date: '2026.11.18',
    department: '외주구매팀',
    referenceCode: 'YW-NOTICE-2026-11',
    summary:
      '양우종합건설과 함께 정직한 시공과 동반성장을 이끌어갈 전문건설·자재 분야 우수 협력업체를 모집 및 정기 갱신합니다.',
    content: [
      '양우종합건설 주식회사는 상호 신뢰와 투명한 공정거래를 바탕으로 동반성장할 우수 협력업체의 신규 등록 및 기존 등록업체 정기 갱신을 아래와 같이 실시합니다.',
      '1. 모집 분야: 건축공종(철근콘크리트, 창호, 방수, 내장, 조경 등), 토목공종(토공, 포장, 상하수도, 구조물), 기계·전기·소방설비 및 주요 건자재 납품 분야',
      '2. 지원 자격: 해당 공종 전문건설업 면허 보유 법인, 신용평가등급 기준 충족 업체, 최근 3년간 중대재해 미발생 및 시공 실적 보유 업체',
      '3. 접수 및 문의: 본 페이지 하단 온라인 상담 폼(문의 유형: 협력업체 등록·제휴) 또는 본사 대표전화(02-2021-0400)로 접수해 주시면 담당 부서에서 세부 제출서류 양식을 안내해 드립니다.',
    ],
  },
  {
    id: 'news-2026-sejong',
    category: '수주 소식',
    title: '행정중심복합도시 5-2L3BL 아파트 건설공사 수주 및 본격 공정 추진',
    date: '2026.10.24',
    department: '주택사업본부',
    referenceCode: 'YW-NEWS-2026-10',
    summary:
      '세종시 5-2생활권 핵심 주거단지인 행정중심복합도시 5-2L3BL 아파트 건설공사에 참여하여 고품질·무재해 책임시공을 전개하고 있습니다.',
    content: [
      '양우종합건설은 행정중심복합도시 5-2생활권 L3BL 아파트 건설공사에 참여하여 체계적인 공정 관리와 정밀 품질 시공을 본격 추진하고 있습니다.',
      '본 현장은 세종 스마트시티 인접 입지에 걸맞은 친환경 주거 성능과 입주민 중심의 공원형 단지 조성을 목표로 하고 있으며, 당사의 축적된 공공주택 시공 노하우를 집약하여 무결점 준공을 달성할 계획입니다.',
      '양우종합건설은 앞으로도 수도권 및 전국 주요 공공주택 지구에서 신뢰받는 시공 파트너로서의 역할을 더욱 공고히 해 나가겠습니다.',
    ],
  },
  {
    id: 'news-2026-siheung',
    category: '수주 소식',
    title: '시흥하중 A-2BL 아파트 건설공사 참여 및 품질·안전 강화 현장 운영',
    date: '2026.09.12',
    department: '주택사업본부',
    referenceCode: 'YW-NEWS-2026-09',
    summary:
      '경기도 시흥시 하중 공공주택지구 A-2BL 아파트 건설공사 현장에서 ISO 9001·45001 통합 기준에 따른 정밀 품질 및 안전 관리를 시행 중입니다.',
    content: [
      '양우종합건설이 수행하는 시흥하중 A-2BL 아파트 건설공사 현장은 수도권 서남부 주거 안정을 뒷받침하는 핵심 공공주택 사업입니다.',
      '현장 전 공종에 대해 사전 품질검측 프로세스와 일일 안전보건 점검을 강화하여 무재해 달성은 물론, 입주민이 체감할 수 있는 단열·방수·마감 완성도를 한층 끌어올리고 있습니다.',
    ],
  },
  {
    id: 'notice-2026-settlement',
    category: '경영·결산공고',
    title: '양우종합건설(주) 정기 결산공고 및 재무 건전성 안내',
    date: '2026.03.31',
    department: '경영지원본부',
    referenceCode: 'YW-FIN-2026-03',
    summary:
      '상법 및 관련 법령에 의거하여 당사 정기 주주총회 승인을 거친 재무상태표 및 정기 결산 주요 사항을 공고합니다.',
    content: [
      '양우종합건설 주식회사는 투명한 책임경영과 견실한 재무 구조를 바탕으로 발주처 및 협력업체 여러분의 신뢰에 부응하고 있습니다.',
      '정기 주주총회를 통해 승인된 당기 결산 재무제표 및 감사 보고 주요 사항은 본사 경영지원본부 및 공식 홈페이지 공고 절차를 통해 투명하게 공개하고 있습니다.',
      '앞으로도 안정적인 유동성 관리와 선별적 우량 수주를 통해 지속 가능한 성장 기반을 강화하겠습니다.',
    ],
  },
  {
    id: 'news-2026-gajwa',
    category: '수주 소식',
    title: '가좌공원 산책로 등 환경개선사업 및 도심 토목 인프라 시공 역량 확대',
    date: '2026.07.05',
    department: '토목사업본부',
    referenceCode: 'YW-NEWS-2026-07',
    summary:
      '가좌공원 산책로 환경개선사업과 종이골~제생병원 도시계획도로 개설 등 생활밀착형 도심 토목·환경 분야에서 우수한 시공 성과를 이어가고 있습니다.',
    content: [
      '양우종합건설 토목사업본부는 도시계획도로 개설공사와 근린공원 산책로 환경개선사업 등 시민의 일상과 맞닿은 공공 인프라 분야에서 정밀 시공 역량을 입증하고 있습니다.',
      '현장 주변 주민들의 보행 안전과 기존 생태 환경 보전을 최우선 원칙으로 삼아, 지자체 발주처와 지역 주민 모두가 만족하는 도시 인프라를 조성해 나가겠습니다.',
    ],
  },
  {
    id: 'notice-2026-safety',
    category: '공지·협력사',
    title: '전 현장 안전보건경영방침 선포 및 하절기·동절기 무재해 집중 점검 안내',
    date: '2026.06.02',
    department: '안전보건팀',
    referenceCode: 'YW-SAFE-2026-06',
    summary:
      '중대재해 제로(ZERO) 실현을 위한 양우종합건설 안전보건경영방침 및 계절별 현장 특별 안전점검 운영 기준을 안내합니다.',
    content: [
      '양우종합건설은 "안전은 타협할 수 없는 최우선 가치"라는 경영 원칙 아래 전 임직원 및 협력사 근로자가 안심하고 일할 수 있는 무재해 현장을 구축하고 있습니다.',
      '전 현장에서는 작업 전 위험성 평가(TBM), 고소·굴착·양중 작업 전담 감시자 배치, 혹서기·혹한기 근로자 건강 보호 조치를 상시 이행하며 본사 경영진의 정기 현장 안전점검을 실시하고 있습니다.',
    ],
  },
];

export const INQUIRY_CATEGORIES = [
  '건축·주택 시공 견적',
  '토목·환경 공사 문의',
  '플랜트·산업시설 시공',
  '재개발·재건축 사업 제안',
  '협력업체 등록·제휴',
  '기타 일반 문의',
] as const;

export const PRIVACY_POLICY_SECTIONS = [
  {
    title: '1. 개인정보의 수집 및 이용 목적',
    body: '양우종합건설(주)(이하 "회사")는 온라인 시공·견적 상담, 협력업체 등록 문의 및 대외 소통 요청에 대한 정확한 회신과 상담 이력 관리를 목적으로 최소한의 개인정보를 수집·이용합니다.',
  },
  {
    title: '2. 수집하는 개인정보 항목',
    body: '필수 항목: 회사명(또는 기관명), 담당자 성함, 연락처(전화번호), 이메일 주소, 문의 유형 및 상세 문의 내용. (본 웹페이지 내 온라인 상담은 사용자의 입력 확인 및 이메일 발송 연동을 지원하며, 별도의 불필요한 추적 정보를 수집하지 않습니다.)',
  },
  {
    title: '3. 개인정보의 보유 및 이용 기간',
    body: '수집된 문의 정보는 상담 및 업무 협의 목적 달성 후 지체 없이 파기하며, 관계 법령에 따라 보존이 필요한 경우 해당 법령에서 정한 기간 동안 안전하게 보관합니다.',
  },
  {
    title: '4. 개인정보의 제3자 제공 및 처리 위탁',
    body: '회사는 정보주체의 사전 동의 없이 개인정보를 외부에 제공하거나 공개하지 않습니다. 다만 법령에 특별한 규정이 있는 경우는 예외로 합니다.',
  },
  {
    title: '5. 정보주체의 권리 및 개인정보 보호 문의처',
    body: '이용자는 언제든지 개인정보 열람, 정정, 삭제 및 처리 정지를 요청할 수 있습니다. 개인정보 관련 문의는 양우종합건설(주) 경영지원본부(대표전화 02-2021-0400, 경기도 의왕시 이미로 40 인덕원IT밸리 B동 308호 ~ 312호)로 연락해 주시기 바랍니다.',
  },
];
