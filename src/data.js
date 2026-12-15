// Single source of truth for portfolio content.
// Used by the React app (src/) and by scripts/build-papers.mjs, which generates
// static Google Scholar landing pages, sitemap.xml and robots.txt.

export const SITE_URL = 'https://mahgoub-portfolio.vercel.app';

export const person = {
  fullName: 'Mahgoub Osman Mahgoub Abdelrahim',
  shortName: 'Mahgoub Abdelrahim',
  role: 'Sociological & Anthropological Researcher | Human Resource Management Graduate',
  focus: 'Informal governance, gender and conflict in Sudan',
  email: 'mahgoubosman2024@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mahgoub-abdelrahim-742188322',
  location: 'Alor Setar, Kedah, Malaysia',
  cv: '/cv/Mahgoub_Abdelrahim_CV.pdf',
  portrait: '/media/mahgoub-portrait',
  university: 'Albukhary International University',
};

export const stats = [
  { value: '4', label: 'Papers & preprints' },
  { value: '7×', label: "Dean's List, AIU" },
  { value: 'RM 11,000', label: 'Social business seed grant' },
  { value: '2', label: 'Open University courses' },
];

export const agenda = [
  {
    n: '01',
    title: 'Everyday statecraft without recognition',
    body:
      'How women-led NGOs and local civic bodies in Kassala and Gedaref take over the routine work of the state — allocating water, keeping the records that stand in for a civil registry, routing protection cases — while remaining formally unrecognised.',
    link: { label: 'Governing in the Gaps (SSRN, 2026)', href: '#paper-governing-in-the-gaps' },
  },
  {
    n: '02',
    title: 'Political economy of war and rural livelihoods',
    body:
      "How the 2023–2025 war broke Sudan's agrifood system: the centralisation trap that ties farms to Khartoum-based fuel, finance and logistics, the depletion of household assets, and the gendered burden of survival.",
    link: { label: 'Conflict & agricultural households (Zenodo, 2026)', href: '#paper-sudan-agricultural-households' },
  },
  {
    n: '03',
    title: 'Quantitative methods, used with care',
    body:
      'Machine learning and topological data analysis as tools for social questions — with explicit attention to when a model genuinely signals change, when it only reports noise, and what algorithmic bias costs the people being classified.',
    link: { label: 'Predictive vs. topological robustness (preprint, 2026)', href: '#paper-topological-robustness' },
  },
];

export const positionality =
  'My research question grew out of administrative work with a UN-registered women’s empowerment NGO in Eastern Sudan. Governing in the Gaps is a conceptual, document-based article: it reports no interview or beneficiary data, because active conflict makes field research there neither feasible nor ethical. Practitioner experience shaped the questions I ask; the evidence comes from triangulating IOM, UNFPA, UNDP, ILO and UN Women reporting. Partner organisations and the people they serve are not named here, for their safety.';

export const topics = [
  { id: 'all', label: 'All' },
  { id: 'governance', label: 'Governance & conflict' },
  { id: 'economy', label: 'Political economy' },
  { id: 'quant', label: 'Quantitative & AI' },
];

