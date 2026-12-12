/* ══════════════════════════════════════════════
   ArenaChat — 다국어 번역 데이터
   lang.js
   ══════════════════════════════════════════════ */

const i18n = {
  ko: {
    /* ── 페이지 메타 ── */
    page_title: "Hillstone Arena AI Consulting — 글로벌 Top 3 컨설팅펌의 방법론을 적용한 AI 전략 컨설팅",

    /* ── 네비게이션 ── */
    nav_methodology:  "방법론",
    nav_process:      "진행 방식",
    nav_analysis:     "분석 역량",
    nav_report:       "보고서",
    nav_cases:        "활용 사례",
    nav_security:     "보안",

    /* ── 히어로 ── */
    hero_tagline_1:   "지금까지 경험해보지 못한",
    hero_tagline_2:   "최고의 AI 전략 컨설팅",
    hero_tagline_3:   "이 시작됩니다",
    hero_subtitle:    "글로벌 Top 3 컨설팅펌(McKinsey · BCG · Bain)의 핵심 방법론을 AI로 구현하여<br />기존 수천만 원 수준의 컨설팅 비용으로 얻을 수 있었던 독보적인 전략 인사이트를 제공합니다.",
    hero_cta_primary: "컨설팅 요청하기",
    hero_cta_ghost:   "어떻게 진행되나요?",
    hero_trust_badge: "AI 모델 학습 절대 미사용(Zero-Training) · 전 구간 암호화 보호 · 요청 시 즉시 영구 파기",
    stat_label_1:     "글로벌 Top 컨설팅펌 방법론",
    stat_label_2:     "핵심 분석 축 커버리지",
    stat_label_3:     "보고서 분석 섹션",

    /* ── 데스크톱 최적화 모달 ── */
    desktop_modal_badge:   "기기 최적화 안내",
    desktop_modal_title:   "본 서비스는 데스크톱(PC)에 최적화되어 있습니다",
    desktop_modal_desc:    "Hillstone Arena의 심층 AI 전략 컨설팅 및 보고서는 <strong>데스크톱(PC) 환경에 최적화</strong>되어 있습니다.<br />모바일 환경에서는 일부 분석 차트 열람 및 입력이 제한될 수 있으므로, 원활한 진단을 위해 가급적 PC 접속을 권장합니다.",
    desktop_modal_confirm: "계속 진행하기",
    desktop_modal_cancel:  "취소",

    /* ── 문제 제기 ── */
    problem_label:    "WHY HILLSTONE ARENA",
    problem_title:    "사업 결정 앞에서<br /><span class=\"gradient-text\">이런 고민</span>을 하고 계신가요?",
    problem_card1_title: "\"시장에 가능성이 있는 건 알겠는데, 어디서부터 시작해야 할지 모르겠습니다\"",
    problem_card1_desc:  "좋은 아이디어가 있지만 실행 가능성을 체계적으로 검증할 방법이 없어 감에 의존하게 됩니다.",
    problem_card2_title: "\"전문 컨설팅은 수천만 원이 넘고, 일반 자문은 너무 피상적입니다\"",
    problem_card2_desc:  "깊이 있는 분석이 필요하지만, 대형 컨설팅펌의 비용은 감당하기 어렵습니다.",
    problem_card3_title: "\"AI에게 물어봐도 일반 검색 결과에서 벗어나지 못하고, 매번 똑같은 답만 합니다\"",
    problem_card3_desc:  "단순 리서치나 데이터 검색 결과물이 아니라 검증된 진단 알고리즘을 통한 결과물이 필요합니다.",

    /* ── MBB 방법론 ── */
    mbb_label:        "GLOBAL CONSULTING FRAMEWORK",
    mbb_title:        "세계 최고 컨설팅펌의<br /><span class=\"gradient-text\">검증된 방법론</span>을 그대로 적용합니다",
    mbb_desc:         "50년 이상 글로벌 기업들의 전략적 의사결정을 이끌어 온<br />3대 컨설팅펌의 핵심 방법론을 AI로 구현하여 모든 비즈니스 검증에 적용합니다.",
    mck_tagline:      "가설 기반 문제 해결",
    mck_m1_title:     "MECE 분석",
    mck_m1_desc:      "상호 배타적이고 전체를 포괄하는 분류로 문제를 빠짐없이 분해합니다",
    mck_m2_title:     "가설 주도 접근",
    mck_m2_desc:      "핵심 가설을 먼저 세우고, 데이터와 근거로 체계적으로 검증합니다",
    mck_m3_title:     "피라미드 원칙",
    mck_m3_desc:      "결론을 먼저 제시하고 근거로 뒷받침하는 구조화된 커뮤니케이션",
    mck_m4_title:     "이슈 트리",
    mck_m4_desc:      "복잡한 문제를 검증 가능한 하위 질문으로 체계적으로 분해합니다",
    bcg_tagline:      "전략 프레임워크 설계",
    bcg_m1_title:     "맞춤 프레임워크 선택",
    bcg_m1_desc:      "사업 유형과 결정 상황에 따라 최적의 분석 프레임워크를 조합합니다",
    bcg_m2_title:     "경쟁 포지셔닝 분석",
    bcg_m2_desc:      "시장 내 경쟁 구조와 차별화 기회를 체계적으로 평가합니다",
    bcg_m3_title:     "성장 전략 수립",
    bcg_m3_desc:      "시장 매력도와 역량을 교차 분석하여 성장 경로를 설계합니다",
    bcg_m4_title:     "시나리오 플래닝",
    bcg_m4_desc:      "다양한 가정 하의 시나리오를 비교하여 최적 전략을 도출합니다",
    bain_tagline:     "실행 중심 권고",
    bain_m1_title:    "결과 지향적 권고",
    bain_m1_desc:     "분석에서 그치지 않고, 즉시 실행 가능한 구체적 행동 계획을 제시합니다",
    bain_m2_title:    "단위 경제학 분석",
    bain_m2_desc:     "매출·비용·마진을 단위별로 분해하여 수익 구조의 본질을 파악합니다",
    bain_m3_title:    "고객 중심 전략",
    bain_m3_desc:     "고객의 실제 행동과 구매 결정 과정을 기반으로 전략을 수립합니다",
    bain_m4_title:    "KPI와 중단 조건",
    bain_m4_desc:     "성과를 측정할 지표와 철수 기준을 명확히 설정합니다",
    localize_tagline: "국가별·사업별 맞춤 최적화",
    localize_desc:    "<strong>동일한 프레임워크라도 국가의 규제 환경, 시장 구조, 산업 특성에 따라 적용 방식이 달라야 합니다. Hillstone Partners의 지난 10여년간 1,000개 이상의 국내 기업 컨설팅 데이터를 바탕으로 대한민국의 법률·규제·시장 상황에 맞게 커스터마이즈된 분석을 제공합니다.</strong>",

    /* ── 진행 방식 ── */
    process_label:    "HOW IT WORKS",
    process_title:    "대화에서 시작하여<br /><span class=\"gradient-text\">전략 보고서</span>로 완성됩니다",
    process_desc:     "복잡한 사업 분석을 6단계의 체계적인 과정으로 진행합니다.<br />각 단계에서 확보된 정보와 근거가 다음 단계의 분석을 더 정확하게 만듭니다.",
    step1_badge:      "약 10분",
    step1_title:      "사업에 대해 이야기해 주세요",
    step1_desc:       "기본 질문 4개을 통해 사업의 전체 그림을 파악합니다. 어떤 문제를 해결하려는지, 누구를 위한 것인지, 어떤 환경에서 운영되는지 — 사업을 이해하기 위한 가장 중요한 정보부터 하나씩 여쭤봅니다.",
    step1_chip1: "사업 목적과 해결할 문제", step1_chip2: "제품·서비스의 핵심",
    step1_chip3: "목표 고객",              step1_chip4: "시장과 지역 범위",
    step1_chip5: "현재 진행 단계",          step1_chip6: "수익 구조",
    step1_chip7: "보유 자원과 제약",         step1_chip8: "성공 기준과 위험 요소",
    step2_badge:  "자동 수행",
    step2_title:  "사업 유형에 맞는 분석 구조를 설계합니다",
    step2_desc:   "답변을 바탕으로 사업의 유형과 핵심 쟁점을 파악하고, 가장 적합한 분석 프레임워크를 선택합니다. 신시장 진출, 신규 서비스, 수익성 개선, 규제 고위험 사업 등 사업의 성격에 따라 분석의 초점과 구조가 달라집니다.",
    fw1: "시장·고객·경쟁 구조", fw2: "수익·비용·단위 경제학",
    fw3: "규제·법률·운영 통제", fw4: "기술·자원·실행 역량",
    step3_badge:  "자동 수행",
    step3_title:  "검증이 필요한 핵심 가설을 수립합니다",
    step3_desc:   "분석 구조를 바탕으로, 사업 성공에 가장 큰 영향을 미치는 핵심 가설을 도출합니다. 각 가설에는 <strong>\"어떤 조건이 확인되면 이 가설이 틀렸다고 판단할 수 있는지\"</strong>까지 명확하게 정의합니다. 이를 통해 분석이 원하는 결론으로 치우치지 않도록 합니다.",
    hypo_label:   "핵심 가설 예시",
    hypo_text:    "\"직접 자금 수탁을 배제한 정보 제공 모델이 초기 출시 방식으로 더 적합하다\"",
    hypo_tag1:    "검증 대상",
    hypo_tag2:    "반증 조건 포함",
    step4_badge:  "자동 수행",
    step4_title:  "관련 시장, 규제, 경쟁 정보를 직접 조사합니다",
    step4_desc:   "가설을 검증하기 위해 필요한 외부 정보를 직접 조사합니다. 법령·규제기관 자료, 기업 공시, 산업 통계, 시장 보고서 등 <strong>신뢰할 수 있는 출처</strong>를 우선하며, 모든 조사 결과에 출처와 기준일을 기록합니다.",
    src1_label: "법령·규제기관·정부 데이터", src1_tier: "최우선",
    src2_label: "기업 공시·공식 통계",       src2_tier: "높음",
    src3_label: "학술 논문·산업 협회",        src3_tier: "보통",
    src4_label: "신뢰도 높은 조사기관·언론",   src4_tier: "참고",
    step5_badge:  "약 5~10분",
    step5_title:  "꼭 필요한 것만 추가로 확인합니다",
    step5_desc:   "조사 결과를 반영하여, 아직 확인되지 않은 핵심 쟁점에 대해서만 추가 질문을 드립니다. 외부에서 확인 가능한 정보는 직접 조사하고, <strong>사업 당사자만 알 수 있는 정보만</strong> 여쭤봅니다. 각 질문에는 왜 이 정보가 필요한지 함께 안내합니다.",
    ff1: "한 번에 하나씩, 구체적인 질문",
    ff2: "\"모름\" 또는 \"자료 없음\" 선택 가능",
    ff3: "질문 이유와 맥락을 함께 안내",
    ff4: "이전 답변 수정 언제든 가능",
    step6_badge:  "최종 결과",
    step6_title:  "전략 컨설팅 보고서가 완성됩니다",
    step6_desc:   "충분한 근거가 확보되면, 보고서 준비 상태를 확인한 뒤 최종 컨설팅 보고서를 생성합니다. 미확인 사항이 남아 있더라도 이를 명확하게 표시하여, 보고서의 결론이 어디까지 확인된 것이고 어디부터가 가정인지 투명하게 전달합니다.",

    /* ── 분석 역량 ── */
    analysis_label: "ANALYSIS CAPABILITIES",
    analysis_title: "사업의 <span class=\"gradient-text\">모든 측면</span>을<br />빠짐없이 분석합니다",
    analysis_desc:  "어떤 분석 프레임워크를 사용하든, 아래 10가지 핵심 분석 축을 기준으로<br />누락된 관점이 없는지 체계적으로 점검합니다.",
    axis1_title: "고객 수요",   axis1_desc: "목표 고객이 실제로 이 서비스를 필요로 하는가, 지불 의사가 있는가",
    axis2_title: "가치 제안",   axis2_desc: "경쟁 대안 대비 고객에게 제공하는 차별화된 가치는 무엇인가",
    axis3_title: "시장 경쟁",   axis3_desc: "현재 시장 구조, 경쟁 강도, 진입 장벽은 어떠한가",
    axis4_title: "수익 경제성", axis4_desc: "수익 모델은 지속 가능한가, 단위 경제학이 성립하는가",
    axis5_title: "운영 역량",   axis5_desc: "서비스를 안정적으로 제공할 운영 체계와 프로세스가 준비되어 있는가",
    axis6_title: "기술·데이터", axis6_desc: "필요한 기술 역량과 데이터 인프라가 확보 가능한가",
    axis7_title: "법률·규제",   axis7_desc: "관련 법규, 인허가, 규제 요건을 충족할 수 있는가",
    axis8_title: "실행 자원",   axis8_desc: "인력, 예산, 파트너십 등 실행에 필요한 자원이 충분한가",
    axis9_title: "위험·의존성", axis9_desc: "사업 실패를 유발할 수 있는 핵심 위험과 외부 의존 요소는 무엇인가",
    axis10_title: "성공 지표",  axis10_desc: "성공과 실패를 판단할 명확한 기준과 측정 방법이 있는가",

    /* ── 보고서 ── */
    report_label: "CONSULTING REPORT",
    report_title: "결론부터 시작하고<br /><span class=\"gradient-text\">근거로 뒷받침</span>하는<br />보고서",
    report_philosophy: "Hillstone Arena의 보고서는 McKinsey의 <strong>피라미드 구조 방식</strong>으로 작성됩니다. 가장 중요한 결론을 먼저 제시하고, 그 결론을 지지하는 근거를 단계적으로 펼칩니다. 모든 근거에는 출처가 명시되며, 확인된 사실과 전략적 추론을 명확히 구분합니다.",
    pyramid_l1:  "핵심 결론",
    pyramid_l2:  "독립된 3대 근거",
    pyramid_l3:  "사실 · 외부 근거 · 데이터 · 계산",
    rc01_title: "핵심 결론",          rc01_desc: "지금 내려야 할 가장 중요한 판단 한 문장",
    rc02_title: "상황·복잡성·핵심 질문·권고", rc02_desc: "현재 상황, 왜 어려운지, 무엇을 결정해야 하는지, 어떻게 하면 되는지",
    rc03_title: "핵심 권고안",        rc03_desc: "최종 결론에 따른 구체적이고 실행 가능한 전략 권고",
    rc04_title: "시장·고객·경쟁 분석", rc04_desc: "검증된 데이터 기반의 시장 환경과 기회 분석",
    rc05_title: "수익 구조와 실행 가능성", rc05_desc: "수익 모델의 지속 가능성과 경제성 검증",
    rc06_title: "위험 분석",          rc06_desc: "법률, 규제, 운영, 기술 측면의 잠재적 위험 요소",
    rc07_title: "검증된 가설과 반박된 가설", rc07_desc: "어떤 가정이 확인되었고, 어떤 가정이 틀렸는지",
    rc08_title: "30·60·90일 실행 계획", rc08_desc: "즉시 실행할 수 있는 단계별 행동 계획과 중단 조건",
    rc09_title: "미확인 사항과 제한사항", rc09_desc: "무엇이 아직 확인되지 않았는지 투명하게 공개",
    rc10_title: "출처 및 근거 부록",   rc10_desc: "모든 분석의 근거가 된 자료와 출처 목록",

    /* ── 활용 사례 ── */
    cases_label: "USE CASES",
    cases_title: "다양한 사업에<br /><span class=\"gradient-text\">맞춤 분석</span>을 제공합니다",
    case1_tag: "신시장 진출", case1_title: "해외 시장 진출을 검토 중인 사업",
    case1_desc: "새로운 국가나 지역에 진출할 때 필요한 시장 구조, 규제 환경, 경쟁 상황, 현지 고객 수요를 체계적으로 분석합니다.",
    case1_f1: "시장·고객·경쟁", case1_f2: "규제·인허가", case1_f3: "현지화 전략",
    case2_tag: "신규 서비스", case2_title: "새로운 제품이나 서비스를 준비 중인 사업",
    case2_desc: "아이디어 단계부터 출시까지, 고객 문제의 실재성, 시장 규모, 대체재와의 차별점, 수익 모델의 지속 가능성을 검증합니다.",
    case2_f1: "고객 문제 검증", case2_f2: "시장 규모", case2_f3: "수익 모델",
    case3_tag: "수익성 개선", case3_title: "매출은 있지만 수익성이 낮은 사업",
    case3_desc: "수익과 비용의 구조를 분해하고, 객단가·고정비·변동비·회전율 등 핵심 레버를 찾아 개선 가능성을 분석합니다.",
    case3_f1: "원가 구조 분석", case3_f2: "단위 경제학", case3_f3: "가격 전략",
    case4_tag: "규제 고위험", case4_title: "금융, 가상자산, 의료 등 규제가 중요한 사업",
    case4_desc: "관련 법령, 규제기관 요건, 인허가 절차, 금지 행위를 우선 파악하고, 합법적으로 사업을 운영할 수 있는 구조를 분석합니다.",
    case4_f1: "규제 분석", case4_f2: "인허가 요건", case4_f3: "운영 통제",
    case5_tag: "투자·M&A", case5_title: "투자 유치 및 인수합병을 준비 중인 사업",
    case5_desc: "기업 가치 평가(밸류에이션) 리스크, 재무·비재무적 실사 관점, 피투자사/대상 기업의 성장 동력과 구조적 위협 요소를 검증합니다.",
    case5_f1: "밸류에이션 검증", case5_f2: "실사 관점", case5_f3: "M&A 시너지",
    case6_tag: "사업 피벗", case6_title: "기존 사업 모델 재편 및 피벗을 고민 중인 사업",
    case6_desc: "기존 자원과 핵심 역량을 바탕으로 새로운 성장 엔진을 발굴하고, 시행착오와 리스크를 최소화하는 단계별 사업 전환 전략을 분석합니다.",
    case6_f1: "역량 재배치", case6_f2: "신성장 동력", case6_f3: "리스크 최소화",

    /* ── 보안 및 아이디어 기밀 보호 ── */
    sec_label:    "SECURITY &amp; CONFIDENTIALITY",
    sec_title:    "대표님의 미공개 사업 아이디어,<br /><span class=\"gradient-text\">오직 대표님만의 기밀</span>로 남습니다",
    sec_desc:     "창업 아이템과 원가·수익 구조를 외부에 입력하는 것이 조심스러우신가요?<br />힐스톤은 데이터 무학습 격리와 암호화 설계를 통해 입력하신 모든 사업 정보의 기밀성과 독점적 권리를 철저히 보호합니다.",
    sec_c1_badge: "01 · ZERO TRAINING",
    sec_c1_title: "AI 모델 학습 절대 미사용",
    sec_c1_desc:  "입력하신 사업 아이템, 원가, 전략 데이터는 외부 공개 AI 모델의 학습 데이터로 절대 사용되지 않습니다. 다른 사용자의 분석이나 추천 결과에 대표님의 아이디어가 노출될 가능성을 원천 차단합니다.",
    sec_c2_badge: "02 · ENCRYPTION &amp; ANONYMIZED SEARCH",
    sec_c2_title: "전 구간 암호화 및 익명 리서치",
    sec_c2_desc:  "모든 데이터는 전송 구간(SSL/TLS)과 저장 시 암호화로 보호됩니다. 실시간 시장·경쟁사 조사를 수행할 때도 고유 상호와 민감 수치를 제외한 일반 산업 키워드로만 안전하게 검색합니다.",
    sec_c3_badge: "03 · STRICT ISOLATION &amp; IP RIGHTS",
    sec_c3_title: "내부 열람 차단 및 권리 100% 귀속",
    sec_c3_desc:  "계정별 접근 통제(RLS)로 타인 및 운영진의 임의 열람을 차단하며, 오직 고객의 기술지원 요청 시에만 제한적으로 확인합니다. 입력한 아이디어와 생성된 보고서의 모든 지식재산권은 100% 고객에게 귀속됩니다.",
    sec_c4_badge: "04 · DATA SOVEREIGNTY &amp; PURGE",
    sec_c4_title: "즉시 영구 파기 및 보관 통제",
    sec_c4_desc:  "보고서 PDF를 내려받은 뒤 서버에 기록을 남기고 싶지 않다면 언제든 삭제·영구 파기를 요청 및 실행할 수 있습니다. 파기 시 입력한 답변과 분석 데이터는 복구 불가능한 방식으로 완전 삭제됩니다.",
    sec_faq1_q:   "Q. 아직 공개되지 않은 창업 아이디어인데, 입력한 내용이 AI에 학습되어 다른 사람에게 노출되지 않나요?",
    sec_faq1_a:   "절대 노출되지 않습니다. 힐스톤은 입력 데이터를 모델 재학습에 사용하지 않는 기업 전용 보안 API(Zero-Training Policy)만을 사용하며, 사용자 간 데이터는 완전히 격리되어 처리됩니다. 대표님이 입력하신 아이디어가 타인의 보고서나 외부 AI 답변에 활용되지 않습니다.",
    sec_faq2_q:   "Q. 힐스톤 내부 직원이나 운영진이 제 사업계획 내용을 임의로 볼 수 있나요?",
    sec_faq2_a:   "계정별 행 단위 격리(RLS) 및 최소 권한 원칙에 따라 타인과 내부 직원의 임의 열람은 엄격히 제한됩니다. 오직 고객 본인이 오류 복구 등 기술지원을 위해 명시적으로 요청·동의한 경우에 한해서만 제한적으로 점검이 이루어집니다.",
    sec_faq3_q:   "Q. 컨설팅 보고서를 받은 뒤 서버에서 제 사업 정보를 완전히 지울 수 있나요?",
    sec_faq3_a:   "네. 완성된 보고서를 PDF로 저장하신 뒤 세션 삭제 또는 파기 요청을 진행하시면 입력하신 질문 답변과 분석 데이터는 복구 불가능한 방법으로 지체 없이 영구 삭제됩니다.",
    sec_faq4_q:   "Q. 입력한 사업 구상과 생성된 전략 보고서의 지식재산권은 누구에게 있나요?",
    sec_faq4_a:   "100% 대표님(이용자)에게 있습니다. 힐스톤은 고객이 입력한 모든 사업 정보와 최종 생성된 보고서에 대해 어떠한 권리도 주장하지 않으며, 외부 제3자에게 데이터를 판매하거나 공유하지 않습니다.",

    /* ── CTA ── */
    cta_title:    "사업의 핵심 질문에 대한<br /><span class=\"gradient-text\">구조화된 답</span>을 받아보세요",
    cta_desc:     "기본 4개 포함 최대 28개 항목을 확인하고, 답변에 따라 추가 검증 질문이 이어집니다.",
    cta_btn:      "컨설팅 요청하기",
    disclaimer_title: "알려 드립니다",
    disclaimer_desc:  "Hillstone Arena AI 컨설팅은 의사결정에 도움을 드리는 분석 보조 도구입니다. 법률, 의료, 투자 영역의 확정적인 전문 자문을 대체하지 않으며, 중요한 결정에는 반드시 해당 분야 전문가의 검토를 받으시기를 권합니다.",

    /* ── 푸터 ── */
    footer_tagline:     "데이터 기반 전략 컨설팅",
    footer_service:     "서비스",
    footer_support:     "지원",
    footer_process:     "진행 방식",
    footer_analysis:    "분석 역량",
    footer_report:      "보고서",
    footer_cases:       "활용 사례",
    footer_security:    "보안 및 기밀 보호",
    footer_faq:         "자주 묻는 질문",
    footer_terms:       "이용 약관",
    footer_privacy:     "개인정보 처리방침",
    footer_contact:     "문의하기",
    footer_copyright:   "© 2026 Hillstone. All rights reserved.",
  },

  en: {
    /* ── 페이지 메타 ── */
    page_title: "Hillstone Arena AI Consulting — AI-Powered Strategy Consulting with Global Top 3 Methodology",

    /* ── 네비게이션 ── */
    nav_methodology:  "Methodology",
    nav_process:      "How It Works",
    nav_analysis:     "Analysis",
    nav_report:       "Report",
    nav_cases:        "Use Cases",
    nav_security:     "Security",

    /* ── 히어로 ── */
    hero_tagline_1:   "Experience the",
    hero_tagline_2:   "Premier Strategy Consulting",
    hero_tagline_3:   "you've never seen before",
    hero_subtitle:    "We implement the core methodologies of the Global Top 3 consulting firms (McKinsey · BCG · Bain) through AI,<br />delivering the unparalleled strategic insights once reserved for multi-million dollar engagements.",
    hero_cta_primary: "Request Consulting",
    hero_cta_ghost:   "How does it work?",
    hero_trust_badge: "Zero Model Training · End-to-End Encryption · Instant Permanent Purge on Request",
    stat_label_1:     "Global Top Consulting Firm Methodologies",
    stat_label_2:     "Core Analysis Dimensions",
    stat_label_3:     "Report Analysis Sections",

    /* ── 데스크톱 최적화 모달 ── */
    desktop_modal_badge:   "Device Optimization Notice",
    desktop_modal_title:   "Optimized for Desktop (PC) Use",
    desktop_modal_desc:    "Hillstone Arena's comprehensive strategic consulting and reports are <strong>optimized for desktop (PC) environments</strong>.<br />Certain analytical charts, data entry, and dashboards may be limited on mobile devices. For the best diagnosis experience, we strongly recommend accessing via desktop.",
    desktop_modal_confirm: "Continue to Consulting",
    desktop_modal_cancel:  "Cancel",

    /* ── 문제 제기 ── */
    problem_label:    "WHY HILLSTONE ARENA",
    problem_title:    "Do you face these challenges<br />before <span class=\"gradient-text\">major business decisions?</span>",
    problem_card1_title: "\"I can see the market potential, but I don't know where to start\"",
    problem_card1_desc:  "You have a great idea but no systematic way to validate its feasibility, so you end up relying on gut feeling.",
    problem_card2_title: "\"Professional consulting costs tens of millions, and general advice is too superficial\"",
    problem_card2_desc:  "You need in-depth analysis, but the cost of top-tier consulting firms is simply out of reach.",
    problem_card3_title: "\"Even AI gives me nothing beyond generic search results—always the same answers\"",
    problem_card3_desc:  "You need results from a proven diagnostic algorithm, not just simple research or data searches.",

    /* ── MBB 방법론 ── */
    mbb_label:        "GLOBAL CONSULTING FRAMEWORK",
    mbb_title:        "We apply the <span class=\"gradient-text\">proven methodologies</span><br />of the world's top consulting firms",
    mbb_desc:         "For over 50 years, these three firms have guided the strategic decisions of global enterprises.<br />We implement their core methodologies through AI and apply them to every business validation.",
    mck_tagline:      "Hypothesis-Driven Problem Solving",
    mck_m1_title:     "MECE Analysis",
    mck_m1_desc:      "Decompose problems completely using mutually exclusive and collectively exhaustive categories",
    mck_m2_title:     "Hypothesis-Led Approach",
    mck_m2_desc:      "Form core hypotheses first, then systematically validate them with data and evidence",
    mck_m3_title:     "Pyramid Principle",
    mck_m3_desc:      "Structured communication that leads with conclusions and supports them with evidence",
    mck_m4_title:     "Issue Tree",
    mck_m4_desc:      "Systematically break down complex problems into verifiable sub-questions",
    bcg_tagline:      "Strategic Framework Design",
    bcg_m1_title:     "Custom Framework Selection",
    bcg_m1_desc:      "Combine the most suitable analytical frameworks based on business type and decision context",
    bcg_m2_title:     "Competitive Positioning Analysis",
    bcg_m2_desc:      "Systematically evaluate market competitive structure and differentiation opportunities",
    bcg_m3_title:     "Growth Strategy Development",
    bcg_m3_desc:      "Design growth pathways through cross-analysis of market attractiveness and capabilities",
    bcg_m4_title:     "Scenario Planning",
    bcg_m4_desc:      "Compare scenarios under various assumptions to derive optimal strategy",
    bain_tagline:     "Action-Oriented Recommendations",
    bain_m1_title:    "Results-Oriented Recommendations",
    bain_m1_desc:     "Go beyond analysis to provide specific, immediately actionable plans",
    bain_m2_title:    "Unit Economics Analysis",
    bain_m2_desc:     "Decompose revenue, costs, and margins at the unit level to understand the true profit structure",
    bain_m3_title:    "Customer-Centric Strategy",
    bain_m3_desc:     "Build strategy based on actual customer behavior and purchasing decision processes",
    bain_m4_title:    "KPIs & Stop Conditions",
    bain_m4_desc:     "Clearly define metrics for measuring performance and criteria for exit",
    localize_tagline: "Country & Business-Specific Customization",
    localize_desc:    "<strong>Even the same framework must be applied differently depending on a country's regulatory environment, market structure, and industry characteristics. Based on over 10 years of consulting data from 1,000+ Korean companies, we provide analysis customized to Korea's legal, regulatory, and market conditions.</strong>",

    /* ── 진행 방식 ── */
    process_label:    "HOW IT WORKS",
    process_title:    "Starting from a conversation,<br />completed as a <span class=\"gradient-text\">strategy report</span>",
    process_desc:     "Complex business analysis conducted through a systematic 6-step process.<br />Information and evidence gathered at each stage makes the next step more precise.",
    step1_badge:      "~10 min",
    step1_title:      "Tell us about your business",
    step1_desc:       "We capture the full picture of your business through 4 initial questions—what problem you're solving, who it's for, and what environment you're operating in.",
    step1_chip1: "Business purpose & problem to solve", step1_chip2: "Core product / service",
    step1_chip3: "Target customers",                   step1_chip4: "Market & geographic scope",
    step1_chip5: "Current stage",                      step1_chip6: "Revenue model",
    step1_chip7: "Resources & constraints",             step1_chip8: "Success criteria & risk factors",
    step2_badge:  "Automated",
    step2_title:  "We design an analysis structure for your business type",
    step2_desc:   "Based on your answers, we identify the business type and core issues, then select the most appropriate analytical framework. The focus and structure of analysis varies depending on the nature of the business—new market entry, new service, profitability improvement, or high-regulatory risk.",
    fw1: "Market · Customer · Competition", fw2: "Revenue · Cost · Unit Economics",
    fw3: "Regulation · Legal · Operations", fw4: "Technology · Resources · Execution",
    step3_badge:  "Automated",
    step3_title:  "We establish the core hypotheses to be validated",
    step3_desc:   "Based on the analytical structure, we derive the key hypotheses that most significantly impact business success. For each hypothesis, we clearly define <strong>\"what conditions would prove it wrong\"</strong>—ensuring the analysis doesn't skew toward a desired conclusion.",
    hypo_label:   "Sample Core Hypothesis",
    hypo_text:    "\"An information-only model excluding direct fund custody is more appropriate as an initial launch approach\"",
    hypo_tag1:    "To be validated",
    hypo_tag2:    "Includes falsification condition",
    step4_badge:  "Automated",
    step4_title:  "We directly research relevant market, regulatory, and competitive information",
    step4_desc:   "We conduct direct research on the external information needed to validate hypotheses. We prioritize <strong>reliable sources</strong> such as laws, regulatory data, corporate disclosures, industry statistics, and market reports—recording sources and dates for all findings.",
    src1_label: "Laws · Regulators · Government Data", src1_tier: "Top Priority",
    src2_label: "Corporate Disclosures · Official Statistics", src2_tier: "High",
    src3_label: "Academic Papers · Industry Associations", src3_tier: "Medium",
    src4_label: "Reputable Research Firms · Media",      src4_tier: "Reference",
    step5_badge:  "~5–10 min",
    step5_title:  "We confirm only what's essential",
    step5_desc:   "Incorporating research results, we ask follow-up questions only about key unresolved issues. We research what can be verified externally ourselves, and only ask for <strong>information only you as the business owner would know</strong>. Each question comes with an explanation of why that information is needed.",
    ff1: "One specific question at a time",
    ff2: "\"Don't know\" or \"No data\" options available",
    ff3: "Context and reason for each question provided",
    ff4: "Previous answers can be revised anytime",
    step6_badge:  "Final Deliverable",
    step6_title:  "Your strategic consulting report is ready",
    step6_desc:   "Once sufficient evidence is gathered, we verify report readiness and generate the final consulting report. Any unverified items are clearly flagged, transparently communicating what has been confirmed versus what remains an assumption.",

    /* ── 분석 역량 ── */
    analysis_label: "ANALYSIS CAPABILITIES",
    analysis_title: "We analyze <span class=\"gradient-text\">every dimension</span><br />of your business",
    analysis_desc:  "Regardless of the analytical framework used, we systematically check against<br />these 10 core analysis dimensions to ensure no perspective is missed.",
    axis1_title: "Customer Demand",   axis1_desc: "Do target customers genuinely need this service, and are they willing to pay?",
    axis2_title: "Value Proposition", axis2_desc: "What differentiated value does the offering provide compared to competitive alternatives?",
    axis3_title: "Market Competition",axis3_desc: "What is the current market structure, competitive intensity, and barrier to entry?",
    axis4_title: "Revenue Economics", axis4_desc: "Is the revenue model sustainable? Does the unit economics work?",
    axis5_title: "Operational Capability", axis5_desc: "Are the operational systems and processes in place to deliver the service reliably?",
    axis6_title: "Technology & Data", axis6_desc: "Can the required technical capabilities and data infrastructure be secured?",
    axis7_title: "Legal & Regulatory", axis7_desc: "Can the relevant laws, licenses, and regulatory requirements be met?",
    axis8_title: "Execution Resources", axis8_desc: "Are there sufficient people, budget, and partnerships to execute?",
    axis9_title: "Risk & Dependencies", axis9_desc: "What are the critical risks and external dependencies that could cause business failure?",
    axis10_title: "Success Metrics",  axis10_desc: "Are there clear criteria and measurement methods for determining success or failure?",

    /* ── 보고서 ── */
    report_label: "CONSULTING REPORT",
    report_title: "Start with conclusions,<br />supported by <span class=\"gradient-text\">evidence</span>—<br />that's our report",
    report_philosophy: "Hillstone Arena reports follow McKinsey's <strong>Pyramid Structure</strong>. We present the most important conclusion first, then lay out supporting evidence in stages. Every piece of evidence is cited, and verified facts are clearly distinguished from strategic reasoning.",
    pyramid_l1:  "Core Conclusion",
    pyramid_l2:  "3 Supporting Arguments",
    pyramid_l3:  "Facts · External Evidence · Data · Calculations",
    rc01_title: "Core Conclusion",       rc01_desc: "The single most important judgment to make right now",
    rc02_title: "Situation · Complexity · Key Question · Recommendation", rc02_desc: "Current state, why it's difficult, what needs to be decided, and how to proceed",
    rc03_title: "Key Recommendations",   rc03_desc: "Specific and actionable strategic recommendations based on the core conclusion",
    rc04_title: "Market · Customer · Competitive Analysis", rc04_desc: "Analysis of market environment and opportunities based on verified data",
    rc05_title: "Revenue Model & Feasibility", rc05_desc: "Validation of revenue model sustainability and economics",
    rc06_title: "Risk Analysis",         rc06_desc: "Potential risk factors across legal, regulatory, operational, and technical dimensions",
    rc07_title: "Validated & Refuted Hypotheses", rc07_desc: "Which assumptions were confirmed and which were proven wrong",
    rc08_title: "30·60·90-Day Action Plan", rc08_desc: "Step-by-step action plan with immediate execution steps and stop conditions",
    rc09_title: "Unverified Items & Limitations", rc09_desc: "Transparent disclosure of what has not yet been confirmed",
    rc10_title: "Sources & Evidence Appendix", rc10_desc: "List of all materials and sources underlying the analysis",

    /* ── 활용 사례 ── */
    cases_label: "USE CASES",
    cases_title: "Custom analysis for<br /><span class=\"gradient-text\">any type of business</span>",
    case1_tag: "New Market Entry", case1_title: "Businesses exploring entry into new markets",
    case1_desc: "Systematically analyze the market structure, regulatory environment, competitive landscape, and local customer demand required when entering a new country or region.",
    case1_f1: "Market · Customer · Competition", case1_f2: "Regulations · Licensing", case1_f3: "Localization Strategy",
    case2_tag: "New Product / Service", case2_title: "Businesses preparing a new product or service",
    case2_desc: "From idea to launch, validate the reality of customer problems, market size, differentiation from alternatives, and sustainability of the revenue model.",
    case2_f1: "Customer Problem Validation", case2_f2: "Market Size", case2_f3: "Revenue Model",
    case3_tag: "Profitability Improvement", case3_title: "Businesses with revenue but low profitability",
    case3_desc: "Decompose the revenue and cost structure, identify key levers such as average transaction value, fixed costs, variable costs, and turnover rate, and analyze improvement potential.",
    case3_f1: "Cost Structure Analysis", case3_f2: "Unit Economics", case3_f3: "Pricing Strategy",
    case4_tag: "High-Regulatory Risk", case4_title: "Businesses in finance, crypto, healthcare, and other heavily regulated sectors",
    case4_desc: "Prioritize identifying relevant laws, regulatory requirements, licensing procedures, and prohibited activities, then analyze the structure through which the business can operate legally.",
    case4_f1: "Regulatory Analysis", case4_f2: "Licensing Requirements", case4_f3: "Operational Controls",
    case5_tag: "Investment · M&A", case5_title: "Businesses preparing for investment or acquisitions",
    case5_desc: "Validate valuation risks, financial and non-financial due diligence perspectives, and structural threats to growth drivers of the target company.",
    case5_f1: "Valuation Validation", case5_f2: "Due Diligence", case5_f3: "M&A Synergies",
    case6_tag: "Business Pivot", case6_title: "Businesses reconsidering their existing model or pivoting",
    case6_desc: "Identify new growth engines based on existing resources and core competencies, and analyze a phased business transition strategy that minimizes risk.",
    case6_f1: "Capability Reallocation", case6_f2: "New Growth Engine", case6_f3: "Risk Minimization",

    /* ── Security & Confidentiality ── */
    sec_label:    "SECURITY &amp; CONFIDENTIALITY",
    sec_title:    "Your Confidential Business Idea<br /><span class=\"gradient-text\">Remains Strictly Yours</span>",
    sec_desc:     "Hesitant to enter unreleased business models or cost structures online?<br />Hillstone protects your confidentiality and exclusive IP rights through zero-training isolation and encrypted pipelines.",
    sec_c1_badge: "01 · ZERO TRAINING",
    sec_c1_title: "Zero AI Model Training",
    sec_c1_desc:  "Your business ideas, unit economics, and strategic inputs are never used to train public or foundation AI models. Your proprietary context will never leak into another user's analysis.",
    sec_c2_badge: "02 · ENCRYPTION &amp; ANONYMIZED SEARCH",
    sec_c2_title: "Encrypted Pipelines &amp; Anonymized Research",
    sec_c2_desc:  "All data is protected via SSL/TLS in transit and encrypted at rest. Live market and competitor research uses generalized industry keywords without exposing brand names or sensitive numbers.",
    sec_c3_badge: "03 · STRICT ISOLATION &amp; IP RIGHTS",
    sec_c3_title: "Zero-Access Isolation &amp; 100% IP Ownership",
    sec_c3_desc:  "Row-Level Security (RLS) isolates every user account and blocks arbitrary staff access unless explicitly authorized for technical support. 100% of IP rights belong solely to you.",
    sec_c4_badge: "04 · DATA SOVEREIGNTY &amp; PURGE",
    sec_c4_title: "Permanent Data Purge &amp; Retention Control",
    sec_c4_desc:  "After downloading your PDF report, you can delete your session or request immediate permanent purge so your answers and analysis records are irreversibly removed from our servers.",
    sec_faq1_q:   "Q. Will my unreleased startup idea be used to train AI models or exposed to others?",
    sec_faq1_a:   "Never. Hillstone exclusively uses enterprise API endpoints with a strict Zero-Training Policy and full tenant isolation, ensuring your proprietary idea never trains public models or appears in other users' outputs.",
    sec_faq2_q:   "Q. Can Hillstone staff view my business plan and financial answers?",
    sec_faq2_a:   "No. Row-Level Security (RLS) and least-privilege access controls prevent unauthorized internal viewing. Support access occurs only when you explicitly request and authorize troubleshooting.",
    sec_faq3_q:   "Q. Can I permanently delete my business data after downloading my report?",
    sec_faq3_a:   "Yes. Once you export your PDF report, you can delete your session or request permanent purge so your 27 answers and analysis outputs are irreversibly erased without delay.",
    sec_faq4_q:   "Q. Who owns the intellectual property of my inputs and generated strategy report?",
    sec_faq4_a:   "You retain 100% ownership. Hillstone claims zero rights over your submitted business concepts or generated reports and never sells or shares your data with third parties.",

    /* ── CTA ── */
    cta_title:    "Get <span class=\"gradient-text\">structured answers</span><br />to your business's core questions",
    cta_desc:     "Review up to 28 items including 4 initial questions, followed by verification questions based on your answers.",
    cta_btn:      "Request Consulting",
    disclaimer_title: "Please Note",
    disclaimer_desc:  "Hillstone Arena AI Consulting is an analytical support tool to assist in decision-making. It does not replace definitive professional advice in legal, medical, or investment fields. For important decisions, we strongly recommend review by a relevant domain expert.",

    /* ── 푸터 ── */
    footer_tagline:     "Data-Driven Strategy Consulting",
    footer_service:     "Services",
    footer_support:     "Support",
    footer_process:     "How It Works",
    footer_analysis:    "Analysis",
    footer_report:      "Report",
    footer_cases:       "Use Cases",
    footer_security:    "Security &amp; Privacy",
    footer_faq:         "FAQ",
    footer_terms:       "Terms of Service",
    footer_privacy:     "Privacy Policy",
    footer_contact:     "Contact Us",
    footer_copyright:   "© 2026 Hillstone. All rights reserved.",
  }
};

/* ══════════════════════════════════════════════
   언어 전환 실행 함수
   ══════════════════════════════════════════════ */
function applyLang(lang) {
  const t = i18n[lang];
  if (!t) return;

  // 현재 언어 저장
  localStorage.setItem('arena_lang_v2', lang);

  // html lang 속성
  document.documentElement.lang = lang === 'ko' ? 'ko' : 'en';

  // 페이지 타이틀
  document.title = t.page_title;

  // 모든 data-i18n 요소에 텍스트 적용
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) {
      el.innerHTML = t[key];
    }
  });

  // 토글 버튼 상태 업데이트
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

/* 페이지 로드 시 저장된 언어 적용 */
document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('arena_lang_v2') || 'en';
  applyLang(saved);
});

