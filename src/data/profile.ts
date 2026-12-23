export type Link = { label: string; href: string; external?: boolean };

export type Experience = {
  company: string;
  role: string;
  period: string;
  summary: string;
  sections: ExperienceSection[];
};

export type ExperienceSection = {
  title: string;
  bullets: string[];
  links?: Link[];
};

export const profile = {
  name: '이현호',
  englishName: 'Hyeonho Lee',
  title: 'Product Engineer',
  introduction:
    '선생님이 교재 문항으로 시험지를 만드는 쏠북 엑스퍼트의 메인 백엔드를 첫 출시부터 맡고 있습니다. 무엇을 만들지 정하는 단계부터 참여해, 출시한 뒤의 운영과 개선까지 이어 갑니다.',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/prayeo', external: true },
    { label: 'GitHub', href: 'https://github.com/ethznn', external: true },
    { label: 'Email', href: 'mailto:prxyeo@gmail.com' },
  ] satisfies Link[],
  howIWork: [
    {
      title: '필요하면 화면도 만듭니다',
      text: '교재 문항을 제품에 올리려면 검수가 먼저였습니다. 디자이너와 프론트엔드 없이 화면을 직접 기획하고 만들었습니다.',
    },
    {
      title: '다음 운영 주기까지 봅니다',
      text: '배포했다고 끝내지 않습니다. 정산을 고친 뒤에는 다음 달 저장 결과와 후속 집계까지 대조했습니다.',
    },
    {
      title: 'AI에는 반박을 맡깁니다',
      text: '제 판단이 틀렸는지 Claude Code에 근거와 함께 묻고, 결과는 테스트와 실제 데이터로 확인합니다.',
    },
  ],
  skills: [
    { label: '백엔드', items: ['TypeScript', 'NestJS', 'PostgreSQL', 'Redis'] },
    { label: '인프라', items: ['AWS ECS', 'Lambda', 'Terraform', 'GitHub Actions'] },
    { label: '이전 경험', items: ['Kotlin', 'Spring Boot', 'Ruby on Rails', 'Kubernetes'] },
  ],
};

export const experiences: Experience[] = [
  {
    company: '북아이피스',
    role: 'Software Engineer',
    period: '2023.08–현재',
    summary: "선생님이 교재 문항으로 시험지와 워크북을 만드는 '쏠북 엑스퍼트'의 메인 백엔드를 첫 출시부터 맡고 있습니다.",
    sections: [
      {
        title: '쏠북 엑스퍼트 출시와 확장',
        bullets: [
          '교재 문항을 골라 편집·저장하고 PDF로 만드는 백엔드 설계·구현',
          '시험지에서 시작해 단어장·본문 분석·워크북까지 제품 확장',
          '원본 PDF 위에서 문항을 고치는 검수 화면을 디자이너·프론트엔드 없이 직접 제작, 현재도 문항 공급에 사용',
        ],
        links: [{ label: '제품을 만든 과정', href: '/stories/content-production-platform/' }],
      },
      {
        title: '월구독 결제·정산',
        bullets: [
          '가입, 회차 결제, 이용권 지급, 환불, 정산의 규칙을 통합 설계하고 결제·정산 연동 구현',
          '결제 결과가 불확실하면 먼저 확인한 뒤 진행하는 절차로 결제 안정성 확보',
          '출시 후 첫 정산에서 예상 대상과 실제 대상의 전건 일치 확인',
        ],
        links: [{ label: '결제를 설계한 과정', href: '/stories/monthly-subscription-payment/' }],
      },
      {
        title: '월정산 배치 안정화',
        bullets: [
          '일부 오류가 전체 처리에 영향을 주던 배치를 부분 저장·재처리·알림 구조로 개선',
          '다음 달 마감과 후속 집계까지 확인, 개선 이후 모든 월정산을 실패 없이 마감',
        ],
        links: [{ label: '다음 마감까지 확인한 과정', href: '/stories/settlement-incident-closure/' }],
      },
      {
        title: '데이터 성능과 검색',
        bullets: [
          '자료 필터 조회 16.2초 → 79ms, 상품별 판매 집계 22.2초 → 0.65초 (운영 DB 표본 SQL 실행 시간)',
          '대량 수정 때 생기던 DB 잠금을 CDC 구조로 해결하고 실패 알림과 재처리 구현',
          '임베딩 모델을 비교·선정하고 pgvector로 유사 지문 검색 구현',
        ],
        links: [
          { label: '조회를 개선한 과정', href: '/stories/postgresql-query-optimization/' },
          { label: '동기화를 바꾼 과정', href: '/stories/event-data-sync-pipeline/' },
        ],
      },
      {
        title: '공통 배포 환경과 레거시 이전',
        bullets: [
          'Terraform으로 공통 ECS 환경을 만들고 가이드를 남겨 동료들도 담당 서비스를 직접 이전',
          '실제로 쓰이는 API만 추려 Express 레거시를 NestJS로 무중단 이전',
        ],
        links: [
          { label: '배포 환경을 모은 과정', href: '/stories/ecs-terraform-migration/' },
          { label: '레거시를 옮긴 과정', href: '/stories/legacy-backend-lifecycle/' },
        ],
      },
    ],
  },
  {
    company: 'Spacewalk',
    role: 'Software Engineer',
    period: '2018.01–2023.02',
    summary: '조건에 맞는 토지를 찾고 사업성을 분석하는 프롭테크 서비스의 백엔드를 개발하고 운영했습니다.',
    sections: [
      {
        title: '레거시 전환과 배포 자동화',
        bullets: [
          '동료들과 Rails API를 Kotlin·Spring Boot로 단계적 전환, 기존 동작과 변경 이력을 정리해 공유',
          'JMeter·nGrinder로 전환 전후를 비교하고 Kubernetes에 HPA·PDB 적용',
          'EC2에 직접 올리던 배포를 Docker·GitHub Actions로 자동화하고 다른 팀에 전파',
        ],
      },
      {
        title: '운영 문제 해결과 비동기 처리',
        bullets: [
          'SQS·Lambda 재시도 때문에 알림이 두 번 가던 문제를 New Relic으로 추적해 해결',
          '특정 Pod에서 반복되던 메모리 누수를 Elasticsearch 클라이언트 종료 처리로 해결',
          '오래 걸리는 건축 설계 요청을 Azure Queue로 분리하고 진행 상태·실패 알림 연결',
          '공공기관 내부망용 설치 이미지를 구성하고 현장 설치까지 담당',
        ],
      },
    ],
  },
];