export const papers = [
  {
    slug: 'governing-in-the-gaps',
    topic: 'governance',
    featured: true,
    status: 'Working paper',
    venue: 'SSRN Scholarly Paper No. 7458865',
    publisher: 'SSRN',
    year: 2026,
    date: '2026',
    role: 'Sole author',
    title:
      'Governing in the Gaps: Women-Led NGOs, Everyday Statecraft, and the Politics of Non-Recognition in Wartime Eastern Sudan',
    authors: ['Mahgoub Osman Mahgoub Abdelrahim'],
    apaAuthors: 'Abdelrahim, M. O. M.',
    doi: '10.2139/ssrn.7458865',
    pdf: '/papers/governing-in-the-gaps/Abdelrahim_2026_Governing_in_the_Gaps_SSRN_7458865.pdf',
    pages: 22,
    keywords: ['Anthropology of the state', 'Humanitarianism', 'Feminist political economy', 'Sudan'],
    summary:
      'Draws on the anthropology of the state, critical humanitarian studies and feminist political economy to examine how UN-registered women’s empowerment NGOs in Kassala and Gedaref operate as sites of everyday statecraft amid wartime state hollowing. The paper introduces the concept of governance without recognition and sets out three interlocking administrative registers: water allocation as distributive authority, educational record-keeping as a substitute civil registry, and protection referral as shadow justice. Each is triangulated against IOM, UNFPA, UNDP, ILO and UN Women reporting.',
  },
  {
    slug: 'sudan-agricultural-households',
    topic: 'economy',
    status: 'Research report',
    venue: 'Zenodo',
    publisher: 'Zenodo',
    year: 2026,
    date: '2026',
    role: 'First author',
    title:
      'The Impact of Conflict on Sudanese Agricultural Households: Structural Challenges and Strategic Pathways for National Economic Growth',
    authors: ['Mahgoub Osman Mahgoub Abdelrahim', 'Alsadig Mohamed Alsadig'],
    apaAuthors: 'Abdelrahim, M. O. M., & Alsadig, A. M.',
    doi: '10.5281/zenodo.19508765',
    pdf: '/papers/sudan-agricultural-households/Abdelrahim_2026_Agricultural_Economics_Sudan_Zenodo.pdf',
    pages: 5,
    keywords: ['Agrifood systems', 'Conflict economics', 'Rural livelihoods', 'Sudan'],
    summary:
      "A political-economy companion to the governance research, analysing how the 2023–2025 war disrupted Sudan's agrifood system. It describes a centralisation trap linking rural production to Khartoum-based fuel, finance and logistics, traces the depletion of household productive assets and the gendered burdens of survival, and proposes a decentralised recovery built on off-grid solar irrigation, regional value-addition hubs, digital micro-finance and locally coordinated governance.",
  },
  {
    slug: 'topological-robustness',
    topic: 'quant',
    status: 'Preprint · under review',
    venue: 'Research Square (under review at The Journal of Supercomputing)',
    publisher: 'Research Square',
    year: 2026,
    date: '2026-10-08',
    role: 'Co-author',
    title:
      'Mapping the Crossover Point Between Predictive and Topological Robustness: A Seed-Replicated Comparative Study of Stochastic and Topological Data Analysis Across Geometric, Latent, and Tabular Domains',
    authors: ['Mahgoub Abdelrahim', 'Khadiga Abdelkarim', 'Baraa Eltayeb'],
    apaAuthors: 'Abdelrahim, M., Abdelkarim, K., & Eltayeb, B.',
    doi: '10.21203/rs.3.rs-11158446/v1',
    pdf: '/papers/topological-robustness/Abdelrahim_2026_Topological_Predictive_Robustness_Preprint.pdf',
    pages: 17,
    keywords: ['Topological data analysis', 'Persistent homology', 'Robustness', 'Wilcoxon tests'],
    summary:
      'Compares five stochastic baselines (logistic regression, GMM, RBF-SVM, random forest, MLP) with Vietoris–Rips persistent homology across Two-Moons, UMAP-reduced MNIST and a tabular student-success dataset, under seven Gaussian noise levels and ten random seeds. One-sided, Holm-corrected Wilcoxon signed-rank tests show when topological diagnostics give early warning of structural change, and when non-geometric tabular data yields only noise artefacts.',
  },
  {
    slug: 'employee-turnover-ml',
    topic: 'quant',
    status: 'Peer-reviewed article',
    venue: 'Journal of Human Resource Management, 28(2), 192–209',
    journal: 'Journal of Human Resource Management',
    volume: '28',
    issue: '2',
    firstPage: '192',
    lastPage: '209',
    publisher: 'Journal of Human Resource Management',
    year: 2025,
    date: '2025',
    role: 'Co-author',
    title: 'Predictive Model for Reducing Employee Turnover Using Machine Learning Techniques',
    authors: ['Khadiga Abdelkarim', 'Mahgoub Abdelrahim', 'Baraa Eltayeb'],
    apaAuthors: 'Abdelkarim, K., Abdelrahim, M., & Eltayeb, B.',
    doi: '10.46287/QYHZ8899',
    pdf: '/papers/employee-turnover-ml/Abdelrahim_Predictive_Model_Employee_Turnover_JHRM.pdf',
    pages: 18,
    keywords: ['HR analytics', 'CatBoost', 'Algorithmic bias', 'Job embeddedness'],
    summary:
      'Builds and validates an interpretable CatBoost model on 59,598 training and 14,900 test employee records (ROC-AUC 0.855; F1 0.749), grounded in psychological contract and job embeddedness theory. Organisational and behavioural factors — job level, marital status, remote work and work–life balance — outweigh static demographics, and the paper closes with an explicit ethical audit of algorithmic bias in HR decision-making.',
  },
];

export const apaCitation = (p) => {
  const tail = p.journal
    ? `${p.journal}, ${p.volume}(${p.issue}), ${p.firstPage}–${p.lastPage}.`
    : `${p.venue}.`;
  return `${p.apaAuthors} (${p.year}). ${p.title}. ${tail} https://doi.org/${p.doi}`;
};

