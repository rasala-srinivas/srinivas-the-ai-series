/**
 * Central portfolio data — generated from Srinivas's resume (Rasala_Srinivas_ML_Resume.pdf).
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Rasala Srinivas',
  displayName: 'Rasala Srinivas',
  firstName: 'SRINIVAS',
  seriesTag: 'THE AI SERIES',

  originalLabel: 'A SRINIVAS ORIGINAL',

  role: 'Data Scientist | Machine Learning Engineer',

  tagline: [
    'Data Science',
    'Machine Learning',
    'Data Analytics'
  ],

  intro:
    'Computer Science graduate specializing in Artificial Intelligence and Machine Learning, with hands-on experience in predictive modeling, deep learning, NLP, computer vision, and business intelligence. Skilled in Python, SQL, Power BI, and machine learning frameworks, with experience developing data-driven solutions and interactive dashboards.',

  location: 'Hyderabad, Telangana, India',

  email: 'rasalasrinivas4689@gmail.com',

  links: {
    linkedin: 'https://www.linkedin.com/in/rasalasrinivas/',
    github: 'https://github.com/rasala-srinivas/',
  },

  resumePdf: '/assets/Rasala_Srinivas_ML_Resume.pdf',
  dataAnalystResumePdf: '/assets/Rasala_Srinivas_DataAnalyst_Resume.pdf',

  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet:
      '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Rasala Srinivas',
  },

  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Learning',
    'Natural Language Processing',
    'Large Language Models',
    'Data Analytics',
    'Business Intelligence'
  ],
};

export const education = [
  {
    school: 'Kalasalingam Academy of Research and Education',
    place: 'Krishnankoil, Tamil Nadu',
    degree: 'Bachelor of Technology — Computer Science and Engineering (AI & ML)',
    period: 'September 2021 – June 2025',
    score: 'CGPA 8.4/10',
  },
  {
    school: 'Sri Chaitanya Junior College',
    place: 'Boduppal, Telangana',
    degree: 'MPC',
    period: 'June 2019 – May 2021',
    score: 'Score 830/1000',
  },
];

export const experience = [
  {
    company: 'Bluestock Fintech',
    role: 'Data Analyst Intern',
    place: 'Remote',
    period: 'April 2026 – May 2026',
    points: [
      'Analyzed financial and stock market datasets using Excel and Power BI to evaluate valuation metrics and identify market trends.',
      'Developed interactive Power BI dashboards using DAX measures and calculated columns to monitor financial KPIs.',
      'Transformed financial datasets into structured reports to support performance analysis and data-driven decision-making.',
    ],
  },
  {
    company: 'Codtech IT Solutions Pvt. Ltd.',
    role: 'Data Analytics Intern',
    place: 'Remote',
    period: 'February 2026 – March 2026',
    points: [
      'Cleaned, validated, and preprocessed structured datasets using Python, Pandas, and NumPy.',
      'Performed exploratory data analysis and descriptive statistical analysis to identify patterns and trends.',
      'Created visual reports using Matplotlib and Seaborn to communicate analytical findings.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  publication?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'fake-news-detection',
    title: 'Fake News Detection Using RNN',
    year: '2026',
    genre: 'Deep Learning • NLP',
    logline:
      'A deep learning model designed to classify news articles as real or fake using recurrent neural networks.',
    stack: ['Python', 'TensorFlow', 'Keras', 'NLTK', 'SimpleRNN'],
    build: [
      'Preprocessed 44,898 news articles using text cleaning, tokenization, and stopword removal.',
      'Developed an Embedding–SimpleRNN–Dense neural network for binary text classification.',
      'Achieved 97.1% accuracy on a held-out test dataset of 8,980 articles.',
    ],
    features: [
      'Natural language preprocessing',
      'Text tokenization and padding',
      'Recurrent neural network classification',
      'Model evaluation',
    ],
    metrics: [
      { value: '97.1%', label: 'Test Accuracy' },
      { value: '44,898', label: 'Articles Processed' },
    ],
    github: 'https://github.com/rasala-srinivas/Fake-News-Detection-using-RNN',
    palette: {
      from: '#24060b',
      via: '#6e0d1d',
      to: '#09070a',
      accent: '#ff3d5a',
    },
    motif: 'shield',
  },

  {
    id: 'fraud-detection',
    title: 'Fraud Detection Model',
    year: '2026',
    genre: 'Machine Learning • Classification',
    logline:
      'A Random Forest machine learning model designed to identify fraudulent financial transactions.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Random Forest'],
    build: [
      'Processed approximately 6.36 million financial transaction records.',
      'Trained a Random Forest classifier using feature preprocessing and an 80/20 train-test split.',
      'Achieved a fraud-class F1-score of 0.88 and ROC-AUC of 0.994.',
    ],
    features: [
      'Fraud classification',
      'Feature preprocessing',
      'Random Forest modeling',
      'Precision, recall and ROC-AUC evaluation',
    ],
    metrics: [
      { value: '0.994', label: 'ROC-AUC' },
      { value: '0.88', label: 'Fraud F1-Score' },
    ],
    github: 'https://github.com/rasala-srinivas/Fraud-Detection',
    palette: {
      from: '#1a0d02',
      via: '#8a4a07',
      to: '#0a0806',
      accent: '#ffb547',
    },
    motif: 'flow',
  },
    {
    id: 'intelligent-surveillance',
    title: 'Intelligent Surveillance with Real-Time Object Detection',
    year: '2024',
    genre: 'IEEE Research • Computer Vision • Deep Learning',

    logline:
      'A research-based intelligent surveillance system integrating real-time object detection, distance estimation, and voice alerts.',

    stack: [
      'Computer Vision',
      'Deep Learning',
      'Object Detection',
      'Distance Estimation'
    ],

    build: [
      'Co-authored IEEE-indexed research on intelligent surveillance using real-time object detection.',
      'Applied computer vision and deep learning techniques to support object detection and monitoring.',
      'Evaluated model outputs under varying conditions to assess reliability.'
    ],

    features: [
      'Real-Time Object Detection',
      'Distance Estimation',
      'Voice Alert Integration',
      'Intelligent Surveillance',
      'Model Evaluation'
    ],

    metrics: [
      { value: 'IEEE', label: 'Indexed Research Publication' }
    ],
    publication: 'https://ieeexplore.ieee.org/document/10800875',

    palette: {
      from: '#04121f',
      via: '#0f4c6e',
      to: '#05080d',
      accent: '#4cc9ff'
    },

    motif: 'shield'
  },

  {
    id: 'smart-home-security',
    title: 'Smart Home Security Using Anomaly Detection',
    year: '2024',
    genre: 'IEEE Research • IoT • Computer Vision',

    logline:
      'An IoT-based smart home security research system integrating fingerprint access control, anomaly detection, and real-time OpenCV monitoring.',

    stack: [
      'IoT',
      'Arduino',
      'OpenCV',
      'Anomaly Detection',
      'Computer Vision'
    ],

    build: [
      'Co-authored IEEE-indexed research on fingerprint-based smart home access control.',
      'Developed and evaluated an anomaly detection methodology to identify unauthorized access attempts.',
      'Integrated real-time monitoring and alert validation for improved security analysis.'
    ],

    features: [
      'Fingerprint-Based Access Control',
      'Anomaly Detection',
      'Real-Time OpenCV Monitoring',
      'Smart Home Security',
      'Alert Validation'
    ],

    metrics: [
      { value: 'IEEE', label: 'Indexed Research Publication' }
    ],
    publication: 'https://ieeexplore.ieee.org/document/10864215',

    palette: {
      from: '#120822',
      via: '#3d1a6e',
      to: '#07060c',
      accent: '#b98bff'
    },

    motif: 'tenants'
  },

  {
    id: 'bird-counting',
    title: 'Bird Counting & Weight Estimation',
    year: '2026',
    genre: 'Computer Vision • Object Detection',
    logline:
      'A computer vision system for detecting and tracking poultry birds in CCTV footage.',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'FastAPI'],
    build: [
      'Implemented poultry bird detection and ID-based tracking using YOLOv8.',
      'Developed a relative weight index based on detected bounding-box area.',
      'Created a FastAPI endpoint returning analysis results and annotated video.',
    ],
    features: [
      'Object detection',
      'Bird tracking',
      'Relative weight estimation',
      'Video processing API',
    ],
    metrics: [],
    github: 'https://github.com/rasala-srinivas/bird-counting-weight-estimation',
    palette: {
      from: '#04121f',
      via: '#0f4c6e',
      to: '#05080d',
      accent: '#4cc9ff',
    },
    motif: 'tenants',
  },

  {
    id: 'food-price-dashboard',
    title: 'Global Food Price Shock Intelligence Dashboard',
    year: '2026',
    genre: 'Power BI • Business Intelligence',
    logline:
      'An interactive Power BI dashboard analyzing global food price inflation, volatility, and commodity trends.',
    stack: ['Power BI', 'DAX', 'Data Modeling'],
    build: [
      'Processed global food price data across countries and commodity groups.',
      'Developed a five-page interactive Power BI dashboard.',
      'Created DAX measures to analyze price changes, volatility, and food price shocks.',
    ],
    features: [
      'Executive summary',
      'Food price shock analysis',
      'Commodity intelligence',
      'Regional comparisons',
      'Recovery and stability analysis',
    ],
    metrics: [
      { value: '5', label: 'Dashboard Pages' },
    ],
    github:
      'https://github.com/rasala-srinivas/Global-Food-Price-Shock-Intelligence-Dashboard-Power-BI',
    palette: {
      from: '#03150f',
      via: '#0d5a40',
      to: '#050a08',
      accent: '#46e3a8',
    },
    motif: 'flow',
  },

  {
    id: 'ecommerce-dashboard',
    title: 'E-Commerce Sales & Customer Analytics',
    year: '2026',
    genre: 'Excel • Data Analytics',
    logline:
      'An interactive Excel dashboard analyzing sales performance and customer purchasing behavior.',
    stack: ['Excel', 'Power Query', 'Dashboarding'],
    build: [
      'Cleaned and transformed sales datasets using Excel and Power Query.',
      'Developed an interactive dashboard for monitoring sales and customer KPIs.',
    ],
    features: [
      'Sales performance analysis',
      'Customer purchasing trends',
      'Interactive dashboard',
    ],
    metrics: [],
    github:
      'https://github.com/rasala-srinivas/E-Commerce-Sales-Customer-Analytics-Dashboard',
    palette: {
      from: '#120822',
      via: '#3d1a6e',
      to: '#07060c',
      accent: '#b98bff',
    },
    motif: 'flow',
  },

  {
    id: 'customer-behavior',
    title: 'Customer Behavior Analytics Dashboard',
    year: '2026',
    genre: 'Power BI • Customer Analytics',
    logline:
      'A Power BI dashboard analyzing customer segmentation, retention, and purchasing behavior.',
    stack: ['Power BI', 'DAX', 'Data Modeling'],
    build: [
      'Developed an interactive dashboard for customer behavior analysis.',
      'Created DAX measures and data models to generate customer insights.',
    ],
    features: [
      'Customer segmentation',
      'Retention analysis',
      'Purchasing behavior insights',
      'KPI monitoring',
    ],
    metrics: [],
    github:
      'https://github.com/rasala-srinivas/customer-behavior-dashboard-powerbi',
    palette: {
      from: '#04121f',
      via: '#0f4c6e',
      to: '#05080d',
      accent: '#4cc9ff',
    },
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
 {
  id: 'ieee-surveillance',
  title: 'Intelligent Surveillance with Real-Time Object Detection',
  org: 'IEEE Xplore',
  detail:
    'Co-authored research on real-time object detection, distance estimation, and voice alerts using computer vision and deep learning techniques.',
  laurel: 'IEEE Publication',
  link: 'https://ieeexplore.ieee.org/document/10800875',
},

{
  id: 'ieee-smart-home',
  title: 'Smart Home Security Using Anomaly Detection',
  org: 'IEEE Xplore',
  detail:
    'Co-authored research on fingerprint-based smart home access control, anomaly detection, and real-time OpenCV monitoring.',
  laurel: 'IEEE Publication',
  link: 'https://ieeexplore.ieee.org/document/10864215',
},

  {
    id: 'kare-codex',
    title: 'Top 10 - KARE CODEX',
    org: 'ACM Coding Competition',
    detail:
      'Secured a Top 10 position in the KARE CODEX ACM Coding Competition in May 2023.',
    laurel: 'Top 10',
  },

  {
    id: 'vashisht-hackathon',
    title: 'Vashisht Hackathon 2024',
    org: 'IIITDM Kancheepuram',
    detail:
      'Participated in the Vashisht Hackathon held during Vashisht 2024, from March 15 to 17, 2024.',
    laurel: 'Hackathon',
  },

  {
    id: 'technica-hackathon',
    title: 'TECHNICA Hackathon',
    org: 'VIT',
    detail:
      'Successfully completed the 48-hour TECHNICA hackathon.',
    laurel: '48-Hour Hackathon',
  },

  {
    id: 'nss-volunteer',
    title: 'National Service Scheme',
    org: 'NSS - Kalasalingam Academy',
    detail:
      'Participated in community service activities and attended an NSS special camp at Poovani village in December 2022.',
    laurel: 'Community Service',
  },

  {
    id: 'academic-achievement',
    title: 'Academic Achievement',
    org: 'Kalasalingam Academy of Research and Education',
    detail:
      'Graduated with a B.Tech in Computer Science and Engineering, specializing in Artificial Intelligence and Machine Learning, with a CGPA of 8.4/10.',
    laurel: 'CGPA 8.4',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  {
    issuer: 'Oracle University',
    name: 'Oracle Cloud Infrastructure 2023 Certified Data Science Professional (Valid until Sep 2025)',
    link: '',
  },

  {
    issuer: 'DeepLearning.AI / Coursera',
    name: 'Build Basic Generative Adversarial Networks (GANs)',
    link: 'https://coursera.org/verify/GGG9ZEEU3GW9',
  },

  {
    issuer: 'Coincent / Robotics Club, IIT Guwahati',
    name: 'Artificial Intelligence with Python',
    link: 'https://coincent.ai/verify-qrcode/fYTgGMXiRl',
  },

  {
    issuer: 'Deloitte / Forage',
    name: 'Deloitte Data Analytics Job Simulation',
    link: '',
  },

  {
    issuer: 'Quantium / Forage',
    name: 'Quantium Data Analytics Job Simulation',
    link: '',
  },

  {
    issuer: 'CodeChef',
    name: 'Learn Python Programming',
    link: '',
  },

  {
    issuer: 'Nikistian Media Pvt. Ltd.',
    name: 'Ethical Hacking Masterclass (Workshop Attendance)',
    link: '',
  },
];``

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming & Databases',
    subtitle: 'Building data-driven solutions',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary Language' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'MySQL', mono: 'My' },
    ],
  },

  {
    id: 'machine-learning',
    title: 'Machine Learning',
    subtitle: 'Predictive modeling & evaluation',
    skills: [
      { name: 'Scikit-learn', mono: 'Sk' },
      { name: 'Random Forest', mono: 'Rf' },
      { name: 'Logistic Regression', mono: 'Lr' },
      { name: 'Classification', mono: 'Cl' },
      { name: 'Feature Engineering', mono: 'Fe' },
      { name: 'Model Evaluation', mono: 'Me' },
    ],
  },

  {
    id: 'deep-learning',
    title: 'Deep Learning',
    subtitle: 'Neural networks & sequence modeling',
    skills: [
      { name: 'TensorFlow', mono: 'Tf' },
      { name: 'Keras', mono: 'Kr' },
      { name: 'Artificial Neural Networks', mono: 'An' },
      { name: 'Recurrent Neural Networks', mono: 'Rn' },
      { name: 'LSTM', mono: 'Ls' },
      { name: 'Embeddings', mono: 'Em' },
    ],
  },

  {
    id: 'nlp-vision',
    title: 'NLP & Computer Vision',
    subtitle: 'Text intelligence & visual AI',
    skills: [
      { name: 'NLTK', mono: 'Nl' },
      { name: 'TF-IDF', mono: 'Tf' },
      { name: 'Text Preprocessing', mono: 'Tp' },
      { name: 'YOLOv8', mono: 'Y8' },
      { name: 'OpenCV', mono: 'Cv' },
      { name: 'Object Tracking', mono: 'Ot' },
    ],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI & LLMs',
    subtitle: 'LLM applications and intelligent systems',
    skills: [
      { name: 'Generative AI', mono: 'GA' },
      { name: 'Large Language Models', mono: 'LL' },
      { name: 'LangChain', mono: 'LC' },
      { name: 'Retrieval-Augmented Generation', mono: 'RG' },
      { name: 'Prompt Engineering', mono: 'PE' },
      { name: 'LLM Pipelines', mono: 'LP' },
    ],
  },

  {
    id: 'analytics',
    title: 'Data Analytics & BI',
    subtitle: 'Turning data into insights',
    skills: [
      { name: 'Power BI', mono: 'Pb' },
      { name: 'DAX', mono: 'Dx' },
      { name: 'Microsoft Excel', mono: 'Ex' },
      { name: 'Power Query', mono: 'Pq' },
      { name: 'Data Visualization', mono: 'Dv' },
      { name: 'Exploratory Data Analysis', mono: 'Ed' },
    ],
  },

  {
    id: 'tools',
    title: 'Tools & Development',
    subtitle: 'Data science workflow & deployment',
    skills: [
      { name: 'Pandas', mono: 'Pd' },
      { name: 'NumPy', mono: 'Np' },
      { name: 'Matplotlib', mono: 'Mp' },
      { name: 'Seaborn', mono: 'Sb' },
      { name: 'Git / GitHub', mono: 'Gt' },
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'Google Colab', mono: 'Gc' },
      { name: 'VS Code', mono: 'Vs' },
      { name: 'Jupyter Notebook', mono: 'Jn' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {

  // Programming & Databases
  Python: [
    'Fake News Detection Using RNN',
    'Fraud Detection Model',
    'Bird Counting & Weight Estimation',
  ],

  SQL: [
    'Data Analytics Projects',
    'AI Personalized Financial Advice',
  ],

  MySQL: [
    'SQL and Database Practice',
  ],

  // Machine Learning
  'Scikit-learn': [
    'Fraud Detection Model',
  ],

  'Random Forest': [
    'Fraud Detection Model',
  ],

  'Computer Vision': [
  'Intelligent Surveillance Research',
  'Bird Counting & Weight Estimation',
],

'Anomaly Detection': [
  'Smart Home Security Research',
],

  'Logistic Regression': [
    'Twitter Sentiment Analysis',
  ],

  Classification: [
    'Fake News Detection Using RNN',
    'Fraud Detection Model',
  ],

  'Feature Engineering': [
    'Fraud Detection Model',
  ],

  'Model Evaluation': [
    'Fraud Detection Model',
    'Fake News Detection Using RNN',
  ],

  // Deep Learning
  TensorFlow: [
    'Fake News Detection Using RNN',
  ],

  Keras: [
    'Fake News Detection Using RNN',
  ],

  'Artificial Neural Networks': [
    'ANN Implementation - Google Colab',
  ],

  'Recurrent Neural Networks': [
    'Fake News Detection Using RNN',
  ],

  LSTM: [
    'LSTM Implementation - Google Colab',
  ],

  Embeddings: [
    'Fake News Detection Using RNN',
  ],

  // NLP & Computer Vision
  NLTK: [
    'Fake News Detection Using RNN',
  ],

  'TF-IDF': [
    'Twitter Sentiment Analysis',
  ],

  'Text Preprocessing': [
    'Fake News Detection Using RNN',
    'Twitter Sentiment Analysis',
  ],

  YOLOv8: [
    'Bird Counting & Weight Estimation',
  ],

  OpenCV: [
    'Bird Counting & Weight Estimation',
  ],

  'Object Tracking': [
    'Bird Counting & Weight Estimation',
  ],

  // Data Analytics & BI
  'Power BI': [
    'Global Food Price Shock Intelligence Dashboard',
    'Customer Behavior Analytics Dashboard',
  ],

  DAX: [
    'Global Food Price Shock Intelligence Dashboard',
    'Customer Behavior Analytics Dashboard',
  ],

  'Microsoft Excel': [
    'E-Commerce Sales & Customer Analytics',
  ],

  'Power Query': [
    'E-Commerce Sales & Customer Analytics',
  ],

  'Data Visualization': [
    'Power BI Dashboards',
    'Data Analytics Internships',
  ],

  'Exploratory Data Analysis': [
    'Data Analytics Internships',
  ],

  // Tools & Development
  Pandas: [
    'Fraud Detection Model',
    'Data Analytics Internships',
  ],

  NumPy: [
    'Data Analytics Internships',
  ],

  Matplotlib: [
    'Data Analytics Internships',
  ],

  Seaborn: [
    'Data Analytics Internships',
  ],

  FastAPI: [
    'Bird Counting & Weight Estimation',
  ],

  'Git / GitHub': [
    'Machine Learning and Analytics Repositories',
  ],

  'Google Colab': [
    'Machine Learning and Deep Learning Notebooks',
  ],

  'VS Code': [
    'Python and AI Project Development',
  ],

  // Generative AI & LLMs
  'Generative AI': [
    'Generative AI Learning and Implementations',
    'Build Basic GANs - DeepLearning.AI',
  ],

  'Large Language Models': [
    'LLM Implementation Notebooks',
  ],

  LangChain: [
    'LangChain/RAG Implementation Notebooks',
  ],

  'Retrieval-Augmented Generation': [
    'LangChain/RAG Implementation Notebooks',
  ],

  'Prompt Engineering': [
    'LLM Implementation and Prompt Design Practice',
  ],

  'LLM Pipelines': [
    'LLM and NLP Pipeline Implementations',
  ],

};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2021 – 2025',
    synopsis:
      'The journey began with Computer Science, Artificial Intelligence, and Machine Learning at Kalasalingam Academy of Research and Education.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Beginning',
        description:
          'Started B.Tech in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning.',
        tags: ['Computer Science', 'AI & ML', 'Engineering'],
        runtime: 'September 2021',
        palette: ocean,
      },
      {
        code: 'S01 E02',
        title: 'Building the Foundation',
        description:
          'Developed knowledge in Python, databases, statistics, machine learning, and data structures through academic coursework and practical learning.',
        tags: ['Python', 'DBMS', 'Statistics', 'Machine Learning'],
        runtime: '2021 – 2025',
        palette: violet,
      },
      {
        code: 'S01 E03',
        title: 'The Graduate',
        description:
          'Graduated with a B.Tech in Computer Science and Engineering (AI & ML), achieving a CGPA of 8.4/10.',
        tags: ['B.Tech', 'AI & ML', 'CGPA 8.4'],
        runtime: 'June 2025',
        palette: jade,
      },
    ],
  },

  {
    number: 2,
    title: 'Research & Innovation',
    period: '2023 – 2024',
    synopsis:
      'Exploring research, competitive coding, hackathons, and intelligent systems through academic innovation.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Problem Solver',
        description:
          'Secured a Top 10 position in the KARE CODEX ACM Coding Competition.',
        tags: ['Competitive Coding', 'ACM', 'Top 10'],
        runtime: 'May 2023',
        palette: amber,
      },
      {
        code: 'S02 E02',
        title: 'The Hackathon Experience',
        description:
          'Participated in the Vashisht Hackathon at IIITDM Kancheepuram and completed the 48-hour TECHNICA Hackathon at VIT.',
        tags: ['Hackathons', 'Innovation', 'Problem Solving'],
        runtime: '2024',
        palette: crimson,
      },
      {
        code: 'S02 E03',
        title: 'The Researcher',
        description:
          'Co-authored two IEEE Xplore-indexed research publications involving intelligent surveillance, computer vision, IoT security, and anomaly detection.',
        tags: ['IEEE', 'Computer Vision', 'IoT', 'Research'],
        runtime: '2024',
        palette: ocean,
      },
    ],
  },

  {
    number: 3,
    title: 'Industry Experience',
    period: '2026',
    synopsis:
      'Applying data analytics, Python, and business intelligence skills through practical internship experience.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Data Explorer',
        description:
          'Worked as a Data Analytics Intern at Codtech IT Solutions, performing data cleaning, exploratory analysis, and statistical visualization using Python.',
        tags: ['Python', 'Pandas', 'NumPy', 'EDA'],
        runtime: 'February – March 2026',
        palette: violet,
      },
      {
        code: 'S03 E02',
        title: 'The Business Intelligence Analyst',
        description:
          'Worked as a Data Analyst Intern at Bluestock Fintech, analyzing financial datasets and developing Power BI dashboards with DAX measures.',
        tags: ['Power BI', 'DAX', 'Excel', 'Financial Analytics'],
        runtime: 'April – May 2026',
        palette: jade,
      },
    ],
  },

  {
    number: 4,
    title: 'Building Intelligent Solutions',
    period: '2026',
    synopsis:
      'Transforming theoretical knowledge into practical machine learning, deep learning, computer vision, and analytics projects.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Machine Learning Builder',
        description:
          'Developed a fraud detection model using Random Forest, achieving a fraud-class F1-score of 0.88 and ROC-AUC of 0.994.',
        tags: ['Machine Learning', 'Random Forest', 'Classification'],
        runtime: '2026',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'The Deep Learning Developer',
        description:
          'Built a Fake News Detection system using SimpleRNN and NLP preprocessing, achieving 97.1% accuracy on a held-out test dataset.',
        tags: ['Deep Learning', 'RNN', 'NLP', 'TensorFlow'],
        runtime: '2026',
        palette: violet,
      },
      {
        code: 'S04 E03',
        title: 'The Computer Vision Engineer',
        description:
          'Developed a poultry bird detection and tracking system using YOLOv8, OpenCV, and FastAPI.',
        tags: ['YOLOv8', 'OpenCV', 'FastAPI'],
        runtime: '2026',
        palette: ocean,
      },
      {
        code: 'S04 E04',
        title: 'The Data Storyteller',
        description:
          'Created interactive analytics dashboards, including the Global Food Price Shock Intelligence Dashboard and customer analytics projects.',
        tags: ['Power BI', 'Excel', 'DAX', 'Data Analytics'],
        runtime: '2026',
        palette: jade,
      },
    ],
  },

  {
    number: 5,
    title: 'The Generative AI Chapter',
    period: 'Current Focus',
    synopsis:
      'Expanding into Generative AI, Large Language Models, LangChain, and Retrieval-Augmented Generation.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'Exploring Generative AI',
        description:
          'Studying Generative AI concepts, Large Language Models, prompt engineering, and modern NLP applications.',
        tags: ['Generative AI', 'LLMs', 'NLP'],
        runtime: 'Current Learning',
        palette: violet,
      },
      {
        code: 'S05 E02',
        title: 'Building with LangChain & RAG',
        description:
          'Practicing LangChain implementations, retrieval-augmented generation pipelines, and LLM application development using Google Colab.',
        tags: ['LangChain', 'RAG', 'LLM Pipelines'],
        runtime: 'Hands-on Practice',
        palette: ocean,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  {
    label: 'Research Excellence',
    title: '2 IEEE Publications',
    detail: 'Computer Vision • IoT Security • Anomaly Detection',
    palette: crimson,
  },

  {
    label: 'Deep Learning Project',
    title: 'Fake News Detection',
    detail: '97.1% Test Accuracy • RNN • NLP',
    palette: violet,
  },

  {
    label: 'Machine Learning Project',
    title: 'Fraud Detection',
    detail: '0.994 ROC-AUC • Random Forest',
    palette: amber,
  },

  {
    label: 'Computer Vision Project',
    title: 'Bird Counting System',
    detail: 'YOLOv8 • Object Tracking • FastAPI',
    palette: ocean,
  },

  {
    label: 'Business Intelligence',
    title: 'Global Food Price Dashboard',
    detail: '5 Interactive Power BI Pages',
    palette: jade,
  },

  {
    label: 'Industry Experience',
    title: '2 Analytics Internships',
    detail: 'Bluestock Fintech • Codtech IT Solutions',
    palette: ocean,
  },

  {
    label: 'Academic Achievement',
    title: 'B.Tech AI & ML',
    detail: 'CGPA 8.4/10 • Graduated 2025',
    palette: violet,
  },

  {
    label: 'Coding Achievement',
    title: 'KARE CODEX Top 10',
    detail: 'ACM Coding Competition • May 2023',
    palette: amber,
  },

  {
    label: 'Professional Certification',
    title: 'Oracle Data Science',
    detail: 'OCI 2023 Certified Data Science Professional • Earned 2023',
    palette: crimson,
  },

  {
    label: 'Current Learning',
    title: 'Generative AI & LLMs',
    detail: 'LangChain • RAG • LLM Pipelines',
    palette: jade,
  },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Introducing',
    title: 'RASALA SRINIVAS',
    lines: [
      'Computer Science Graduate • AI & ML',
      'Data Science • Machine Learning • Data Analytics',
    ],
    chips: ['Python', 'SQL', 'Machine Learning', 'Power BI'],
  },

  {
    kicker: 'Education',
    title: 'The Foundation',
    lines: [
      'B.Tech in Computer Science & Engineering (AI & ML)',
      'Kalasalingam Academy of Research and Education',
      'Graduated 2025 • CGPA 8.4/10',
    ],
    chips: ['Artificial Intelligence', 'Machine Learning'],
  },

  {
    kicker: 'Research',
    title: 'Published Innovation',
    lines: [
      'Co-authored 2 IEEE Xplore-indexed publications',
      'Computer Vision • Intelligent Surveillance',
      'IoT Security • Anomaly Detection',
    ],
    chips: ['IEEE', 'Computer Vision', 'IoT'],
  },

  {
    kicker: 'Machine Learning',
    title: 'Building Predictive Intelligence',
    lines: [
      'Fraud Detection using Random Forest',
      'ROC-AUC: 0.994 • Fraud F1-Score: 0.88',
      'Fake News Detection using RNN • 97.1% Test Accuracy',
    ],
    chips: ['Python', 'Scikit-learn', 'TensorFlow', 'NLP'],
  },

  {
    kicker: 'Computer Vision',
    title: 'Seeing Beyond Data',
    lines: [
      'Bird Counting & Weight Estimation from CCTV',
      'YOLOv8 • OpenCV • Object Tracking',
      'Video analysis powered by FastAPI',
    ],
    chips: ['YOLOv8', 'OpenCV', 'FastAPI'],
  },

  {
    kicker: 'Data Analytics',
    title: 'Turning Data into Insights',
    lines: [
      'Global Food Price Shock Intelligence Dashboard',
      'E-Commerce Sales & Customer Analytics',
      'Customer Behavior Analytics Dashboard',
    ],
    chips: ['Power BI', 'DAX', 'Excel', 'SQL'],
  },

  {
    kicker: 'Experience',
    title: 'From Learning to Industry',
    lines: [
      'Data Analyst Intern • Bluestock Fintech',
      'Data Analytics Intern • Codtech IT Solutions',
      'Data Cleaning • EDA • Business Intelligence',
    ],
    chips: ['Python', 'Power BI', 'Data Analytics'],
  },

  {
    kicker: 'Current Focus',
    title: 'The Generative AI Chapter',
    lines: [
      'Exploring Generative AI and Large Language Models',
      'Building LangChain and RAG implementations',
      'Developing skills in modern AI applications',
    ],
    chips: ['Generative AI', 'LLMs', 'LangChain', 'RAG'],
  },
];

export type ProfileId = 'sushmita' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'sushmita',
    name: 'Srinivas',
    blurb: 'Explore my complete journey',
    color: '#e5132b',
    order: [
      'about',
      'journey',
      'originals',
      'picks',
      'skills',
      'moments',
      'story',
    ],
  },

  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Experience, projects & resume',
    color: '#4cc9ff',
    order: [
      'story',
      'originals',
      'skills',
      'moments',
      'about',
      'journey',
      'picks',
    ],
  },

  {
    id: 'developer',
    name: 'AI / ML',
    blurb: 'Machine Learning, Deep Learning & Research',
    color: '#46e3a8',
    order: [
      'originals',
      'skills',
      'moments',
      'journey',
      'about',
      'picks',
      'story',
    ],
  },

  {
    id: 'creative',
    name: 'Data Analytics',
    blurb: 'Dashboards, BI & Analytics',
    color: '#ffb547',
    order: [
      'originals',
      'skills',
      'journey',
      'picks',
      'moments',
      'about',
      'story',
    ],
  },
];

export const sectionMeta: Record<
  SectionId,
  {
    nav: string;
    card: string;
    meta: string;
    palette: Palette;
  }
> = {
  about: {
    nav: 'About',
    card: 'About Me',
    meta: 'Education • Background • Career Goals',
    palette: violet,
  },

  journey: {
    nav: 'Journey',
    card: 'My Journey',
    meta: `${seasons.length} Seasons • ${seasons.reduce(
      (n, s) => n + s.episodes.length,
      0
    )} Episodes`,
    palette: amber,
  },

  originals: {
    nav: 'Projects',
    card: 'Featured Projects',
    meta: `${projects.length} Projects • AI, ML & Analytics`,
    palette: crimson,
  },

  picks: {
    nav: 'Top Picks',
    card: 'Career Highlights',
    meta: 'Top 10 Projects & Achievements',
    palette: jade,
  },

  skills: {
    nav: 'Skills',
    card: 'Technical Expertise',
    meta: `${skillCategories.length} Skill Categories`,
    palette: ocean,
  },

  moments: {
    nav: 'Achievements',
    card: 'Achievements & Certifications',
    meta: `${achievements.length} Achievements • ${certifications.length} Certifications`,
    palette: crimson,
  },

  story: {
    nav: 'Resume',
    card: 'Professional Resume',
    meta: 'View & Download Resume',
    palette: violet,
  },
};
