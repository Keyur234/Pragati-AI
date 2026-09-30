// Pragati AI — Authoritative Mock Data Service for MoSPI & Mission Karmayogi

export interface UserProfile {
  id: string;
  name: string;
  employeeId: string;
  role: 'FIELD_INVESTIGATOR' | 'SUPERVISOR' | 'JSO' | 'SSO';
  designation: string;
  department: string;
  zone: string;
  experienceYears: number;
  readinessScore: number;
  certifiedStatus: boolean;
  email?: string;
  cadre?: string;
  division?: string;
  joiningDate?: string;
  lastActive?: string;
  avatarUrl?: string;
}

export interface CompetencyScore {
  domain: 'Statistical' | 'Technical' | 'Digital Governance' | 'Behavioural';
  benchmark: number; // e.g. Level 1 to 5
  current: number;
  deficit: number;
  criticality: 'CRITICAL' | 'MODERATE' | 'SUFFICIENT';
  topic: string;
}

export interface MoSPIDocument {
  id: string;
  title: string;
  code: string;
  category: string;
  pages: number;
  publishedDate: string;
  summary: string;
  clauseSample: string;
}

export interface QuizQuestion {
  id: string;
  questionNumber: number;
  questionText: string;
  questionHindi?: string;
  options: {
    id: string;
    text: string;
    textHindi?: string;
  }[];
  correctAnswerId: string;
  explanation: string;
  citation: {
    documentTitle: string;
    chapter: string;
    page: number;
    clause: string;
    rawSnippet: string;
  };
  domain: 'Statistical' | 'Technical' | 'Digital Governance' | 'Behavioural' | string;
  competencyTag: string;
}

export interface IGOTCourse {
  id: string;
  title: string;
  provider: 'Karmayogi Bharat' | 'NSSTA (TPAC Approved)' | 'MoSPI In-House' | 'DoPT';
  duration: string;
  competencyAddressed: string;
  gapBridgedLevels: string;
  rating: number;
  enrolledCount: number;
  externalUrl: string;
  tags: string[];
  targetRole?: 'ALL' | 'FIELD_INVESTIGATOR' | 'SUPERVISOR' | 'JSO_SSO';
  category?: 'STATISTICAL' | 'TECHNICAL' | 'SUPERVISORY' | 'GOVERNANCE';
  level?: 'FOUNDATIONAL' | 'INTERMEDIATE' | 'ADVANCED';
  description?: string;
  modules?: string[];
}

export interface OfficerRosterItem {
  id: string;
  name: string;
  employeeId: string;
  designation: string;
  district: string;
  readinessScore: number;
  status: 'FIELD_READY' | 'TRAINING_REQUIRED' | 'UNDER_EVALUATION';
  lastAssessmentDate: string;
  criticalGapTopic: string;
}

// 1. Pre-configured Profiles
export const DEMO_PROFILES: Record<'INVESTIGATOR' | 'SUPERVISOR', UserProfile> = {
  INVESTIGATOR: {
    id: 'usr_fi_102',
    name: 'Priya Patel',
    employeeId: 'MoSPI-FI-2024-8821',
    role: 'FIELD_INVESTIGATOR',
    designation: 'Field Investigator (FI) - Grade II',
    department: 'National Sample Survey Office (NSSO) - FOD',
    zone: 'Western Zone - Ahmedabad',
    experienceYears: 3,
    readinessScore: 82,
    certifiedStatus: true,
  },
  SUPERVISOR: {
    id: 'usr_rd_001',
    name: 'Dr. R. K. Sharma, ISS',
    employeeId: 'MoSPI-RD-ISS-1998',
    role: 'SUPERVISOR',
    designation: 'Regional Director & District Supervisor',
    department: 'Field Operations Division (Western Headquarters)',
    zone: 'Western Zone - Ahmedabad',
    experienceYears: 18,
    readinessScore: 96,
    certifiedStatus: true,
  },
};

// 2. 4-Domain Competency FRAC Benchmarks
export const INITIAL_COMPETENCIES: CompetencyScore[] = [
  {
    domain: 'Statistical',
    benchmark: 4.0,
    current: 2.2,
    deficit: -1.8,
    criticality: 'CRITICAL',
    topic: 'Consumer Price Index (CPI) Formulas & Weighting',
  },
  {
    domain: 'Technical',
    benchmark: 4.5,
    current: 3.5,
    deficit: -1.0,
    criticality: 'MODERATE',
    topic: 'CAPI Tablet Validation & Geo-tagging Audits',
  },
  {
    domain: 'Digital Governance',
    benchmark: 3.5,
    current: 3.8,
    deficit: 0.3,
    criticality: 'SUFFICIENT',
    topic: 'Data Confidentiality & Official Statistics Act',
  },
  {
    domain: 'Behavioural',
    benchmark: 4.0,
    current: 3.2,
    deficit: -0.8,
    criticality: 'MODERATE',
    topic: 'Field Respondent De-escalation & Survey Ethics',
  },
];

// 3. Official MoSPI Manuals Library
export const MOSPI_MANUALS: MoSPIDocument[] = [
  {
    id: 'doc_plfs_2024',
    title: 'Periodic Labour Force Survey (PLFS) Concept Manual',
    code: 'MoSPI/PLFS/2024-V2',
    category: 'Labour Statistics',
    pages: 142,
    publishedDate: 'January 2024',
    summary: 'Guidelines on Usual Principal Status (UPS), Current Weekly Status (CWS), and household enterprise categorisation.',
    clauseSample: 'Clause 4.1.2: Determination of activity status based on major time criterion over the 365-day reference period.',
  },
  {
    id: 'doc_nss_78',
    title: 'NSS 78th Round Household Guidelines & Sampling Protocols',
    code: 'MoSPI/NSS-78/HH-SPEC',
    category: 'Socio-Economic Surveys',
    pages: 188,
    publishedDate: 'November 2023',
    summary: 'Sampling frames for First Stage Units (FSUs), hamlet-group selection rules, and substitution procedures in rural blocks.',
    clauseSample: 'Clause 2.4.1: If selected FSU village is deserted or submerged, substitution must only follow the circular supervisor protocol.',
  },
  {
    id: 'doc_cpi_2024',
    title: 'Consumer Price Index (CPI-Urban/Rural) Price Collection Manual',
    code: 'MoSPI/CPI/REV-2024',
    category: 'Price & Economic Indices',
    pages: 94,
    publishedDate: 'March 2024',
    summary: 'Specifications on outlet substitution, non-availability of standard quotation items, and seasonal fruit/vegetable adjustments.',
    clauseSample: 'Clause 3.8: When a branded commodity is permanently discontinued in the sample market, select the modal substitute with identical packaging.',
  },
  {
    id: 'doc_capi_tablet',
    title: 'Computer-Assisted Personal Interviewing (CAPI) Audit Manual',
    code: 'MoSPI/CAPI/SYS-09',
    category: 'Digital Survey Systems',
    pages: 68,
    publishedDate: 'August 2024',
    summary: 'Hardware encryption keys, offline sync conflict resolution, timestamp validation, and supervisor scrutiny checklist.',
    clauseSample: 'Clause 5.3: Offline cache validation must show consecutive GPS stamps within 15 meters of designated enumeration block centroids.',
  },
];

