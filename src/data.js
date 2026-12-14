/* ─────────────────────────────────────────────────────────────
   All site content lives here. Edit this file to update the site;
   the components in App.js and Layout.js read from it.
   ───────────────────────────────────────────────────────────── */

export const PROFILE = {
  name: 'Iruobe Akpatason',
  firstName: 'Iruobe',
  initials: 'IA',
  shortTitle: 'MEng Student · ML, Data & Cloud',
  // To show a photo in the hero: put headshot.jpg in /public and set this to '/headshot.jpg'
  headshot: null,
  location: 'Calgary, Alberta',
  email: 'iruobe20@gmail.com',
  github: 'https://github.com/Iruobe',
  linkedin: 'https://www.linkedin.com/in/iruobe-a-816591b1',
  heroTagline:
    'MEng student at the University of Calgary, working across machine learning, large-scale data processing and cloud backends.',
  aboutLead:
    "I'm studying for a Master of Engineering in Electrical and Computer Engineering (Software Engineering) at the University of Calgary. My recent work ranges from a Spark recommender system on 20 million movie ratings to an AI plant-care app running on AWS.",
  aboutBody:
    "I graduated from Nottingham Trent University with a BSc (Hons) in Software Engineering in 2024. Since then I've built a booking platform for a client in Abuja, published an AI app on Google Play and moved to Calgary for my MEng. I'm in the SPE Calgary Data Science Mentorship Program, working in Databricks, and I'm looking for machine learning, data and cloud engineering roles.",
};

export const SKILLS = [
  {
    name: 'Machine Learning',
    icon: 'cpu',
    tone: 'violet',
    skills: ['Python', 'scikit-learn', 'TensorFlow', 'Keras', 'pandas', 'NumPy', 'Matplotlib'],
  },
  {
    name: 'Data Engineering',
    icon: 'database',
    tone: 'blue',
    skills: ['PySpark', 'Spark MLlib', 'Databricks', 'SQL', 'PostgreSQL', 'MongoDB', 'DynamoDB'],
  },
  {
    name: 'Cloud & Backend',
    icon: 'cloud',
    tone: 'amber',
    skills: ['AWS Lambda', 'Amazon S3', 'Amazon Bedrock', 'FastAPI', 'Node.js', 'Express', 'Firebase', 'Google Cloud Pub/Sub'],
  },
  {
    name: 'Software & Testing',
    icon: 'code',
    tone: 'green',
    skills: ['Java', 'TypeScript', 'React', 'React Native', 'Flutter', 'JUnit', 'Pytest', 'Selenium', 'GitHub Actions', 'Git', 'Linux'],
  },
];

export const EXPERIENCE = [
  {
    org: 'Lemmer Spray Systems',
    role: 'Web Developer · University of Calgary micro-placement',
    time: 'Oct 2026 – Nov 2026',
    desc: "Designed and built the company's new website as part of the University of Calgary micro-placement program.",
  },
  {
    org: 'Candour Residences',
    role: 'Web Developer',
    time: 'Jul 2026 – Aug 2026',
    desc: "Built and deployed the company's short-let booking platform: React front end, Node.js and Express API, MongoDB Atlas, hosted on Vercel and Render.",
  },
  {
    org: 'Holiday Inn Nottingham',
    role: 'Receptionist / Bar',
    time: 'Sep 2025 – Jun 2026',
    desc: 'Front-desk and bar work: guest support, booking systems, and sorting out problems quickly at busy times.',
  },
  {
    org: 'Nottingham Trent University',
    role: 'Student Mentor',
    time: 'Sep 2022 – Jun 2023',
    desc: 'Helped incoming students with programming concepts and settling into university.',
  },
];

export const EDUCATION = [
  {
    org: 'University of Calgary, Schulich School of Engineering',
    role: 'MEng, Electrical and Computer Engineering (Software Engineering)',
    time: '2026 – present',
    desc: 'Courses: Machine Learning for Software Engineering (ENSF 611), Engineering Large-Scale Data Analysis Systems (ENSF 612), Advanced Software Design & Architecture (ENSF 607), Databases (ENSF 608), Advanced Systems Analysis & Software Design (ENSF 614).',
  },
  {
    org: 'Nottingham Trent University',
    role: 'BSc (Hons) Software Engineering',
    time: 'Graduated 2024',
    desc: 'Software lifecycle, architecture and automated testing.',
  },
];

export const PROGRAMS = [
  {
    org: 'SPE Calgary Data Science Mentorship Program',
    role: 'Mentee',
    time: '2026 – 2027',
    desc: 'Year-long data science mentorship, working on data projects in Databricks.',
  },
];

export const CATEGORIES = ['ML & Data', 'Cloud & Backend', 'Full-stack & Mobile', 'Testing & QA'];