export const bibtex = (p) => {
  const key = `${p.authors[0].split(' ').pop().toLowerCase()}${p.year}${p.slug.split('-')[0]}`;
  const fields = [
    ['title', `{${p.title}}`],
    ['author', `{${p.authors.join(' and ')}}`],
    ['year', `{${p.year}}`],
    p.journal ? ['journal', `{${p.journal}}`] : ['publisher', `{${p.publisher}}`],
    p.volume && ['volume', `{${p.volume}}`],
    p.issue && ['number', `{${p.issue}}`],
    p.firstPage && ['pages', `{${p.firstPage}--${p.lastPage}}`],
    ['doi', `{${p.doi}}`],
  ].filter(Boolean);
  const type = p.journal ? 'article' : 'misc';
  return `@${type}{${key},\n${fields.map(([k, v]) => `  ${k} = ${v}`).join(',\n')}\n}`;
};

export const experience = [
  {
    group: 'Research, NGO & social impact',
    items: [
      {
        when: 'Jan 2026 – Nov 2026',
        where: 'Kassala, Sudan · remote',
        title: 'Administrative Coordinator',
        org: 'UN-registered women’s empowerment NGO (name withheld for safety)',
        body: 'Coordinated administration, beneficiary and personnel records, and daily operations during active conflict. This practitioner experience prompted the research questions behind the SSRN paper on informal governance.',
      },
      {
        when: 'Present',
        where: 'Independent',
        title: 'Co-founder',
        org: 'SIP — independent research institute',
        body: 'Co-founded a peer research institute and writing collective that produces analytical reports on the political, economic and social situation in Sudan; contributes to research design, analysis and publication.',
      },
      {
        when: 'Mar 2026 – present',
        where: 'Ethiopia / AIU',
        title: 'Co-founder & COO',
        org: 'Pure Link Ethiopia',
        body: 'Agriculture-focused social enterprise supporting local farmers. Grand Finalist in the AIU Social Business Project Competition and awarded an RM 11,000 seed grant by the AIU Board of Management.',
      },
      {
        when: '2023 – 2024',
        where: 'Alor Setar, Malaysia',
        title: 'Co-founder',
        org: 'Afghan education social enterprise',
        body: 'Ran an education-focused enterprise supporting 200+ students through curriculum design and digital infrastructure; helped 20+ students enrol at AIU through scholarship mentoring and English training.',
      },
    ],
  },
  {
    group: 'Organisational & leadership',
    items: [
      {
        when: 'Jul 2026 – Oct 2026',
        where: 'Petaling Jaya, Malaysia',
        title: 'Administrative Intern (HR & Finance)',
        org: 'SushiVid Sdn Bhd',
        body: 'Reported to the co-founder across HR and finance: processed claims and invoices, prepared balance sheets and P&L statements, followed up receivables and period-end accruals, and ran inventory counts.',
      },
      {
        when: 'Aug 2025 – Nov 2026',
        where: 'Alor Setar, Malaysia',
        title: 'HR Coordinator',
        org: 'Hult Prize at AIU',
        body: 'Managed candidate documentation, structured screening, interview notes and scoring sheets, keeping every application within competition eligibility rules.',
      },
      {
        when: '2024/2025 term',
        where: 'Alor Setar, Malaysia',
        title: 'Exco of Public Relations',
        org: 'Student Representative Council, AIU',
        body: 'Raised student participation by 20% and cut communication response times by 25% through structured outreach and student–faculty feedback channels; recognised by the AIU Vice Chancellor.',
      },
      {
        when: '2024 – present',
        where: 'Sudan & Malaysia',
        title: 'Further roles',
        org: 'Andromeda · IndabaX Sudan · African Association',
        body: 'Co-founder of Andromeda, an influencer-marketing platform for the Arab world; PR coordinator for IndabaX Sudan 2025, the national AI community conference; academic head of the AIU African Association, supporting 500+ students.',
      },
    ],
  },
];

export const education = {
  degree: 'Bachelor of Business Administration (Human Resource Management)',
  school: 'Albukhary International University, Alor Setar, Malaysia',
  when: 'Oct 2022 – Nov 2026',
  notes: [
    "Dean's List seven times.",
    'Coursework in HR analytics, strategic operations and project management, alongside independent research on gender, governance and conflict in Sudan.',
  ],
};

export const socialScienceTraining = [
  {
    code: 'D820_1 · 15 hours',
    date: '23 Oct 2026',
    title: 'The Social in Social Science',
    body: 'Philosophy of social science: interpreting complex evidence through theory, choosing concepts and generating hypotheses.',
    pdf: '/certificates/OpenLearn_The_Social_in_Social_Science_D820_2026.pdf',
  },
  {
    code: 'DD206_1 · 10 hours',
    date: '23 Oct 2026',
    title: 'Social Science and Participation',
    body: 'How social science studies participation, shapes the worlds it studies, and informs public debate and policy, including on poverty.',
    pdf: '/certificates/OpenLearn_Social_Science_and_Participation_DD206_2026.pdf',
  },
];