// 4. Grounded Practice Questions Master Bank (20 Official Grounded Questions)
export const MASTER_QUESTION_BANK: QuizQuestion[] = [
  {
    id: 'q_01',
    questionNumber: 1,
    questionText: 'Under NSS 78th Round sampling guidelines, what is the mandatory protocol if a selected First Stage Unit (FSU) village is found completely uninhabited or submerged during the survey period?',
    questionHindi: 'एनएसएस 78वें दौर के दिशानिर्देशों के तहत, यदि चयनित पहला चरण इकाई (FSU) गांव पूरी तरह से निर्जन या जलमग्न पाया जाता है, तो अनिवार्य प्रोटोकॉल क्या है?',
    options: [
      { id: 'opt_a', text: 'Arbitrarily select any immediately adjacent village and record in field diary.', textHindi: 'मनमाने ढंग से किसी निकटवर्ती गांव का चयन करें।' },
      { id: 'opt_b', text: 'Follow the circular supervisor protocol and obtain approval before selecting the pre-allocated substitute FSU from the regional sample frame.', textHindi: 'सर्कुलर सुपरवाइजर प्रोटोकॉल का पालन करें और क्षेत्रीय नमूना फ्रेम से पूर्व-आवंटित विकल्प का चयन करने से पहले अनुमोदन प्राप्त करें।' },
      { id: 'opt_c', text: 'Mark the schedule as zero expenditure and conclude the survey without substitution.', textHindi: 'शेड्यूल को शून्य व्यय के रूप में चिह्नित करें और सर्वेक्षण समाप्त करें।' },
      { id: 'opt_d', text: 'Substitute with the nearest urban block within the same district boundary.', textHindi: 'उसी जिले की सीमा के भीतर निकटतम शहरी ब्लॉक से प्रतिस्थापित करें।' },
    ],
    correctAnswerId: 'opt_b',
    explanation: 'Clause 2.4.1 strictly forbids ad-hoc village replacement by investigators. Substitution of an uninhabited or submerged FSU requires supervisor countersign and must follow the random pre-allocated reserve sample list.',
    citation: {
      documentTitle: 'NSS 78th Round Household Guidelines',
      chapter: 'Chapter 2: Sampling Design & Frame Validation',
      page: 27,
      clause: 'Clause 2.4.1 (Deserted & Inaccessible FSU Procedures)',
      rawSnippet: 'In the extreme event that a sample FSU village is depopulated, submerged, or rendered completely inaccessible due to natural calamity, the Field Investigator shall not make informal substitutions. The investigator must report to the Field Supervisor, who shall authorize substitution solely from the designated reserve list according to MoSPI standard protocol.',
    },
    domain: 'Statistical',
    competencyTag: 'Survey Sampling & Replacement Rules',
  },
  {
    id: 'q_02',
    questionNumber: 2,
    questionText: 'In PLFS survey protocols, when determining the Usual Principal Activity Status (UPS) of an individual, which reference criterion is strictly applied?',
    questionHindi: 'पीएलएफएस सर्वेक्षण में, किसी व्यक्ति की सामान्य प्रमुख गतिविधि स्थिति (यूपीएस) का निर्धारण करते समय कौन सा संदर्भ मानदंड लागू किया जाता है?',
    options: [
      { id: 'opt_a', text: 'Activity in which the person spent the major time (relatively long time) during the 365 days preceding the date of survey.', textHindi: 'सर्वेक्षण की तिथि से पहले के 365 दिनों के दौरान व्यक्ति ने प्रमुख समय बिताया हो।' },
      { id: 'opt_b', text: 'Any gainful economic activity pursued for at least 1 hour during the past 7 days.', textHindi: 'पिछले 7 दिनों में कम से कम 1 घंटे के लिए किया गया कोई लाभकारी कार्य।' },
      { id: 'opt_c', text: 'The status declared by the eldest female member regardless of working duration.', textHindi: 'काम की अवधि की परवाह किए बिना सबसे बुजुर्ग महिला सदस्य द्वारा घोषित स्थिति।' },
      { id: 'opt_d', text: 'The occupation registered in the national employment exchange database.', textHindi: 'राष्ट्रीय रोजगार कार्यालय डेटाबेस में पंजीकृत व्यवसाय।' },
    ],
    correctAnswerId: 'opt_a',
    explanation: 'Usual Principal Status (UPS) is determined using the major time criterion over the 365-day reference period, distinguishing it from Current Weekly Status (CWS) which evaluates activity in the past 7 days.',
    citation: {
      documentTitle: 'PLFS Concept Manual 2024',
      chapter: 'Chapter 4: Activity Status Classification',
      page: 41,
      clause: 'Clause 4.1.2 (Major Time Criterion for UPS)',
      rawSnippet: 'The status of activity on which a person spent relatively long time (major time criterion) during the 365 days preceding the date of survey is considered as the Usual Principal Activity Status of the person.',
    },
    domain: 'Statistical',
    competencyTag: 'PLFS UPS/CWS Classification',
  },
  {
    id: 'q_03',
    questionNumber: 3,
    questionText: 'During Computer-Assisted Personal Interviewing (CAPI) on field tablets, what is the maximum allowable GPS timestamp deviation between schedule creation and block centroid verification?',
    questionHindi: 'फील्ड टैबलेट पर सीएपीआई के दौरान, अनुसूची निर्माण और ब्लॉक केंद्र सत्यापन के बीच अधिकतम अनुमेय जीपीएस विचलन क्या है?',
    options: [
      { id: 'opt_a', text: 'Up to 500 meters without scrutiny remarks', textHindi: 'बिना किसी टिप्पणी के 500 मीटर तक' },
      { id: 'opt_b', text: 'Strictly within 15 meters radius of designated enumeration centroid', textHindi: 'निर्दिष्ट गणना केंद्र के 15 मीटर के दायरे में' },
      { id: 'opt_c', text: 'GPS capture is optional if mobile tower triangulation is active', textHindi: 'यदि मोबाइल टॉवर सक्रिय है तो जीपीएस वैकल्पिक है' },
      { id: 'opt_d', text: 'Only verified at the district headquarters office at the end of the month', textHindi: 'केवल महीने के अंत में जिला मुख्यालय पर सत्यापित' },
    ],
    correctAnswerId: 'opt_b',
    explanation: 'To eliminate proxy interviews and maintain audit trails under Mission Karmayogi quality mandates, CAPI requires GPS locks within 15 meters of the designated block centroid during schedule opening.',
    citation: {
      documentTitle: 'CAPI Audit Manual 2024',
      chapter: 'Chapter 5: Geo-Tagging & Quality Audit Protocols',
      page: 53,
      clause: 'Clause 5.3 (Enumeration Block Spatial Accuracy)',
      rawSnippet: 'The CAPI system shall capture automated GPS coordinates upon initiating each schedule. Deviations exceeding 15 meters from the verified enumeration centroid trigger an automatic audit flag for supervisor review.',
    },
    domain: 'Technical',
    competencyTag: 'CAPI Tablet Validation & Geo-tagging Audits',
  },
  {
    id: 'q_04',
    questionNumber: 4,
    questionText: 'When collecting monthly Consumer Price Index (CPI) quotations, if a standard sample brand is permanently discontinued in a selected retail market, what is the surveyor required to do?',
    questionHindi: 'मासिक उपभोक्ता मूल्य सूचकांक (CPI) डेटा एकत्र करते समय, यदि कोई ब्रांड हमेशा के लिए बंद हो जाता है, तो सर्वेक्षक को क्या करना चाहिए?',
    options: [
      { id: 'opt_a', text: 'Leave the price blank and let the central software impute the rate.', textHindi: 'मूल्य को खाली छोड़ दें और सॉफ्टवेयर को गणना करने दें।' },
      { id: 'opt_b', text: 'Select the modal substitute of identical specification and quality, noting the base price link in the CAPI terminal.', textHindi: 'समान विनिर्देश और गुणवत्ता का विकल्प चुनें और बेस प्राइस लिंक नोट करें।' },
      { id: 'opt_c', text: 'Delete the entire commodity item from that market permanently.', textHindi: 'उस बाजार से वस्तु को हमेशा के लिए हटा दें।' },
      { id: 'opt_d', text: 'Record the price of a luxury variant instead.', textHindi: 'इसके बजाय किसी लक्जरी उत्पाद की कीमत दर्ज करें।' },
    ],
    correctAnswerId: 'opt_b',
    explanation: 'The CPI handbook instructs that in cases of permanent obsolescence, the surveyor must pick the most popular (modal) equivalent substitute and establish a spliced link to preserve index continuity.',
    citation: {
      documentTitle: 'CPI Price Collection Manual 2024',
      chapter: 'Chapter 3: Market Substitution Protocols',
      page: 38,
      clause: 'Clause 3.8 (Modal Substitute & Price Splicing)',
      rawSnippet: 'Whenever an identified specification becomes permanently unavailable, the price collector shall replace it with the most commonly sold (modal) substitute of comparable utility and adjust the base price linkage accordingly.',
    },
    domain: 'Statistical',
    competencyTag: 'Consumer Price Index (CPI) Formulas & Weighting',
  },
  {
    id: 'q_05',
    questionNumber: 5,
    questionText: 'Under the Collection of Statistics Act, 2008 and Digital Personal Data Protection mandates, what is the legal obligation of a field investigator regarding respondent household disclosures?',
    questionHindi: 'सांख्यिकी संग्रहण अधिनियम, 2008 के तहत, उत्तरदाता परिवार के खुलासे के संबंध में फील्ड अन्वेषक का कानूनी दायित्व क्या है?',
    options: [
      { id: 'opt_a', text: 'Household records can be shared with local municipal tax collectors upon request.', textHindi: 'मांग पर स्थानीय नगर पालिका को रिकॉर्ड दिया जा सकता है।' },
      { id: 'opt_b', text: 'All personal data is strictly confidential and used solely for statistical aggregation; sharing identifiable details is a punishable offense.', textHindi: 'सभी व्यक्तिगत डेटा पूरी तरह गोपनीय है और इसका उपयोग केवल सांख्यिकीय उद्देश्यों के लिए किया जाता है।' },
      { id: 'opt_c', text: 'Confidentiality applies only to high-income households.', textHindi: 'गोपनीयता केवल उच्च आय वाले परिवारों पर लागू होती है।' },
      { id: 'opt_d', text: 'Data can be published in local newspapers for public notice.', textHindi: 'डेटा को स्थानीय समाचार पत्रों में प्रकाशित किया जा सकता है।' },
    ],
    correctAnswerId: 'opt_b',
    explanation: 'Section 9 of the Collection of Statistics Act prohibits the disclosure of any identifiable personal or enterprise information, preserving absolute citizen trust in national statistics.',
    citation: {
      documentTitle: 'Official Statistics Governance Manual',
      chapter: 'Chapter 1: Legal Compliance & Privacy Framework',
      page: 12,
      clause: 'Section 9 (Confidentiality of Information)',
      rawSnippet: 'No information furnished to any statistical officer under this Act shall be used for any purpose other than for statistical purposes. Any officer who willfully discloses such information to external parties shall be liable for penalty.',
    },
    domain: 'Digital Governance',
    competencyTag: 'Data Confidentiality & Official Statistics Act',
  },
  {
    id: 'q_06',
    questionNumber: 6,
    questionText: 'In NSS household surveys, when an FSU village has an estimated population exceeding 1,200 persons, what structural sampling procedure is mandatory?',
    questionHindi: 'एनएसएस घरेलू सर्वेक्षणों में, जब किसी एफएसयू गांव की अनुमानित जनसंख्या 1,200 से अधिक हो जाती है, तो कौन सी अनिवार्य नमूनाकरण प्रक्रिया लागू होती है?',
    options: [
      { id: 'opt_a', text: 'Survey all households without subdivision.', textHindi: 'बिना उपविभाजन के सभी परिवारों का सर्वेक्षण करें।' },
      { id: 'opt_b', text: 'Form hamlet-groups (hg) of approximately equal population and select two randomly for listing.', textHindi: 'लगभग समान जनसंख्या वाले हेमलेट-समूह (hg) बनाएं और सूचीकरण के लिए यादृच्छिक रूप से दो का चयन करें।' },
      { id: 'opt_c', text: 'Drop the village and replace it with a smaller hamlet.', textHindi: 'गांव को छोड़ दें और इसे किसी छोटे गांव से बदलें।' },
      { id: 'opt_d', text: 'Only survey households residing along the main paved highway.', textHindi: 'केवल मुख्य राजमार्ग के किनारे रहने वाले परिवारों का सर्वेक्षण करें।' },
    ],
    correctAnswerId: 'opt_b',
    explanation: 'Clause 2.2 dictates that large FSUs must be subdivided into hamlet-groups of roughly equal size (typically 300 to 600 population) and two are sampled with probability proportional to size or simple random sampling.',
    citation: {
      documentTitle: 'NSS 78th Round Household Guidelines',
      chapter: 'Chapter 2: Hamlet-Group Formation Protocols',
      page: 19,
      clause: 'Clause 2.2 (Hamlet-Group Selection Criteria)',
      rawSnippet: 'When the estimated present population of a sample village is 1200 or more, hamlet-group formation is mandatory. The FSU shall be divided into equal population segments and two segments selected for listing.',
    },
    domain: 'Statistical',
    competencyTag: 'Survey Sampling & Replacement Rules',
  },
  {
    id: 'q_07',
    questionNumber: 7,
    questionText: 'Under the Current Weekly Status (CWS) approach in PLFS, what is the minimum duration of economic activity required in the past 7 days to classify a person as employed?',
    questionHindi: 'पीएलएफएस में चालू साप्ताहिक स्थिति (सीडब्ल्यूएस) के तहत, किसी व्यक्ति को नियोजित के रूप में वर्गीकृत करने के लिए पिछले 7 दिनों में कम से कम कितनी अवधि की आर्थिक गतिविधि आवश्यक है?',
    options: [
      { id: 'opt_a', text: 'At least 1 hour on any one day during the 7-day reference period.', textHindi: '7 दिनों की संदर्भ अवधि के दौरान किसी भी एक दिन कम से कम 1 घंटा।' },
      { id: 'opt_b', text: 'At least 4 hours per day for at least 4 days.', textHindi: 'कम से कम 4 दिनों के लिए प्रतिदिन कम से कम 4 घंटे।' },
      { id: 'opt_c', text: 'A minimum of 40 cumulative hours in the week.', textHindi: 'सप्ताह में कुल मिलाकर कम से कम 40 घंटे।' },
      { id: 'opt_d', text: 'Only salaried work with a written contract qualifies.', textHindi: 'केवल लिखित अनुबंध वाला वेतनभोगी कार्य ही योग्य है।' },
    ],
    correctAnswerId: 'opt_a',
    explanation: 'Under CWS, priority criterion assigns employed status if the person engaged in any economic activity for at least one hour on any day of the reference week.',
    citation: {
      documentTitle: 'PLFS Concept Manual 2024',
      chapter: 'Chapter 4: Activity Status Classification',
      page: 46,
      clause: 'Clause 4.3 (Priority Criterion in CWS)',
      rawSnippet: 'According to the priority criterion, status of being working gets priority over being seeking or available for work. A person is considered working in CWS if pursuing economic activity for at least 1 hour on any day.',
    },
    domain: 'Statistical',
    competencyTag: 'PLFS UPS/CWS Classification',
  },
  {
    id: 'q_08',
    questionNumber: 8,
    questionText: 'When a field investigator experiences technical tablet lockouts or offline sync failures in CAPI, what is the maximum duration an encrypted schedule can remain unsynced before supervisor alert?',
    questionHindi: 'जब फील्ड अन्वेषक सीएपीआई में टैबलेट लॉकआउट या ऑफलाइन सिंक विफलता का सामना करता है, तो पर्यवेक्षक चेतावनी से पहले एक शेड्यूल कितने समय तक अनसिंक रह सकता है?',
    options: [
      { id: 'opt_a', text: 'Up to 30 calendar days.', textHindi: '30 कैलेंडर दिनों तक।' },
      { id: 'opt_b', text: 'Strictly 48 hours from schedule completion.', textHindi: 'शेड्यूल पूरा होने के ठीक 48 घंटे के भीतर।' },
      { id: 'opt_c', text: 'Until the annual survey cycle concludes.', textHindi: 'जब तक वार्षिक सर्वेक्षण समाप्त नहीं हो जाता।' },
      { id: 'opt_d', text: 'Only after the physical tablet is brought to New Delhi.', textHindi: 'केवल भौतिक टैबलेट को नई दिल्ली लाए जाने के बाद।' },
    ],
    correctAnswerId: 'opt_b',
    explanation: 'Clause 2.4 mandates that completed CAPI schedules must establish cloud sync within 48 hours to preserve cryptographic timestamp audit trails.',
    citation: {
      documentTitle: 'CAPI Audit Manual 2024',
      chapter: 'Chapter 2: Cryptographic Key Management',
      page: 18,
      clause: 'Clause 2.4 (Offline Synchronization Latency)',
      rawSnippet: 'All completed schedules cached in offline storage must be synchronized with the regional server within 48 hours. Lapses trigger automated escalation to the Sub-Divisional Supervisor.',
    },
    domain: 'Technical',
    competencyTag: 'CAPI Tablet Validation & Geo-tagging Audits',
  },
  {
    id: 'q_09',
    questionNumber: 9,
    questionText: 'In rural price collection for CPI-Rural, if seasonal green vegetables are completely absent from a village haat, what price imputing rule applies?',
    questionHindi: 'सीपीआई-ग्रामीण के लिए मूल्य संग्रह में, यदि किसी ग्रामीण हाट से मौसमी हरी सब्जियां पूरी तरह गायब हैं, तो कौन सा नियम लागू होता है?',
    options: [
      { id: 'opt_a', text: 'Carry forward the price from 6 months ago unchanged.', textHindi: '6 महीने पहले की कीमत को बिना किसी बदलाव के आगे बढ़ाएं।' },
      { id: 'opt_b', text: 'Do not carry forward obsolete prices; apply the regional subgroup modal index relative change rule.', textHindi: 'अप्रचलित कीमतों को आगे न बढ़ाएं; क्षेत्रीय उपसमूह सापेक्ष परिवर्तन नियम लागू करें।' },
      { id: 'opt_c', text: 'Enter zero rupees as the price.', textHindi: 'कीमत के रूप में शून्य रुपये दर्ज करें।' },
      { id: 'opt_d', text: 'Invent a fictional price based on memory.', textHindi: 'याददाश्त के आधार पर काल्पनिक मूल्य बनाएं।' },
    ],
    correctAnswerId: 'opt_b',
    explanation: 'Clause 4.2 prohibits static price carryover for highly perishable seasonal food items; imputations must follow the weighted subgroup price relative change.',
    citation: {
      documentTitle: 'CPI Price Collection Manual 2024',
      chapter: 'Chapter 4: Seasonal Perishables Protocol',
      page: 51,
      clause: 'Clause 4.2 (Prohibition of Static Carryover)',
      rawSnippet: 'Static carry-forward of prices for seasonal perishable items is strictly prohibited. Price changes must be estimated through subgroup relative movements across proximate rural markets.',
    },
    domain: 'Statistical',
    competencyTag: 'Consumer Price Index (CPI) Formulas & Weighting',
  },
  {
    id: 'q_10',
    questionNumber: 10,
    questionText: 'Under Section 15 of the Collection of Statistics Act 2008, what is the legal penalty for an officer who willfully falsifies or fabricates survey schedules?',
    questionHindi: 'सांख्यिकी संग्रहण अधिनियम 2008 की धारा 15 के तहत, सर्वेक्षण कार्यक्रम को जानबूझकर गलत या मनगढ़ंत बनाने वाले अधिकारी के लिए क्या कानूनी दंड है?',
    options: [
      { id: 'opt_a', text: 'A verbal warning without written record.', textHindi: 'बिना किसी रिकॉर्ड के मौखिक चेतावनी।' },
      { id: 'opt_b', text: 'Imprisonment for a term which may extend to six months, or fine, or both.', textHindi: 'कारावास जिसे छह महीने तक बढ़ाया जा सकता है, या जुर्माना, या दोनों।' },
      { id: 'opt_c', text: 'Promotion to an administrative office.', textHindi: 'प्रशासनिक कार्यालय में पदोन्नति।' },
      { id: 'opt_d', text: 'Exemption from all future field duties.', textHindi: 'भविष्य के सभी फील्ड कर्तव्यों से छूट।' },
    ],
    correctAnswerId: 'opt_b',
    explanation: 'Section 15 specifies that any statistical officer who knowingly compiles false returns faces punitive imprisonment up to 6 months and statutory fines.',
    citation: {
      documentTitle: 'Official Statistics Governance Manual',
      chapter: 'Chapter 2: Penal Provisions & Field Accountability',
      page: 22,
      clause: 'Section 15 (Penalty for False Returns)',
      rawSnippet: 'If any person engaged in the collection of statistics under this Act willfully falsifies any return or statement, he shall be punishable with imprisonment for a term which may extend to six months or with fine.',
    },
    domain: 'Digital Governance',
    competencyTag: 'Data Confidentiality & Official Statistics Act',
  },
  {
    id: 'q_11',
    questionNumber: 11,
    questionText: 'When sampling households using Circular Systematic Sampling (CSS) with a random start R and interval I, how is the j-th selected household identified?',
    questionHindi: 'यादृच्छिक शुरुआत R और अंतराल I के साथ सर्कुलर सिस्टेमैटिक सैंपलिंग (CSS) का उपयोग करके परिवारों का चयन करते समय, j-वें चयनित परिवार की पहचान कैसे की जाती है?',
    options: [
      { id: 'opt_a', text: 'R + (j - 1) * I, reduced modulo N if greater than N.', textHindi: 'R + (j - 1) * I, यदि N से बड़ा हो तो मॉड्यूलो N द्वारा घटाया जाता है।' },
      { id: 'opt_b', text: 'Always select the first j consecutive households on the village street.', textHindi: 'हमेशा गांव की सड़क पर पहले j लगातार परिवारों का चयन करें।' },
      { id: 'opt_c', text: 'Arbitrary coin toss for every alternate house.', textHindi: 'प्रत्येक वैकल्पिक घर के लिए मनमाना सिक्का उछालना।' },
      { id: 'opt_d', text: 'Highest income household selected j times.', textHindi: 'उच्चतम आय वाले परिवार को j बार चुना जाता है।' },
    ],
    correctAnswerId: 'opt_a',
    explanation: 'Circular systematic sampling calculates each unit as R + (j-1)*I. When the index exceeds the total frame size N, the list wraps circularly by subtracting N.',
    citation: {
      documentTitle: 'NSS 78th Round Household Guidelines',
      chapter: 'Chapter 3: Systematic Random Selection Formulas',
      page: 31,
      clause: 'Clause 3.1 (Circular Selection Formula)',
      rawSnippet: 'In CSS, the j-th sample unit is determined by the formula: U_j = R + (j-1)*I. If U_j > N, then U_j = U_j - N, where R is the random start between 1 and N.',
    },
    domain: 'Statistical',
    competencyTag: 'Survey Sampling & Replacement Rules',
  },
  {
    id: 'q_12',
    questionNumber: 12,
    questionText: 'In Annual Survey of Unincorporated Sector Enterprises (ASUSE), how must an investigator verify whether an enterprise is eligible for survey exclusion as formal sector?',
    questionHindi: 'असंगठित क्षेत्र के उद्यमों के वार्षिक सर्वेक्षण (ASUSE) में, एक अन्वेषक को कैसे सत्यापित करना चाहिए कि क्या कोई उद्यम औपचारिक क्षेत्र के रूप में सर्वेक्षण से बाहर होने के लिए पात्र है?',
    options: [
      { id: 'opt_a', text: 'Check if the enterprise is registered under MCA21 or holds an active formal corporate registration.', textHindi: 'जांचें कि क्या उद्यम MCA21 के तहत पंजीकृत है या सक्रिय कॉर्पोरेट पंजीकरण रखता है।' },
      { id: 'opt_b', text: 'Rely on the verbal statement of the local tea shop owner.', textHindi: 'स्थानीय चाय की दुकान के मालिक के मौखिक बयान पर भरोसा करें।' },
      { id: 'opt_c', text: 'Exclude all shops that have a cement floor.', textHindi: 'उन सभी दुकानों को बाहर रखें जिनका फर्श सीमेंट का है।' },
      { id: 'opt_d', text: 'Include all units regardless of formal corporate status.', textHindi: 'औपचारिक स्थिति की परवाह किए बिना सभी इकाइयों को शामिल करें।' },
    ],
    correctAnswerId: 'opt_a',
    explanation: 'ASUSE covers unincorporated enterprises. Formal corporate entities registered under the Companies Act (MCA21) are excluded as they belong to the ASI formal sector.',
    citation: {
      documentTitle: 'ASUSE Enterprise Guidelines 2024',
      chapter: 'Chapter 1: Coverage & Boundary Rules',
      page: 14,
      clause: 'Clause 1.4 (Formal Sector Exclusion Criteria)',
      rawSnippet: 'Enterprises registered under the Companies Act 2013 and reporting to MCA21 are outside the scope of ASUSE. The investigator shall inspect registration certificates to confirm unincorporated status.',
    },
    domain: 'Statistical',
    competencyTag: 'Survey Sampling & Replacement Rules',
  },
  {
    id: 'q_13',
    questionNumber: 13,
    questionText: 'What is the primary countermeasure implemented in MoSPI CAPI field tablets to prevent unauthorized sideloading of third-party APKs during field surveys?',
    questionHindi: 'फील्ड सर्वेक्षणों के दौरान तृतीय-पक्ष एपीके की अनधिकृत साइडलोडिंग को रोकने के लिए MoSPI CAPI टैबलेट में क्या उपाय लागू किया गया है?',
    options: [
      { id: 'opt_a', text: 'MDM (Mobile Device Management) kiosk mode with USB debugging permanently locked.', textHindi: 'MDM कियोस्क मोड जिसमें USB डिबगिंग स्थायी रूप से लॉक है।' },
      { id: 'opt_b', text: 'Affixing a paper adhesive sticker over the tablet charging port.', textHindi: 'टैबलेट चार्जिंग पोर्ट पर एक पेपर स्टिकर लगाना।' },
      { id: 'opt_c', text: 'Allowing surveyors to install any gaming apps after 6:00 PM.', textHindi: 'सर्वेक्षकों को शाम 6:00 बजे के बाद कोई भी गेमिंग ऐप इंस्टॉल करने की अनुमति देना।' },
      { id: 'opt_d', text: 'Storing tablet passwords on a public bulletin board.', textHindi: 'सार्वजनिक बोर्ड पर टैबलेट पासवर्ड प्रदर्शित करना।' },
    ],
    correctAnswerId: 'opt_a',
    explanation: 'Clause 3.6 requires enterprise MDM configuration in single-app kiosk mode with ADB debugging disabled to ensure tamper-proof data integrity.',
    citation: {
      documentTitle: 'CAPI Audit Manual 2024',
      chapter: 'Chapter 3: Hardware Security Protocols',
      page: 29,
      clause: 'Clause 3.6 (Mobile Device Management Lockdown)',
      rawSnippet: 'All field devices are managed through centralized MDM software. Bootloader access, developer options, and third-party application installations are cryptographically disabled.',
    },
    domain: 'Technical',
    competencyTag: 'CAPI Tablet Validation & Geo-tagging Audits',
  },
  {
    id: 'q_14',
    questionNumber: 14,
    questionText: 'When an eligible household outright refuses to participate in an NSS survey, what is the mandatory sequence of field actions?',
    questionHindi: 'जब कोई पात्र परिवार एनएसएस सर्वेक्षण में भाग लेने से पूरी तरह इंकार कर देता है, तो अनिवार्य फील्ड कार्रवाई क्या है?',
    options: [
      { id: 'opt_a', text: 'Engage in a shouting match and threaten local police action.', textHindi: 'बहस करें और पुलिस कार्रवाई की धमकी दें।' },
      { id: 'opt_b', text: 'Politely explain the national significance of the survey, re-visit with the Field Supervisor, and if refusal persists, document in Form 0.0 with supervisor countersign.', textHindi: 'सर्वेक्षण के राष्ट्रीय महत्व को विनम्रतापूर्वक समझाएं, पर्यवेक्षक के साथ दोबारा मिलें, और यदि इनकार जारी रहता है, तो फॉर्म 0.0 में दर्ज करें।' },
      { id: 'opt_c', text: 'Secretly forge the answers while sitting in a nearby restaurant.', textHindi: 'पास के रेस्तरां में बैठकर गुप्त रूप से उत्तर बनाएं।' },
      { id: 'opt_d', text: 'Delete the entire hamlet from national records.', textHindi: 'राष्ट्रीय रिकॉर्ड से पूरे हेमलेट को हटा दें।' },
    ],
    correctAnswerId: 'opt_b',
    explanation: 'Survey ethics and manual guidelines specify that refusal cases must be addressed through respectful persuasion, supervisor intervention, and official refusal recording in casualty schedules.',
    citation: {
      documentTitle: 'MoSPI Field Ethics & Respondent Manual',
      chapter: 'Chapter 1: Managing Survey Reluctance',
      page: 9,
      clause: 'Clause 1.2 (Protocol for Household Refusal)',
      rawSnippet: 'In case of initial refusal, the investigator shall explain the statutory backing and statistical utility. If reluctance continues, the Field Supervisor must intervene before classifying as casualty.',
    },
    domain: 'Behavioural',
    competencyTag: 'Field Respondent De-escalation & Survey Ethics',
  },
  {
    id: 'q_15',
    questionNumber: 15,
    questionText: 'Under the Index of Industrial Production (IIP), what formula weighting structure is officially applied for compiling sector-level indices?',
    questionHindi: 'औद्योगिक उत्पादन सूचकांक (IIP) के तहत, क्षेत्र-स्तरीय सूचकांकों के संकलन के लिए आधिकारिक तौर पर किस सूत्र का उपयोग किया जाता है?',
    options: [
      { id: 'opt_a', text: 'Weighted arithmetic mean using Laspeyres formula with base-year GVA weights.', textHindi: 'आधार वर्ष जीवीए भार के साथ लासपेयरेस सूत्र का उपयोग करते हुए भारित अंकगणितीय माध्य।' },
      { id: 'opt_b', text: 'Simple unweighted average of factory revenue.', textHindi: 'कारखाने के राजस्व का सरल भारहीन औसत।' },
      { id: 'opt_c', text: 'Random number generation based on electricity consumption.', textHindi: 'बिजली की खपत पर आधारित यादृच्छिक संख्या।' },
      { id: 'opt_d', text: 'Paasche formula using current year export values.', textHindi: 'चालू वर्ष के निर्यात मूल्यों का उपयोग करते हुए पाशे सूत्र।' },
    ],
    correctAnswerId: 'opt_a',
    explanation: 'IIP compiles production indices using Laspeyres formula where item weights are derived from Gross Value Added (GVA) contributions in the base year.',
    citation: {
      documentTitle: 'IIP Compendium 2024',
      chapter: 'Chapter 2: Mathematical Indexing Formulas',
      page: 44,
      clause: 'Clause 2.8 (Laspeyres Compilation Formula)',
      rawSnippet: 'The Index of Industrial Production is computed as a weighted arithmetic mean of production relatives using Laspeyres formula: IIP = [sum(W_i * R_i) / sum(W_i)], where W_i is base-year GVA weight.',
    },
    domain: 'Statistical',
    competencyTag: 'Consumer Price Index (CPI) Formulas & Weighting',
  },
  {
    id: 'q_16',
    questionNumber: 16,
    questionText: 'In household consumer expenditure schedules, what is the defined recall period for durable goods (such as vehicles, refrigerators, and television sets)?',
    questionHindi: 'घरेलू उपभोक्ता व्यय अनुसूचियों में, टिकाऊ वस्तुओं (जैसे वाहन, रेफ्रिजरेटर और टीवी) के लिए निर्धारित स्मरण अवधि क्या है?',
    options: [
      { id: 'opt_a', text: 'Last 30 days only.', textHindi: 'केवल पिछले 30 दिन।' },
      { id: 'opt_b', text: 'Last 365 days preceding the date of survey.', textHindi: 'सर्वेक्षण की तिथि से पूर्व के पिछले 365 दिन।' },
      { id: 'opt_c', text: 'Lifetime expenditure since birth.', textHindi: 'जन्म से लेकर जीवन भर का खर्च।' },
      { id: 'opt_d', text: 'Past 24 hours.', textHindi: 'पिछले 24 घंटे।' },
    ],
    correctAnswerId: 'opt_b',
    explanation: 'Infrequent, high-value purchases of durable goods use a 365-day recall period (Modified Mixed Reference Period - MMRP) to capture smoothed annual household consumption.',
    citation: {
      documentTitle: 'Household Consumer Expenditure Guidelines',
      chapter: 'Chapter 3: Recall Period Specifications',
      page: 35,
      clause: 'Clause 3.2 (MMRP for Durable Goods)',
      rawSnippet: 'For clothing, footwear, education, institutional medical care, and durable goods, data shall be collected with a reference period of 365 days preceding the date of inquiry.',
    },
    domain: 'Statistical',
    competencyTag: 'Survey Sampling & Replacement Rules',
  },
  {
    id: 'q_17',
    questionNumber: 17,
    questionText: 'When interviewing a respondent in an informal household enterprise, how should an investigator handle questions regarding undeclared enterprise revenues?',
    questionHindi: 'किसी अनौपचारिक उद्यम में उत्तरदाता का साक्षात्कार लेते समय, एक अन्वेषक को अघोषित राजस्व से संबंधित प्रश्नों को कैसे संभालना चाहिए?',
    options: [
      { id: 'opt_a', text: 'Reassure the respondent that data cannot be used for taxation or investigation, and maintain strict neutrality.', textHindi: 'उत्तरदाता को आश्वस्त करें कि डेटा का उपयोग कराधान के लिए नहीं किया जा सकता है, और तटस्थता बनाए रखें।' },
      { id: 'opt_b', text: 'Report the enterprise immediately to the Income Tax Department.', textHindi: 'उद्यम की सूचना तुरंत आयकर विभाग को दें।' },
      { id: 'opt_c', text: 'Demand an immediate spot fine from the owner.', textHindi: 'मालिक से तुरंत जुर्माना वसूलें।' },
      { id: 'opt_d', text: 'Refuse to survey the enterprise.', textHindi: 'उद्यम का सर्वेक्षण करने से इनकार करें।' },
    ],
    correctAnswerId: 'opt_a',
    explanation: 'The Collection of Statistics Act guarantees immunity from tax prosecution for survey disclosures; surveyors must instill confidence and maintain non-judgmental neutrality.',
    citation: {
      documentTitle: 'Official Statistics Governance Manual',
      chapter: 'Chapter 1: Legal Immunity & Confidentiality',
      page: 15,
      clause: 'Section 11 (Immunity from Judicial Inspection)',
      rawSnippet: 'No information recorded under this Act shall be admissible as evidence in any court of law against the informant in any criminal or civil proceeding other than for prosecution under this Act.',
    },
    domain: 'Behavioural',
    competencyTag: 'Field Respondent De-escalation & Survey Ethics',
  },
  {
    id: 'q_18',
    questionNumber: 18,
    questionText: 'In CAPI electronic questionnaires, what is the role of automated range validation checks (Hard Checks vs. Soft Checks)?',
    questionHindi: 'सीएपीआई इलेक्ट्रॉनिक प्रश्नावली में, स्वचालित सत्यापन जांच (हार्ड चेक बनाम सॉफ्ट चेक) की क्या भूमिका है?',
    options: [
      { id: 'opt_a', text: 'Hard checks prevent schedule progression for impossible values; soft checks flag unusual values requiring explicit justification.', textHindi: 'हार्ड चेक असंभव मूल्यों के लिए आगे बढ़ने से रोकते हैं; सॉफ्ट चेक असामान्य मूल्यों को चिह्नित करते हैं।' },
      { id: 'opt_b', text: 'Both checks automatically shut down the tablet immediately.', textHindi: 'दोनों चेक टैबलेट को तुरंत बंद कर देते हैं।' },
      { id: 'opt_c', text: 'Checks are decorative and can be ignored without remarks.', textHindi: 'जांच केवल सजावटी हैं और इन पर ध्यान नहीं दिया जाना चाहिए।' },
      { id: 'opt_d', text: 'Hard checks only apply to urban male respondents.', textHindi: 'हार्ड चेक केवल शहरी पुरुष उत्तरदाताओं पर लागू होते हैं।' },
    ],
    correctAnswerId: 'opt_a',
    explanation: 'Hard checks stop survey errors (e.g. child age 5 with degree), while soft checks warn against plausible outliers and require field notes.',
    citation: {
      documentTitle: 'CAPI Audit Manual 2024',
      chapter: 'Chapter 4: Error Scrutiny & In-line Validations',
      page: 47,
      clause: 'Clause 4.1 (Hard and Soft Logic Traps)',
      rawSnippet: 'Hard validation errors halt schedule completion until logical reconciliation. Soft flags require mandatory surveyor remarks explaining exceptional field circumstances.',
    },
    domain: 'Technical',
    competencyTag: 'CAPI Tablet Validation & Geo-tagging Audits',
  },
  {
    id: 'q_19',
    questionNumber: 19,
    questionText: 'In the Time Use Survey (TUS), how is unpaid domestic household work quantified and classified under the International Classification of Activities for Time-Use Statistics (ICATUS)?',
    questionHindi: 'टाइम यूज सर्वे (टीयूएस) में, अवैतनिक घरेलू काम को आईसीएटीयूएस के तहत कैसे वर्गीकृत किया जाता है?',
    options: [
      { id: 'opt_a', text: 'Recorded in 30-minute time slots and classified under System of National Accounts (SNA) production boundary accounts.', textHindi: '30 मिनट के स्लॉट में दर्ज किया गया और एसएनए उत्पादन सीमा खातों के तहत वर्गीकृत किया गया।' },
      { id: 'opt_b', text: 'Disregarded entirely as it has no cash wage.', textHindi: 'पूरी तरह से नजरअंदाज किया जाता है क्योंकि इसका कोई नकद वेतन नहीं है।' },
      { id: 'opt_c', text: 'Assumed to be zero hours for all rural homemakers.', textHindi: 'सभी ग्रामीण महिलाओं के लिए शून्य घंटे माना जाता है।' },
      { id: 'opt_d', text: 'Counted only if performed between midnight and 4:00 AM.', textHindi: 'केवल तभी गिना जाता है जब आधी रात के बाद किया जाए।' },
    ],
    correctAnswerId: 'opt_a',
    explanation: 'TUS meticulously accounts for unpaid caregiving, cooking, and maintenance in 30-minute intervals to measure uncounted national economic contribution.',
    citation: {
      documentTitle: 'Time Use Survey Guidelines 2024',
      chapter: 'Chapter 2: ICATUS Activity Mapping',
      page: 28,
      clause: 'Clause 2.6 (Unpaid Care Work Classification)',
      rawSnippet: 'Unpaid domestic services for household members are documented using 30-minute time slots to facilitate accurate compilation of Extended SNA satellite accounts.',
    },
    domain: 'Statistical',
    competencyTag: 'PLFS UPS/CWS Classification',
  },
  {
    id: 'q_20',
    questionNumber: 20,
    questionText: 'Under Mission Karmayogi principles, what continuous learning milestone is expected of a Field Investigator before deploying to specialized survey rounds?',
    questionHindi: 'मिशन कर्मयोगी सिद्धांतों के तहत, विशेष सर्वेक्षण दौरों में जाने से पहले एक फील्ड अन्वेषक से किस निरंतर सीखने के मील के पत्थर की अपेक्षा की जाती है?',
    options: [
      { id: 'opt_a', text: 'Completion of certified iGOT competency modules and verified diagnostic score above 70% threshold.', textHindi: 'प्रमाणित आईजीओटी मॉड्यूल पूरा करना और 70% से अधिक सत्यापित स्कोर प्राप्त करना।' },
      { id: 'opt_b', text: 'Merely signing the physical attendance register on survey day.', textHindi: 'सर्वेक्षण के दिन केवल भौतिक उपस्थिति रजिस्टर पर हस्ताक्षर करना।' },
      { id: 'opt_c', text: 'Waiting for 10 years of seniority without training.', textHindi: 'बिना प्रशिक्षण के 10 साल की वरिष्ठता की प्रतीक्षा करना।' },
      { id: 'opt_d', text: 'Purchasing a private guide book from a local market.', textHindi: 'स्थानीय बाजार से एक निजी गाइड खरीदना।' },
    ],
    correctAnswerId: 'opt_a',
    explanation: 'Mission Karmayogi competency mandates mandate pre-field certification through grounded assessment benchmarking on portals like Pragati AI and iGOT Karmayogi.',
    citation: {
      documentTitle: 'Mission Karmayogi Capacity Building Framework',
      chapter: 'Chapter 1: Role Competency Profiling',
      page: 8,
      clause: 'Section 4 (Pre-Deployment Field Readiness Certification)',
      rawSnippet: 'All frontline operational staff must attain verified FRAC benchmark levels through accredited digital learning pathways prior to commencement of specialized field collection.',
    },
    domain: 'Behavioural',
    competencyTag: 'Field Respondent De-escalation & Survey Ethics',
  },
];