/* links: { code, live, privacy, playStore } — leave a link out and its button disappears */
export const PROJECTS = [
  {
    id: 'movielens',
    title: 'Scalable Movie Recommendation on MovieLens 20M',
    category: 'ML & Data',
    featured: true,
    context: 'ENSF 612 · Team of 4',
    role: 'Monte Carlo personalized PageRank (test runs, analysis and report section) and the dataset section of the report',
    description:
      'Compared five top-10 recommenders on 20 million ratings from 138,493 users in PySpark: a popularity baseline, exact user-kNN, MinHash-LSH, Monte Carlo personalized PageRank and implicit ALS, all with the same cleaning, splits and evaluation.',
    highlights: [
      'Monte Carlo PageRank ran about 80× faster than exact PageRank (1.9 s vs 153 s per 1,000 users) and kept 82% of its top-10 picks',
      'ALS scored best (NDCG@10 0.147); MinHash-LSH matched exact kNN accuracy in about a third of the run time',
    ],
    tags: ['PySpark', 'Spark MLlib', 'NumPy', 'SciPy', 'Python'],
    links: { code: 'https://github.com/ENSF612LargeScaleDataAnalyticsSystem/ENSF612_Group9_old' },
  },
  {
    id: 'plant-it',
    title: 'Plant IT',
    category: 'Cloud & Backend',
    featured: true,
    context: 'Personal project · Published on Google Play',
    description:
      'AI plant-care app that analyses plant photos, builds care schedules and adjusts care tips to local weather.',
    highlights: [
      'Serverless backend on AWS: Lambda, DynamoDB and S3, with a FastAPI service',
      'Plant health analysis with Amazon Bedrock; React Native front end',
    ],
    tags: ['AWS Lambda', 'DynamoDB', 'Amazon S3', 'Bedrock', 'FastAPI', 'React Native'],
    links: { privacy: '/plant-it', playStore: '' },
  },
  {
    id: 'candour',
    title: 'Candour Residences',
    category: 'Full-stack & Mobile',
    featured: true,
    context: 'Client project · Live',
    description:
      'Booking platform for a short-let property business in Abuja, Nigeria, built for a real client and running commercially.',
    highlights: [
      'React front end with a Node.js and Express API on MongoDB Atlas',
      'Deployed on Vercel and Render',
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    links: { live: 'https://www.candourresidences.com/' },
  },
  {
    id: 'zerohunger',
    title: 'ZeroHunger',
    category: 'Cloud & Backend',
    context: 'ENSF 607/608 · Team of 6',
    role: 'Software architect and software tester',
    description:
      'Food-sharing app for UN Sustainable Development Goal 2: donors post surplus food, recipients reserve it and arrange pickup by chat, and community organizations publish events.',
    highlights: [
      'Event-driven backend: Firebase Cloud Functions publish events to Google Cloud Pub/Sub, and separate processors handle claims, listings, messaging, notifications and more',
      '15 automated test files covering the Flutter screens and services and the cloud claim pipeline',
    ],
    tags: ['Flutter', 'Dart', 'TypeScript', 'Firebase', 'Pub/Sub', 'PostgreSQL'],
    links: { code: 'https://github.com/ENSF-607-608-Group-1/ZeroHunger' },
  },
  {
    id: 'ensf611',
    title: 'Wheat Classification and Energy-Load Prediction',
    category: 'ML & Data',
    context: 'ENSF 611 coursework · Team of 4',
    description:
      'Two supervised learning tasks: classifying wheat varieties from kernel measurements, and predicting building heating load with neural networks.',
    highlights: [
      'Logistic regression tuned with a 5-fold grid search: 95.8% cross-validation and 95.2% test accuracy; PCA kept 89% of the variance in two components',
      'Compared six MLPs in scikit-learn and TensorFlow; lowest mean absolute error 0.36 (two hidden layers, scikit-learn)',
    ],
    tags: ['scikit-learn', 'TensorFlow', 'Keras', 'PCA', 'pandas'],
    links: {},
  },
  {
    id: 'flight',
    title: 'Flight Reservation System',
    category: 'Testing & QA',
    context: 'ENSF 614 · Team project',
    role: 'Software tester',
    description:
      'Desktop booking system with customer, agent and admin roles: flight search, seat selection, simulated payments, monthly promotions, and flight and aircraft management.',
    highlights: [
      '23 JUnit 5 tests on an isolated temporary database, covering booking, pricing, payment approval and lockout, refunds and admin access rules',
      'Layered design using the State, Strategy and Decorator patterns',
    ],
    tags: ['Java', 'Swing', 'SQLite', 'JUnit 5', 'Maven'],
    links: { code: 'https://github.com/aftabrakinsad/flight_reservation_Sys' },
  },
  {
    id: 'hangout',
    title: 'Hangout',
    category: 'Testing & QA',
    context: 'Mobile app',
    description:
      'Android app built with Java and Firebase, developed with shift-left testing and close defect tracking throughout.',
    highlights: [],
    tags: ['Java', 'Android', 'Firebase', 'JUnit'],
    links: { code: 'https://github.com/Iruobe/HangOut' },
  },
  {
    id: 'handy',
    title: 'Handy',
    category: 'Full-stack & Mobile',
    context: 'Mobile app',
    description:
      'Mobile app with two user roles, sign-in, real-time messaging and separate screens for each type of user.',
    highlights: [],
    tags: ['React Native', 'Firebase'],
    links: { code: 'https://github.com/Iruobe/HandyApp' },
  },
];