export const certificates = [
  { issuer: 'Google · Coursera', date: 'Apr 2025', title: 'Google Data Analytics Capstone: Complete a Case Study', pdf: '/certificates/Coursera_Google_Data_Analytics_Capstone_2025.pdf', verify: 'https://coursera.org/verify/NNF7XN8GNJPZ' },
  { issuer: 'Board Infinity · Coursera', date: 'Jan 2025', title: 'Advanced SHRM Competencies and Knowledge', pdf: '/certificates/Coursera_Advanced_SHRM_Competencies_2025.pdf', verify: 'https://coursera.org/verify/26TUV29V2FAT' },
  { issuer: 'Google · Coursera', date: 'Aug 2024', title: 'Foundations of Project Management', pdf: '/certificates/Coursera_Google_Foundations_Project_Management_2024.pdf', verify: 'https://coursera.org/verify/CIBRIDKR1ZU2' },
  { issuer: 'Coursera Project Network', date: 'Apr 2024', title: 'Data Calculations in Microsoft Excel', pdf: '/certificates/Coursera_Excel_Data_Calculations_2024.pdf', verify: 'https://coursera.org/verify/LRW7B6H3T7NZ' },
  { issuer: 'TechNexus · AIU', date: 'Nov 2025', title: 'Introduction to Databases Workshop (SQL & normalisation)', pdf: '/certificates/AIU_TechNexus_Database_Workshop_2025.pdf' },
  { issuer: 'Albukhary International University', date: '2024/2025', title: 'Certificate of Appreciation — SRC Exco of Public Relations', pdf: '/certificates/AIU_SRC_Exco_Public_Relations_Certificate.pdf' },
];

export const skills = [
  { title: 'Research methods', body: 'Conceptual and document-based research design, literature synthesis, triangulation against agency reporting, reflexive practitioner methodology, academic and policy writing.' },
  { title: 'Regional knowledge', body: 'NGO administration and humanitarian coordination in Kassala and Eastern Sudan; gender and conflict dynamics in Sudan and the Horn of Africa.' },
  { title: 'Quantitative tools', body: 'Excel, SPSS, SQL, Power BI; machine-learning workflows (CatBoost gradient boosting, persistent homology); HR systems including SAP, Oracle HCM and Workday.' },
  { title: 'Languages', body: 'Arabic (native) · English (fluent)' },
];

export const gallery = [
  { src: '/media/purelink-seed-grant-rm11000', w: 665, h: 607, title: 'Pure Link Ethiopia — RM 11,000 seed grant', caption: 'Pure Link Ethiopia named among the recipients of the AIU Social Business Seed Fund Grant (RM 11,000).', alt: 'Announcement of the Social Business Seed Fund grant recipients, including Pure Link Ethiopia, RM 11,000' },
  { src: '/media/purelink-fyp-winners-stage', w: 1060, h: 708, title: 'Social Business Competition, AIU', caption: 'Pure Link Ethiopia co-founders recognised on stage at Albukhary International University.', alt: 'Pure Link Ethiopia team on stage at Albukhary International University' },
  { src: '/certificates/AIU_Social_Business_Grand_Finalist_PureLink_2026', w: 1600, h: 1131, title: 'Grand Finalist certificate', caption: 'Certificate of Appreciation as Grand Finalist, Social Business Project Competition (11 August 2026), for Pure Link Ethiopia.', alt: 'Certificate of Appreciation: Social Business Project Competition Grand Finalist, Pure Link Ethiopia' },
  { src: '/certificates/AIU_Hult_Prize_HR_Certificate', w: 1600, h: 1131, title: 'Hult Prize at AIU — HR', caption: 'Certificate of Appreciation for HR leadership with the Hult Prize at Albukhary International University.', alt: 'Hult Prize at AIU Human Resources certificate of appreciation' },
  { src: '/media/src-vc-certificate-presentation', w: 900, h: 600, title: 'SRC recognition', caption: "Receiving the Student Representative Council certificate from AIU Vice Chancellor Prof. Dato' Ir. Dr. Mohd Saleh Jaafar.", alt: 'Mahgoub Abdelrahim receiving a certificate from the AIU Vice Chancellor' },
  { src: '/media/src-executive-team-aiu', w: 900, h: 600, title: 'Student Representative Council', caption: 'The SRC Executive Committee with university leadership at Albukhary International University.', alt: 'AIU Student Representative Council executive committee group photo' },
];