// Helper function to return exact requested question count (5, 10, 15, or 20)
export const getQuestionsForQuiz = (docTitle: string, count: number): QuizQuestion[] => {
  const safeCount = Math.min(Math.max(count, 5), MASTER_QUESTION_BANK.length);
  const selected = MASTER_QUESTION_BANK.slice(0, safeCount);

  // Return questions customized for the target document
  return selected.map((q, idx) => ({
    ...q,
    questionNumber: idx + 1,
    citation: {
      ...q.citation,
      documentTitle: docTitle || q.citation.documentTitle,
    },
  }));
};

export const SAMPLE_QUIZ_QUESTIONS = MASTER_QUESTION_BANK.slice(0, 10);

// 5. Official iGOT Karmayogi & NSSTA Accredited Courses (Comprehensive 16-Course Catalog)
export const IGOT_COURSES: IGOTCourse[] = [
  // ==========================================
  // SUPERVISOR & LEADERSHIP CADRE TRACK
  // ==========================================
  {
    id: 'igot_sup_01',
    title: 'Supervisory Inspection & Scrutiny Protocols for FOD Officers',
    provider: 'NSSTA (TPAC Approved)',
    duration: '3.5 Hours',
    competencyAddressed: 'Field Scrutiny & Data Quality Control',
    gapBridgedLevels: 'Bridges Supervisory Deficit to Level 4.8',
    rating: 4.9,
    enrolledCount: 1850,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['Supervisory', 'FOD Inspection', 'Data Quality', 'NSSTA'],
    targetRole: 'SUPERVISOR',
    category: 'SUPERVISORY',
    level: 'ADVANCED',
    description: 'Master operational procedures for field inspection, spot-checking of schedules, and non-sampling error reduction in national statistical surveys.',
    modules: [
      'Module 1: Principles of 10% Independent Supervisory Resurvey',
      'Module 2: Scrutiny of CAPI Telemetry Logs and GPS Cluster Accuracy',
      'Module 3: Non-sampling Error Detection and Field Correction Orders',
      'Module 4: Post-enumeration Scrutiny Protocol for FOD Regional Directors'
    ],
  },
  {
    id: 'igot_sup_02',
    title: 'First Stage Unit (FSU) Frame Validation & Replacement Auditing',
    provider: 'NSSTA (TPAC Approved)',
    duration: '2.5 Hours',
    competencyAddressed: 'Sampling Frame Audit & Administrative Governance',
    gapBridgedLevels: 'Bridges Frame Deficit to Level 4.5',
    rating: 4.8,
    enrolledCount: 1240,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['Supervisory', 'Sampling Design', 'NSSO', 'Compliance'],
    targetRole: 'SUPERVISOR',
    category: 'SUPERVISORY',
    level: 'ADVANCED',
    description: 'Protocol compliance for approving FSU substitutions in uninhabited or flooded villages, hamlet-group formation, and sample frame verification.',
    modules: [
      'Module 1: Legal Criteria for Declaring FSUs Inaccessible or Deserted',
      'Module 2: Reserve Sample Allocation from National Master Sampling Frame',
      'Module 3: Hamlet-Group and Sub-Block Equalization Formulas',
      'Module 4: Countersigning Replacement Authorizations in MoSPI Portal'
    ],
  },
  {
    id: 'igot_sup_03',
    title: 'Division Workforce Capacity Building & Karmayogi Training Deployment',
    provider: 'Karmayogi Bharat',
    duration: '2.0 Hours',
    competencyAddressed: 'Workforce Diagnostics & Skill Gap Remediation',
    gapBridgedLevels: 'Bridges HR Governance Deficit to Level 4.0',
    rating: 4.7,
    enrolledCount: 2100,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['Supervisory', 'Mission Karmayogi', 'DoPT', 'Capacity Building'],
    targetRole: 'SUPERVISOR',
    category: 'SUPERVISORY',
    level: 'INTERMEDIATE',
    description: 'Strategic deployment of targeted learning pathways using division heatmap analytics to eliminate regional competency bottlenecks.',
    modules: [
      'Module 1: Analyzing Competency Heatmaps for District Operations',
      'Module 2: Automated Dispatch of Mandatory Retest Circulars',
      'Module 3: Mentoring Field Investigators on Borderline Proficiency',
      'Module 4: Mission Karmayogi Annual Competency Auditing'
    ],
  },
  {
    id: 'igot_sup_04',
    title: 'Automated Data Scrutiny & Anomaly Detection in Official Portals',
    provider: 'MoSPI In-House',
    duration: '3.0 Hours',
    competencyAddressed: 'Digital Data Validation & Outlier Verification',
    gapBridgedLevels: 'Bridges Statistical Validation to Level 4.5',
    rating: 4.8,
    enrolledCount: 980,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['Supervisory', 'ESD', 'Outlier Audit', 'Automation'],
    targetRole: 'SUPERVISOR',
    category: 'TECHNICAL',
    level: 'ADVANCED',
    description: 'Techniques for identifying abnormal price spikes, fictitious household listings, and outlier ratios in electronic field submissions.',
    modules: [
      'Module 1: Setting Tolerance Bounds for Consumer Commodities',
      'Module 2: Flagging Geo-location Deviations and Speed Inconsistencies',
      'Module 3: Rejection Rules and Schedule Return Workflows',
      'Module 4: Statistical Quality Certification for Division Releases'
    ],
  },

  // ==========================================
  // FIELD INVESTIGATOR CORE TRACK
  // ==========================================
  {
    id: 'igot_cpi_01',
    title: 'Advanced Methodologies in CPI Index Calculation & Price Collection',
    provider: 'NSSTA (TPAC Approved)',
    duration: '2.5 Hours',
    competencyAddressed: 'Consumer Price Index (CPI) Formulas & Weighting',
    gapBridgedLevels: 'Bridges -1.8 Level Deficit to Level 4.0',
    rating: 4.8,
    enrolledCount: 3420,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['Field Investigator', 'Price Statistics', 'Weighting Protocols', 'NSSTA'],
    targetRole: 'FIELD_INVESTIGATOR',
    category: 'STATISTICAL',
    level: 'INTERMEDIATE',
    description: 'In-depth protocols for weekly market price collection, quotation validation, modal commodity substitution, and base-price linking.',
    modules: [
      'Module 1: Basket Structure & Classification of Individual Consumption (COICOP)',
      'Module 2: Handling Temporary & Permanent Commodity Non-Availability',
      'Module 3: Laspeyres Price Relatives and Geometric Mean Imputation',
      'Module 4: Quality Adjustment Techniques during Brand Substitution'
    ],
  },
  {
    id: 'igot_capi_02',
    title: 'Digital Quality Auditing & Error Handling in CAPI Field Tablets',
    provider: 'Karmayogi Bharat',
    duration: '1.5 Hours',
    competencyAddressed: 'CAPI Tablet Validation & Geo-tagging Audits',
    gapBridgedLevels: 'Bridges -1.0 Level Deficit to Level 4.5',
    rating: 4.9,
    enrolledCount: 5100,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['Field Investigator', 'Digital Surveys', 'FOD', 'Data Quality'],
    targetRole: 'FIELD_INVESTIGATOR',
    category: 'TECHNICAL',
    level: 'FOUNDATIONAL',
    description: 'Field-ready training on managing CAPI tablets, geo-fencing validations, offline data synchronization, and error handling during door-to-door enumeration.',
    modules: [
      'Module 1: Tablet Initialization and Offline Cryptographic Encryption',
      'Module 2: Real-time Geo-fencing & Coordinate Locking in Rural FSUs',
      'Module 3: In-survey Validation Filters & Soft/Hard Error Resolution',
      'Module 4: Safe Offline-to-Cloud Sync via FOD Data Gateways'
    ],
  },
  {
    id: 'igot_samp_03',
    title: 'Official Sampling Design & Random FSU Replacement Protocols',
    provider: 'NSSTA (TPAC Approved)',
    duration: '3.0 Hours',
    competencyAddressed: 'Survey Sampling & Replacement Rules',
    gapBridgedLevels: 'Addresses Advanced FSU Verification',
    rating: 4.7,
    enrolledCount: 2890,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['Field Investigator', 'NSSO', 'Socio-Economic Surveys', 'Sampling'],
    targetRole: 'FIELD_INVESTIGATOR',
    category: 'STATISTICAL',
    level: 'INTERMEDIATE',
    description: 'Operational guidelines on First Stage Unit identification, boundary delineation, hamlet-group formation, and standard replacement procedures.',
    modules: [
      'Module 1: Frame Reading and Boundary Demarcation via Village Cadastral Maps',
      'Module 2: Criterion for Hamlet-Group Division by Population Slopes',
      'Module 3: Random Number Table Execution for Second Stage Stratification',
      'Module 4: Strict Anti-Substitution Mandates without Supervisor Sanction'
    ],
  },
  {
    id: 'igot_plfs_05',
    title: 'Periodic Labour Force Survey (PLFS): Activity Status Determination',
    provider: 'NSSTA (TPAC Approved)',
    duration: '2.5 Hours',
    competencyAddressed: 'PLFS UPS/CWS Classification',
    gapBridgedLevels: 'Bridges -1.4 Level Deficit to Level 4.2',
    rating: 4.9,
    enrolledCount: 3950,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['Field Investigator', 'PLFS', 'Employment', 'Classification'],
    targetRole: 'FIELD_INVESTIGATOR',
    category: 'STATISTICAL',
    level: 'INTERMEDIATE',
    description: 'Comprehensive manual on classifying Usual Principal Status (UPS), Subsidiary Status (SS), and Current Weekly Status (CWS) using the major time criterion.',
    modules: [
      'Module 1: Major Time Criterion (365-day reference period) for UPS',
      'Module 2: Subsidiary Status Identification (30 days economic activity)',
      'Module 3: Current Weekly Status (1-hour economic activity rule)',
      'Module 4: Recording Industry/Occupation via National Industrial Classification (NIC)'
    ],
  },
  {
    id: 'igot_asuse_06',
    title: 'Annual Survey of Unincorporated Enterprises (ASUSE): Schedule 1.0 Audit',
    provider: 'MoSPI In-House',
    duration: '3.0 Hours',
    competencyAddressed: 'Enterprise Financial Records & Balance Sheet Scrutiny',
    gapBridgedLevels: 'Bridges Enterprise Deficit to Level 4.0',
    rating: 4.8,
    enrolledCount: 2200,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['Field Investigator', 'ASUSE', 'Enterprise Survey', 'Gross Value Added'],
    targetRole: 'FIELD_INVESTIGATOR',
    category: 'STATISTICAL',
    level: 'ADVANCED',
    description: 'How to extract Gross Value Added (GVA), operating expenses, fixed assets, and employment figures from informal and micro-enterprise balance sheets.',
    modules: [
      'Module 1: Distinguishing Own Account Enterprises (OAE) vs Establishments',
      'Module 2: Computation of Operating Surplus and Factor Incomes',
      'Module 3: Imputation Rules for Mixed Household/Business Expenditures',
      'Module 4: Schedule 1.0 Data Validation & Consistency Checks'
    ],
  },
  {
    id: 'igot_hces_07',
    title: 'Household Consumption Expenditure Survey (HCES): Valuation Protocols',
    provider: 'NSSTA (TPAC Approved)',
    duration: '2.5 Hours',
    competencyAddressed: 'Consumption Expenditure Estimation',
    gapBridgedLevels: 'Bridges Consumption Deficit to Level 4.0',
    rating: 4.7,
    enrolledCount: 3100,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['Field Investigator', 'HCES', 'Household Survey', 'Valuation'],
    targetRole: 'FIELD_INVESTIGATOR',
    category: 'STATISTICAL',
    level: 'INTERMEDIATE',
    description: 'Valuation rules for food, clothing, durable goods, home-grown produce consumption, and social welfare transfer benefits across recall periods.',
    modules: [
      'Module 1: Reference Periods: 7-day vs 30-day vs 365-day Recall Schedules',
      'Module 2: Imputing Values for Home-grown Agriculture and Livestock Products',
      'Module 3: Accounting for Free Foodgrains under PMGKAY and PDS Subsidies',
      'Module 4: Cross-verifying Monthly Per Capita Expenditure (MPCE)'
    ],
  },

  // ==========================================
  // STATISTICAL CADRE (JSO / SSO) TRACK
  // ==========================================
  {
    id: 'igot_stat_08',
    title: 'Stratified Multi-Stage Sampling & Probability Proportional to Size (PPS)',
    provider: 'NSSTA (TPAC Approved)',
    duration: '4.0 Hours',
    competencyAddressed: 'Advanced Sampling & Estimation Theory',
    gapBridgedLevels: 'Bridges Statistical Theory to Level 5.0',
    rating: 4.9,
    enrolledCount: 1650,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['Statistical Cadre', 'Sampling Theory', 'PPS', 'JSO / SSO'],
    targetRole: 'JSO_SSO',
    category: 'STATISTICAL',
    level: 'ADVANCED',
    description: 'Mathematical formulation of sample selection, inverse probability weighting, design effects, and standard error calculation for national rounds.',
    modules: [
      'Module 1: First Stage Sampling with PPS using Census House Count Weights',
      'Module 2: Circular Systematic Sampling with Linear Interpolation',
      'Module 3: Multiplier Generation & Sub-sample Estimation Formulae',
      'Module 4: Pooled Central and State Sample Tabulation Techniques'
    ],
  },
  {
    id: 'igot_stat_09',
    title: 'National Accounts & Index Number Calculation Fundamentals',
    provider: 'MoSPI In-House',
    duration: '3.0 Hours',
    competencyAddressed: 'Macro-economic Indicators & National Accounts',
    gapBridgedLevels: 'Bridges National Accounts to Level 4.5',
    rating: 4.8,
    enrolledCount: 1420,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['Statistical Cadre', 'National Accounts', 'GDP Compilation', 'Index Numbers'],
    targetRole: 'JSO_SSO',
    category: 'STATISTICAL',
    level: 'ADVANCED',
    description: 'Integration of field survey estimates into Gross Domestic Product (GDP), Index of Industrial Production (IIP), and Wholesale Price Index (WPI).',
    modules: [
      'Module 1: Linking Survey Aggregates to System of National Accounts (SNA 2008)',
      'Module 2: Chain-linking and Splicing Old and New Series Indices',
      'Module 3: Deflator Construction for Constant Price GDP Estimation',
      'Module 4: Quality Assurance and Dissemination Timelines'
    ],
  },

  // ==========================================
  // GOVERNANCE, ETHICS & DATA PRIVACY TRACK
  // ==========================================
  {
    id: 'igot_gov_04',
    title: 'Official Statistics Act 2008 & Legal Obligations of Surveyors',
    provider: 'DoPT',
    duration: '1.5 Hours',
    competencyAddressed: 'Data Confidentiality & Official Statistics Act',
    gapBridgedLevels: 'Governance Certification Level 4.5',
    rating: 4.8,
    enrolledCount: 6400,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['All Cadres', 'DoPT', 'Legal Mandates', 'Ethics'],
    targetRole: 'ALL',
    category: 'GOVERNANCE',
    level: 'FOUNDATIONAL',
    description: 'Statutory rules governing informant confidentiality, prohibition of non-statistical usage, penalties for disclosure, and citizen data rights.',
    modules: [
      'Module 1: Provisions of Collection of Statistics Act, 2008 & 2017 Amendment',
      'Module 2: Absolute Immunity of Informant Data from Legal Subpoena',
      'Module 3: Penalties for Non-compliance or Intentional Data Falsification',
      'Module 4: Official Identity Protocols and Investigator Credentials'
    ],
  },
  {
    id: 'igot_gov_10',
    title: 'Digital Personal Data Protection (DPDP) Act Compliance in Surveys',
    provider: 'Karmayogi Bharat',
    duration: '2.0 Hours',
    competencyAddressed: 'Citizen Privacy & Data Protection Compliance',
    gapBridgedLevels: 'Bridges Privacy Compliance to Level 4.5',
    rating: 4.9,
    enrolledCount: 4800,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['All Cadres', 'DPDP Act', 'Digital Governance', 'Privacy'],
    targetRole: 'ALL',
    category: 'GOVERNANCE',
    level: 'INTERMEDIATE',
    description: 'Adhering to Digital Personal Data Protection mandates during digital CAPI enumeration, notice issuance, and secure data transit.',
    modules: [
      'Module 1: Principles of Data Minimization in Demographic Enquiries',
      'Module 2: Informant Consent Scripts and Multilingual Notice Delivery',
      'Module 3: Secure Anonymization and Cryptographic Field Hashes',
      'Module 4: Handling Data Subject Enquiries and Rectification Rights'
    ],
  },
  {
    id: 'igot_beh_11',
    title: 'Field Respondent De-escalation & Interview Ethics',
    provider: 'DoPT',
    duration: '1.5 Hours',
    competencyAddressed: 'Respondent De-escalation & Survey Ethics',
    gapBridgedLevels: 'Bridges Behavioural Deficit to Level 4.0',
    rating: 4.7,
    enrolledCount: 5600,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['All Cadres', 'Field Communication', 'Ethics', 'De-escalation'],
    targetRole: 'ALL',
    category: 'GOVERNANCE',
    level: 'FOUNDATIONAL',
    description: 'Techniques for overcoming survey fatigue, building rapport in sensitive households, handling resistant respondents, and respectful engagement.',
    modules: [
      'Module 1: Establishing Credibility and Government Legitimacy in Remote FSUs',
      'Module 2: Overcoming Non-Response in Urban Gated Communities',
      'Module 3: De-escalation Techniques for Emotionally Sensitive Enquiries',
      'Module 4: Gender-sensitive Interview Protocols for Female Informants'
    ],
  },
  {
    id: 'igot_tech_12',
    title: 'Cybersecurity Best Practices & Mobile Device Management (MDM) for CAPI',
    provider: 'Karmayogi Bharat',
    duration: '1.5 Hours',
    competencyAddressed: 'Mobile Device Security & Data Encryption',
    gapBridgedLevels: 'Bridges Device Security to Level 4.5',
    rating: 4.8,
    enrolledCount: 4200,
    externalUrl: 'https://igotkarmayogi.gov.in/',
    tags: ['Technical', 'Cybersecurity', 'CAPI Tablets', 'Encryption'],
    targetRole: 'ALL',
    category: 'TECHNICAL',
    level: 'FOUNDATIONAL',
    description: 'Mandatory device security protocols, multi-factor authentication, remote device wiping in case of field loss, and secure SIM APN configurations.',
    modules: [
      'Module 1: Biometric and PIN Lockdown Protocols for Government Tablets',
      'Module 2: Dedicated APN Connectivity and Public Wi-Fi Avoidance',
      'Module 3: Immediate Reporting & Remote Wipe Protocols for Lost Hardware',
      'Module 4: Regular Security Patches and Firmware Integrity Verification'
    ],
  },
];


