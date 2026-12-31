
(() => {
  'use strict';
  const STORAGE_KEY = 'rocky_site_lang';
  const SUPPORTED = ['en', 'zh', 'ko'];
  const HTML_LANG = {en: 'en', zh: 'zh-CN', ko: 'ko-KR'};
  const LABELS = {en: 'Choose language', zh: '选择语言', ko: '언어 선택'};
  const KOREAN = new Map([
  [
    "Home",
    "홈"
  ],
  [
    "Research",
    "연구"
  ],
  [
    "Projects",
    "연구 프로젝트"
  ],
  [
    "Publications",
    "연구 실적"
  ],
  [
    "Experience",
    "경력"
  ],
  [
    "Resources",
    "자료"
  ],
  [
    "Contact",
    "연락처"
  ],
  [
    "Academic Highlights",
    "주요 학술 성과"
  ],
  [
    "Completed Ph.D. in Information and Communication Engineering at South China University of Technology.",
    "화남이공대학교에서 정보통신공학 박사학위를 취득했습니다."
  ],
  [
    "Published research on high-gain 1-bit RIS for single- and multibeam scanning in IET Microwaves, Antennas & Propagation.",
    "IET Microwaves, Antennas & Propagation에 단일 및 다중 빔 스캐닝을 위한 고이득 1비트 RIS 연구를 발표했습니다."
  ],
  [
    "Published work on a 1-bit reconfigurable intelligent surface with beam scanning in IEEE Antennas and Wireless Propagation Letters.",
    "IEEE Antennas and Wireless Propagation Letters에 빔 스캐닝이 가능한 1비트 재구성 지능형 표면 연구를 발표했습니다."
  ],
  [
    "Academic Profile",
    "학술 프로필"
  ],
  [
    "Ph.D. in Information and Communication Engineering, South China University of Technology (2026). Research interests include reconfigurable intelligent surfaces, reflectarray antennas and RF hardware for wireless communications.",
    "정보통신공학 박사, 화남이공대학교(2026). 연구 관심 분야는 재구성 지능형 표면, 반사 배열 안테나 및 무선통신용 RF 하드웨어입니다."
  ],
  [
    "Background in university teaching, applied research and industrial engineering.",
    "대학 교육, 응용 연구 및 산업 공학 분야의 경험을 보유하고 있습니다."
  ],
  [
    "Education and experience",
    "학력 및 경력"
  ],
  [
    "Full publication list",
    "전체 연구 실적"
  ],
  [
    "About Me",
    "자기소개"
  ],
  [
    "I am a dedicated researcher and engineering professional with extensive experience spanning academic research, university teaching, and industrial engineering.",
    "학술 연구, 대학 교육 및 산업 공학 분야에서 폭넓은 경험을 쌓은 연구자이자 공학 전문가입니다."
  ],
  [
    "In September 2026, I earned my Ph.D. in Information and Communication Engineering from ",
    "2026년 9월, 저는 "
  ],
  [
    "South China University of Technology (SCUT)",
    "화남이공대학교(SCUT)"
  ],
  [
    ", China, under the supervision of ",
    "(중국)에서 정보통신공학 박사학위를 취득했습니다. 지도교수: "
  ],
  [
    "Professor Jie Tang (唐杰)",
    "탕제(唐杰) 교수"
  ],
  [
    ".",
    "."
  ],
  [
    "My doctoral research primarily focused on Reconfigurable Intelligent Surfaces (RIS), programmable reflectarray antennas, beam-steering technologies, and advanced wireless communication systems for 5G and 6G applications.",
    "박사 과정에서는 주로 5G 및 6G 응용을 위한 재구성 지능형 표면(RIS), 프로그래밍 가능한 반사 배열 안테나, 빔 조향 기술 및 첨단 무선통신 시스템을 연구했습니다."
  ],
  [
    "My research experience includes the design, simulation, fabrication, and experimental validation of advanced RF and antenna systems.",
    "첨단 RF 및 안테나 시스템의 설계, 시뮬레이션, 제작 및 실험 검증 경험을 보유하고 있습니다."
  ],
  [
    "My professional background also encompasses university-level teaching, interdisciplinary research collaboration, and practical industrial engineering experience.",
    "대학 수준의 교육, 학제 간 공동 연구 및 실무 산업 공학 분야의 경력도 보유하고 있습니다."
  ],
  [
    "I am passionate about advancing next-generation wireless technologies and translating innovative research into practical engineering solutions.",
    "차세대 무선 기술의 발전과 혁신적인 연구를 실제 공학 솔루션으로 구현하는 데 열정을 가지고 있습니다."
  ],
  [
    "Ph.D. research affiliation",
    "박사 과정 연구 소속"
  ],
  [
    "Short-Range Wireless Communications & Networks Lab, SCUT",
    "화남이공대학교 근거리 무선통신 및 네트워크 연구실"
  ],
  [
    "Ph.D. dissertation",
    "박사학위 논문"
  ],
  [
    "Advisor",
    "지도교수"
  ],
  [
    "Research interests",
    "연구 관심 분야"
  ],
  [
    "Reconfigurable Intelligent Surface (RIS), 1-bit Reflectarray.",
    "재구성 지능형 표면(RIS), 1비트 반사 배열."
  ],
  [
    "Research Highlights",
    "주요 연구 성과"
  ],
  [
    "Measured array gain",
    "측정된 배열 이득"
  ],
  [
    "Aperture efficiency",
    "개구 효율"
  ],
  [
    "Beam-scanning range",
    "빔 스캐닝 범위"
  ],
  [
    "These results refer to the CV-listed 20×20 RIS-based beam-steering reflectarray project; they are experimental, not simulated, performance values.",
    "이 결과는 이력서에 기재된 20×20 RIS 기반 빔 조향 반사 배열 프로젝트의 실험 측정 성능이며, 시뮬레이션 결과가 아닙니다."
  ],
  [
    "See all six research projects →",
    "전체 6개 연구 프로젝트 보기 →"
  ],
  [
    "Featured Research Articles",
    "대표 연구 논문"
  ],
  [
    "Experimental setup & field tests · Click to enlarge",
    "실험 구성 및 현장 시험 · 클릭하여 확대"
  ],
  [
    "All papers →",
    "전체 논문 →"
  ],
  [
    "FPGA control & RIS measurements · Click to enlarge",
    "FPGA 제어 및 RIS 측정 · 클릭하여 확대"
  ],
  [
    "Research Skills",
    "연구 기술"
  ],
  [
    "RF / Electromagnetic tools",
    "RF / 전자기 설계 도구"
  ],
  [
    "Prototyping & testing",
    "시제품 제작 및 시험"
  ],
  [
    "Programming",
    "프로그래밍"
  ],
  [
    "See technical profile →",
    "기술 프로필 보기 →"
  ],
  [
    "Quick profile",
    "간략 프로필"
  ],
  [
    "Ph.D. institution",
    "박사학위 수여 기관"
  ],
  [
    "Research area",
    "연구 분야"
  ],
  [
    "Reconfigurable Intelligent Surface (RIS), 1-bit Reflectarray",
    "재구성 지능형 표면(RIS), 1비트 반사 배열"
  ],
  [
    "Location",
    "소재지"
  ],
  [
    "Academic links",
    "학술 링크"
  ],
  [
    "Academic & Engineering Research",
    "학술 및 공학 연구"
  ],
  [
    "Research • Engineering • Innovation",
    "연구 • 공학 • 혁신"
  ],
  [
    "Research Interests",
    "연구 관심 분야"
  ],
  [
    "RIS · Reflectarrays · RF & Microwave Engineering · 5G/6G Wireless Systems",
    "RIS · 반사 배열 · RF 및 마이크로파 공학 · 5G/6G 무선 시스템"
  ],
  [
    "Research on programmable electromagnetic surfaces and practical RF front ends, with emphasis on design-to-measurement validation.",
    "설계부터 측정까지의 검증에 중점을 두고 프로그래밍 가능한 전자기 표면 및 실용적인 RF 프런트엔드를 연구합니다."
  ],
  [
    "Reconfigurable intelligent surfaces and 1-bit / multi-state reflectarrays",
    "재구성 지능형 표면 및 1비트/다중 상태 반사 배열"
  ],
  [
    "PIN-diode RF switching, beam steering and electronic phase control",
    "PIN 다이오드 RF 스위칭, 빔 조향 및 전자식 위상 제어"
  ],
  [
    "Active RIS and reflection-amplifier integration",
    "능동 RIS 및 반사 증폭기 통합"
  ],
  [
    "Doherty power-amplifier and active-antenna integration",
    "도허티 전력 증폭기와 능동 안테나의 통합"
  ],
  [
    "5G/6G wireless links, measurement and practical deployment",
    "5G/6G 무선 링크, 측정 및 실제 구축"
  ],
  [
    "Methods & Instruments",
    "연구 방법 및 장비"
  ],
  [
    "Ph.D. Thesis",
    "박사학위 논문"
  ],
  [
    "Research Projects",
    "연구 프로젝트"
  ],
  [
    "Selected Projects (6)",
    "주요 연구 프로젝트 (6)"
  ],
  [
    "Jun 2025 – Sep 2026",
    "2025년 6월 – 2026년 9월"
  ],
  [
    "Southern Power Grid Active RIS Project",
    "중국 남방전력망 능동 RIS 프로젝트"
  ],
  [
    "Developed reflection-amplifier and multi-state phase-shifting concepts for active RIS. Reported a 13 dB reflection-amplifier gain and four 90°-spaced phase states in a 2-bit arrangement.",
    "능동 RIS용 반사 증폭기 및 다중 상태 위상 변이 개념을 개발했습니다. 2비트 구성에서 반사 증폭기 이득 13 dB와 90° 간격의 네 가지 위상 상태를 보고했습니다."
  ],
  [
    "Sep 2025 – Sep 2026",
    "2025년 9월 – 2026년 9월"
  ],
  [
    "Doherty PA–Integrated Active Antenna",
    "도허티 전력 증폭기(PA) 통합형 능동 안테나"
  ],
  [
    "Explored Doherty power-amplifier integration with an active antenna. Simulation results: 43 dBm output power, 62% peak drain efficiency, and 40% drain efficiency at 6-dB back-off.",
    "도허티 전력 증폭기와 능동 안테나의 통합을 연구했습니다. 시뮬레이션 결과: 출력 전력 43 dBm, 최대 드레인 효율 62%, 6 dB 출력 백오프에서 드레인 효율 40%."
  ],
  [
    "Jul 2024 – Oct 2025",
    "2024년 7월 – 2025년 10월"
  ],
  [
    "RIS-Based Beam-Steering Antenna",
    "RIS 기반 빔 조향 안테나"
  ],
  [
    "Experimentally validated a 20×20 reconfigurable reflectarray, achieving 23.1 dBi measured gain, 57% aperture efficiency, and electronic beam steering up to ±60°.",
    "20×20 재구성 반사 배열을 실험적으로 검증하여 측정 이득 23.1 dBi, 개구 효율 57%, 최대 ±60°의 전자식 빔 조향을 달성했습니다."
  ],
  [
    "Apr 2023 – Jun 2024",
    "2023년 4월 – 2024년 6월"
  ],
  [
    "Low-Cost 1-Bit Reconfigurable Reflectarray",
    "저비용 1비트 재구성 반사 배열"
  ],
  [
    "Designed a cost-conscious 20×20 reflectarray prototype, reporting 22 dB peak gain and approximately 45% aperture efficiency.",
    "비용 효율적인 20×20 반사 배열 시제품을 설계하여 최대 이득 22 dB와 약 45%의 개구 효율을 보고했습니다."
  ],
  [
    "Jun 2024 – Feb 2025",
    "2024년 6월 – 2025년 2월"
  ],
  [
    "RIS Coverage Enhancement for Harbin Asian Winter Games",
    "하얼빈 동계 아시안게임 RIS 커버리지 향상"
  ],
  [
    "Contributed to a RIS-based wireless coverage enhancement initiative related to the Harbin Asian Winter Games.",
    "하얼빈 동계 아시안게임 관련 RIS 기반 무선 커버리지 향상 과제에 참여했습니다."
  ],
  [
    "Jun – Dec 2022",
    "2022년 6월 – 12월"
  ],
  [
    "PLC-Based Industrial Control & Monitoring with IoT",
    "IoT 기반 PLC 산업 제어 및 모니터링"
  ],
  [
    "Developed an IoT-integrated PLC-based industrial monitoring and control system.",
    "IoT를 통합한 PLC 기반 산업 모니터링 및 제어 시스템을 개발했습니다."
  ],
  [
    "Journal Articles (6)",
    "학술지 논문 (6)"
  ],
  [
    "Book Chapters (2)",
    "저서 수록 장 (2)"
  ],
  [
    "Conference Papers & Presentations (11)",
    "학술대회 논문 및 발표 (11)"
  ],
  [
    "Experience & Education",
    "경력 및 학력"
  ],
  [
    "Research & Teaching",
    "연구 및 교육"
  ],
  [
    "1 Nov 2022 – 27 Dec 2026",
    "2022년 11월 1일 – 2026년 12월 27일"
  ],
  [
    "Doctoral Researcher",
    "박사 과정 연구원"
  ],
  [
    "South China University of Technology (SCUT), Guangzhou, China",
    "화남이공대학교(SCUT), 중국 광저우"
  ],
  [
    "Information and Communication Engineering",
    "정보통신공학"
  ],
  [
    "1-bit RIS design and optimization; 23.1 dBi measured gain, 57% aperture efficiency and ±60° scan; FPGA, HFSS, MATLAB and USRP-X410 validation.",
    "1비트 RIS 설계 및 최적화, 측정 이득 23.1 dBi, 개구 효율 57%, ±60° 스캐닝, FPGA·HFSS·MATLAB·USRP-X410을 활용한 검증."
  ],
  [
    "2 Nov 2019 – 31 Oct 2022",
    "2019년 11월 2일 – 2022년 10월 31일"
  ],
  [
    "Lecturer",
    "강사"
  ],
  [
    "University of Science and Technology Chittagong, Bangladesh",
    "치타공 과학기술대학교(USTC), 방글라데시"
  ],
  [
    "Electrical and Electronic Engineering",
    "전기전자공학"
  ],
  [
    "Undergraduate EEE and selected CSE teaching, laboratory courses, academic coordination and student-project supervision.",
    "학부 전기전자공학 및 일부 컴퓨터공학 과목 강의, 실험실 수업, 학사 업무 조정 및 학생 프로젝트 지도."
  ],
  [
    "1 Sep 2018 – 30 Apr 2019",
    "2018년 9월 1일 – 2019년 4월 30일"
  ],
  [
    "Research Assistant",
    "연구 조교"
  ],
  [
    "Shandong University, China",
    "산둥대학교, 중국"
  ],
  [
    "Control Science and Engineering",
    "제어과학 및 공학"
  ],
  [
    "Digital-signal-processing research, computational experiments, analysis and manuscript support.",
    "디지털 신호 처리 연구, 전산 실험, 데이터 분석 및 논문 작성 지원."
  ],
  [
    "1 Sep 2016 – 20 Jul 2018",
    "2016년 9월 1일 – 2018년 7월 20일"
  ],
  [
    "South China University of Technology, China",
    "화남이공대학교, 중국"
  ],
  [
    "Electrical and Computer Engineering",
    "전기 및 컴퓨터공학"
  ],
  [
    "Wireless-sensor-network based AGV design, simulation and prototype validation for warehouse automation.",
    "창고 자동화를 위한 무선 센서 네트워크 기반 무인 운반차(AGV) 설계, 시뮬레이션 및 시제품 검증."
  ],
  [
    "1 Nov 2014 – 10 Aug 2016",
    "2014년 11월 1일 – 2016년 8월 10일"
  ],
  [
    "Teaching Assistant and Laboratory Demonstrator",
    "교육 조교 및 실험실 실습 지도원"
  ],
  [
    "Feni University, Bangladesh",
    "페니대학교, 방글라데시"
  ],
  [
    "Tutorial instruction and engineering laboratories in circuits, electronics, machines and communications.",
    "회로, 전자공학, 전기기기 및 통신 분야의 튜토리얼 및 공학 실험실 수업 지도."
  ],
  [
    "Industry Experience",
    "산업 경력"
  ],
  [
    "1 Nov 2013 – 31 Oct 2014",
    "2013년 11월 1일 – 2014년 10월 31일"
  ],
  [
    "Assistant Engineer",
    "보조 엔지니어"
  ],
  [
    "E-TEC Limited, Chattogram, Bangladesh",
    "E-TEC Limited, 방글라데시 치타공"
  ],
  [
    "Machinery Department",
    "기계 부서"
  ],
  [
    "21 Apr 2012 – 31 Oct 2013",
    "2012년 4월 21일 – 2013년 10월 31일"
  ],
  [
    "Ratanpur Steel Re-Rolling Mills Ltd. (RSRM), Chattogram, Bangladesh",
    "Ratanpur Steel Re-Rolling Mills Ltd. (RSRM), 방글라데시 치타공"
  ],
  [
    "Electrical Engineering Department",
    "전기공학 부서"
  ],
  [
    "1 Jun 2011 – 31 Dec 2011",
    "2011년 6월 1일 – 2011년 12월 31일"
  ],
  [
    "Broadcast and Telecom Engineer",
    "방송 및 통신 엔지니어"
  ],
  [
    "Radio Today Dhaka FM 89.6, Chattogram, Bangladesh",
    "Radio Today Dhaka FM 89.6, 방글라데시 치타공"
  ],
  [
    "IT Department",
    "IT 부서"
  ],
  [
    "Education",
    "학력"
  ],
  [
    "1 September 2021 – 24 September 2026",
    "2021년 9월 1일 – 2026년 9월 24일"
  ],
  [
    "Ph.D. in Information and Communication Engineering",
    "정보통신공학 박사(Ph.D.)"
  ],
  [
    "School of Electronic and Information Engineering",
    "전자정보공학대학"
  ],
  [
    "Dissertation:",
    "박사학위 논문:"
  ],
  [
    "Design and Implementation of Reconfigurable Intelligent Surfaces for Beam Control",
    "Design and Implementation of Reconfigurable Intelligent Surfaces for Beam Control"
  ],
  [
    "Supervisor:",
    "지도교수:"
  ],
  [
    "1 September 2016 – 22 June 2018",
    "2016년 9월 1일 – 2018년 6월 22일"
  ],
  [
    "M.Sc. in Electrical and Computer Engineering (Major in Control Science and Engineering)",
    "전기 및 컴퓨터공학 석사(M.Sc., 제어과학 및 공학 전공)"
  ],
  [
    "School of Automation Science and Engineering",
    "자동화과학 및 공학대학"
  ],
  [
    "Professor Xiangyang Li",
    "리샹양(Xiangyang Li) 교수"
  ],
  [
    "1 January 2007 – 31 December 2010",
    "2007년 1월 1일 – 2010년 12월 31일"
  ],
  [
    "B.Sc. in Electrical and Electronic Engineering",
    "전기전자공학 학사(B.Sc.)"
  ],
  [
    "International Islamic University Chittagong (IIUC), Bangladesh",
    "치타공 국제이슬람대학교(IIUC), 방글라데시"
  ],
  [
    "Graduating Semester:",
    "졸업 학기:"
  ],
  [
    "Autumn 2010",
    "2010년 가을 학기"
  ],
  [
    "Final Result Published:",
    "최종 성적 발표일:"
  ],
  [
    "20 September 2011",
    "2011년 9월 20일"
  ],
  [
    "Resources & Recognition",
    "자료 및 수상 실적"
  ],
  [
    "Awards & Scholarships",
    "수상 및 장학금"
  ],
  [
    "Academic Excellence Award",
    "학업 우수상"
  ],
  [
    "View Certificate ↗",
    "증명서 보기 ↗"
  ],
  [
    "Excellent Paper Award",
    "우수 논문상"
  ],
  [
    "Third Prize",
    "3등상"
  ],
  [
    "Academic Service & Membership",
    "학술 봉사 및 학회 회원 자격"
  ],
  [
    "Certificate of Reviewing · issued 11 October 2026.",
    "논문 심사 증명서 · 2026년 10월 11일 발급."
  ],
  [
    "Two Certificates of Reviewing · 7 August and 15 September 2026.",
    "논문 심사 증명서 2매 · 2026년 8월 7일 및 9월 15일."
  ],
  [
    "Reviewer Certificate of Appreciation · May 2026.",
    "논문 심사 감사 증명서 · 2026년 5월."
  ],
  [
    "Technical Reviewer e-certificate · December 2025.",
    "기술 심사 전자 증명서 · 2025년 12월."
  ],
  [
    "Reviewer Certificate · May 2025.",
    "논문 심사 증명서 · 2025년 5월."
  ],
  [
    "Reviewer Appreciation Letter · October 2019.",
    "심사위원 감사 서한 · 2019년 10월."
  ],
  [
    "Reviewer acknowledgement for one paper · confirmed by the conference committee in February 2026.",
    "논문 1편 심사 확인 · 2026년 2월 학술대회 위원회 확인."
  ],
  [
    "Journal peer reviewer",
    "학술지 동료 심사위원"
  ],
  [
    "Member",
    "회원"
  ],
  [
    "Membership No.",
    "회원 번호"
  ],
  [
    "Selected Academic Presentations",
    "주요 학술 발표"
  ],
  [
    "Professional Profiles",
    "전문 프로필"
  ],
  [
    "For research collaboration and professional opportunities, please use one of the following public professional profiles.",
    "공동 연구 및 전문 분야의 기회에 관해 아래 공개 전문 프로필을 통해 연락해 주십시오."
  ],
  [
    "Addresses",
    "주소"
  ],
  [
    "Present address",
    "현재 주소"
  ],
  [
    "Phone:",
    "전화:"
  ]
]);
  const KOREAN_PLAIN = new Map(Object.entries({
  "BANGLADESH": "방글라데시",
  "ACADEMIC HOMEPAGE": "학술 홈페이지",
  "DOI / Article ↗": "DOI / 논문 ↗",
  "DOI / Link ↗": "DOI / 링크 ↗",
  ": Professor Jie Tang (唐杰), SCUT": ": 탕제(唐杰) 교수, 화남이공대학교",
  "FPGA control, PIN-diode switching, antenna measurements, WAPI, USRP-X410": "FPGA 제어, PIN 다이오드 스위칭, 안테나 측정, WAPI, USRP-X410",
  "MATLAB (Advanced), C/C++, Python (Basic)": "MATLAB (고급), C/C++, Python (기초)",
  "South China University of Technology": "화남이공대학교",
  "Rangamati, Bangladesh": "방글라데시 랑가마티",
  "EM / RF Design": "전자기 / RF 설계",
  "Data & Computing": "데이터 및 컴퓨팅",
  "MATLAB · C/C++ · Python (Basic)": "MATLAB · C/C++ · Python (기초)",
  "Hardware & Measurement": "하드웨어 및 측정",
  "PIN-diode switching · FPGA control · Antenna measurements": "PIN 다이오드 스위칭 · FPGA 제어 · 안테나 측정",
  "System Validation": "시스템 검증",
  "USRP X410 · WAPI testbed · RF link evaluation": "USRP X410 · WAPI 테스트베드 · RF 링크 평가",
  "Advisor: Prof. Jie Tang · South China University of Technology · September 2026": "지도교수: 탕제 교수 · 화남이공대학교 · 2026년 9월",
  "Active RIS": "능동 RIS",
  "Reflection amplifier": "반사 증폭기",
  "2-bit": "2비트",
  "SIMULATION RESULTS": "시뮬레이션 결과",
  "62% peak": "최대 62%",
  "MEASURED": "측정 결과",
  "1-bit": "1비트",
  "Low cost": "저비용",
  "Coverage enhancement": "커버리지 향상",
  "Industrial systems": "산업 시스템",
  "· South China University of Technology": "· 화남이공대학교",
  "· NUAA Graduate Conference": "· 난징항공항천대학교 대학원 학술대회",
  "· Dalian University of Technology Graduate Academic Forum": "· 다롄이공대학교 대학원 학술 포럼",
  "— Chinese Government Scholarship (CSC) · PhD": "— 중국정부장학금(CSC) · 박사",
  "— Chinese Government Scholarship (CSC) · MSc": "— 중국정부장학금(CSC) · 석사",
  "— Freshman Research Scholarship · Shandong University": "— 신입생 연구 장학금 · 산둥대학교",
  "EICE 2026 · Poster · Low-Cost 1-Bit Reconfigurable Reflectarray": "EICE 2026 · 포스터 발표 · 저비용 1비트 재구성 반사 배열",
  "NUAA 2025 · Oral presentation · H-Shaped Patch Reflectarray (Outstanding Paper Award)": "NUAA 2025 · 구두 발표 · H자형 패치 반사 배열(우수 논문상)",
  "Dalian University of Technology 2025 · 1-Bit RIS (Third Prize)": "다롄이공대학교 2025 · 1비트 RIS(3등상)",
  "USTC 2024 · Invited lecture · Ultrathin-Film CIGS Solar Cell Modeling": "USTC 2024 · 초청 강연 · 초박막 CIGS 태양전지 모델링",
  "IEEE CIEEC and iSPEC · Oral presentations (2019)": "IEEE CIEEC 및 iSPEC · 구두 발표(2019)"
}));

  const translated = Array.from(document.querySelectorAll('[data-en][data-zh]'));
  // Keep original text nodes intact for switching back to English and Chinese.
  // Bibliographic titles, author names, DOI links, dates and contact details stay canonical.
  const extraNodes = [];
  document.querySelectorAll('body *').forEach(el => {
    if (el.closest('[data-en][data-zh], script, style, [data-lang-button], [data-menu]')) return;
    Array.from(el.childNodes).forEach(node => {
      if (node.nodeType !== 3) return;
      const original = node.nodeValue;
      const key = original.trim();
      if (KOREAN_PLAIN.has(key)) {
        extraNodes.push({node, original, korean: original.replace(key, KOREAN_PLAIN.get(key))});
      }
    });
  });

  const originalTitle = document.title;
  const menu = document.querySelector('[data-menu]');
  const nav = document.querySelector('.navlinks');
  const originalButton = document.querySelector('[data-lang-button]');
  let select = null;
  if (originalButton) {
    select = document.createElement('select');
    select.className = originalButton.className;
    select.setAttribute('data-lang-button', '');
    select.setAttribute('name', 'site-language');
    select.style.cursor = 'pointer';
    select.style.font = 'inherit';
    select.style.minWidth = '76px';
    [['en', 'English'], ['zh', '中文'], ['ko', '한국어']].forEach(([value, label]) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      option.lang = HTML_LANG[value];
      option.style.color = '#142d47';
      option.style.backgroundColor = '#fff';
      select.appendChild(option);
    });
    originalButton.replaceWith(select);
  }

  function setLanguage(value, updateUrl = false) {
    const lang = SUPPORTED.includes(value) ? value : 'en';
    document.documentElement.lang = HTML_LANG[lang];
    translated.forEach(el => {
      const en = el.getAttribute('data-en');
      const text = lang === 'ko'
        ? el.getAttribute('data-ko') || KOREAN.get(en) || en
        : el.getAttribute('data-' + lang) || en;
      el.textContent = text;
    });
    extraNodes.forEach(({node, original, korean}) => {
      node.nodeValue = lang === 'ko' ? korean : original;
    });
    const parts = originalTitle.split(' | ');
    if (lang === 'ko' && KOREAN.has(parts[0])) {
      parts[0] = KOREAN.get(parts[0]);
      document.title = parts.join(' | ');
    } else {
      document.title = originalTitle;
    }
    if (menu) {
      menu.textContent = lang === 'ko' ? '☰ 메뉴' : lang === 'zh' ? '☰ 菜单' : '☰ Menu';
    }
    if (select) {
      select.value = lang;
      select.setAttribute('aria-label', LABELS[lang]);
      select.title = LABELS[lang];
    }
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (error) {}
    if (updateUrl) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        history.replaceState(history.state, '', url);
      } catch (error) {}
    }
  }

  let start = 'en';
  try {
    const requested = new URL(window.location.href).searchParams.get('lang');
    const stored = localStorage.getItem(STORAGE_KEY);
    start = SUPPORTED.includes(requested) ? requested : SUPPORTED.includes(stored) ? stored : 'en';
  } catch (error) {}
  setLanguage(start);
  if (select) select.addEventListener('change', () => setLanguage(select.value, true));
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
  }
  document.querySelectorAll('[data-now-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
})();