// 6. Supervisor Roster for Western Division
export const SUPERVISOR_DIVISION_ROSTER: OfficerRosterItem[] = [
  {
    id: 'roster_01',
    name: 'Priya Patel',
    employeeId: 'MoSPI-FI-2024-8821',
    designation: 'Field Investigator - Gr II',
    district: 'Ahmedabad Urban',
    readinessScore: 82,
    status: 'FIELD_READY',
    lastAssessmentDate: 'Yesterday',
    criticalGapTopic: 'CPI Formulas (-1.8)',
  },
  {
    id: 'roster_02',
    name: 'Anil Deshmukh',
    employeeId: 'MoSPI-FI-2023-4412',
    designation: 'Field Investigator - Gr I',
    district: 'Vadodara Rural',
    readinessScore: 54,
    status: 'TRAINING_REQUIRED',
    lastAssessmentDate: '3 days ago',
    criticalGapTopic: 'CAPI Tablet Offline Sync (-2.2)',
  },
  {
    id: 'roster_03',
    name: 'Sunita Rao',
    employeeId: 'MoSPI-JSO-2022-1102',
    designation: 'Junior Statistical Officer',
    district: 'Surat Central',
    readinessScore: 91,
    status: 'FIELD_READY',
    lastAssessmentDate: 'Today',
    criticalGapTopic: 'None (Certified Master)',
  },
  {
    id: 'roster_04',
    name: 'Kavita Verma',
    employeeId: 'MoSPI-FI-2024-9031',
    designation: 'Field Investigator - Gr II',
    district: 'Rajkot North',
    readinessScore: 58,
    status: 'TRAINING_REQUIRED',
    lastAssessmentDate: '1 week ago',
    criticalGapTopic: 'CPI Commodity Substitution (-2.0)',
  },
  {
    id: 'roster_05',
    name: 'Manoj Kumar',
    employeeId: 'MoSPI-SSO-2019-3321',
    designation: 'Senior Statistical Officer',
    district: 'Gandhinagar Administrative',
    readinessScore: 88,
    status: 'FIELD_READY',
    lastAssessmentDate: '2 days ago',
    criticalGapTopic: 'FSU Geo-fencing Scrutiny (-0.5)',
  },
];
