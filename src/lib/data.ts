import type { Project, Certification } from '@/types';

export const personalInfo = {
  name: 'Praveen Humnabade',
  title: 'Computer Science Engineer',
  roles: [
    'Software Developer',
    'AI & ML Enthusiast',
    'Full Stack Developer',
    'Problem Solver',
    'Data Analytics Learner',
    'Open Source Contributor',
  ],
  email: 'praveenhumnabade2@gmail.com',
  phone: '+91-8123427503',
  location: 'Vadodara, Gujarat (Studying) | Bidar, Karnataka (Home)',
  github: 'https://github.com/Praveen81234',
  linkedin: 'https://linkedin.com/in/praveen-humnabade',
  summary:
    'Passionate Computer Science Engineering student at Parul University specializing in AI & ML, with hands-on experience building real-world applications using Java, Python, and modern web technologies. Proven problem-solver with 100+ DSA challenges solved across LeetCode and GeeksforGeeks. Actively expanding expertise in MERN Stack development and advanced algorithms, with a strong foundation in software engineering principles, data analytics, and system design.',
  funFacts: [
    '☕ Fueled by coffee and curiosity',
    '🧩 Passionate about DSA & problem solving',
    '🌱 Currently mastering MERN Stack',
    '🎯 Targeting top-tier tech companies',
    '📚 Always learning something new',
    '🚀 Building projects that matter',
  ],
  stats: [
    { label: 'LeetCode Solved', value: 50, suffix: '+' },
    { label: 'GFG Solved', value: 200, suffix: '+' },
    { label: 'Projects Built', value: 4, suffix: '+' },
    { label: 'CGPA', value: 7.53, suffix: '/10', decimals: 2 },
  ],
};

export const education = [
  {
    degree: "B.Tech in Computer Science Engineering (AI & ML)",
    institution: 'Parul University',
    location: 'Vadodara, Gujarat',
    period: '2024 – 2028',
    score: 'CGPA: 7.53 / 10',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Artificial Intelligence',
      'Machine Learning',
      'Web Technologies',
    ],
    icon: '🎓',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    degree: 'Class XII — Science (Karnataka State Board)',
    institution: 'Shaheen Independent PU College',
    location: 'Bidar, Karnataka',
    period: '2024',
    score: 'Percentage: 83.67%',
    coursework: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
    icon: '📘',
    color: 'from-purple-500 to-pink-400',
  },
  {
    degree: 'Class X (CBSE)',
    institution: 'Kendriya Vidyalaya AFS Bidar',
    location: 'Bidar, Karnataka',
    period: '2022',
    score: 'Percentage: 78.40%',
    coursework: ['Mathematics', 'Science', 'Social Studies', 'English', 'Hindi'],
    icon: '📗',
    color: 'from-green-500 to-teal-400',
  },
];

export const skills = {
  Languages: [
    { name: 'Java', level: 85 },
    { name: 'Python', level: 82 },
    { name: 'SQL', level: 75 },
    { name: 'C', level: 70 },
    { name: 'HTML', level: 90 },
    { name: 'CSS', level: 85 },
  ],
  Frameworks: [
    { name: 'Flask', level: 75 },
    { name: 'Django', level: 65 },
    { name: 'React (Learning)', level: 55 },
    { name: 'Node.js (Learning)', level: 50 },
  ],
  'Data & Analytics': [
    { name: 'Tableau', level: 72 },
    { name: 'Microsoft Excel', level: 78 },
    { name: 'Data Visualization', level: 70 },
    { name: 'Pandas', level: 68 },
  ],
  'Tools & Platforms': [
    { name: 'Git & GitHub', level: 80 },
    { name: 'VS Code', level: 90 },
    { name: 'Jupyter Notebook', level: 78 },
    { name: 'REST APIs', level: 72 },
  ],
  'CS Fundamentals': [
    { name: 'Data Structures & Algorithms', level: 80 },
    { name: 'OOP Principles', level: 85 },
    { name: 'DBMS', level: 75 },
    { name: 'Operating Systems', level: 70 },
    { name: 'Computer Networks', level: 68 },
    { name: 'Problem Solving', level: 85 },
  ],
};

export const projects: Project[] = [
  {
    title: 'Weather App',
    description:
      'A dynamic weather application that delivers real-time weather data for any location worldwide using the OpenWeather API.',
    longDescription:
      'Built with Python and Flask, this weather application provides users with accurate, real-time meteorological data. The app features a clean, responsive interface where users can search any city globally and instantly receive current temperature, humidity, wind speed, and weather conditions. Integrated with the OpenWeather API for reliable data delivery.',
    tech: ['Python', 'Flask', 'HTML', 'CSS', 'OpenWeather API', 'REST API'],
    features: [
      'Real-time weather data via OpenWeather API',
      'Dynamic location-based weather updates',
      'Responsive and intuitive UI',
      'Weather condition icons and descriptions',
      'Temperature unit conversion',
    ],
    github: 'https://github.com/Praveen81234/flask-weather-app',
    demo: '#',
    image: '/projects/weather.svg',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    title: 'Lost & Found Platform',
    description:
      'A full-featured web platform that streamlines the process of reporting, searching, and recovering lost items within a community.',
    longDescription:
      'Developed a comprehensive Lost and Found management system using HTML, CSS, and Java. The platform enables users to report lost items with detailed descriptions, browse found items, and connect with finders. Features include item categorization, search functionality, and a clean dashboard for managing reports.',
    tech: ['HTML', 'CSS', 'Java', 'JDBC', 'MySQL'],
    features: [
      'Item reporting with detailed descriptions',
      'Advanced search and filter functionality',
      'User-friendly dashboard interface',
      'Category-based item organization',
      'Responsive design for all devices',
    ],
    github: 'https://github.com/Praveen81234/Lostandfound',
    demo: '#',
    image: '/projects/lostandfound.svg',
    color: 'from-purple-500 to-pink-400',
  },
  {
    title: 'Text Classification Engine',
    description:
      'An intelligent NLP-powered text classification system that automatically categorizes text data using machine learning algorithms.',
    longDescription:
      'Developed a robust text classification pipeline using Python and popular ML libraries. The project implements multiple classification algorithms including Naive Bayes and SVM, with preprocessing steps like tokenization, stop-word removal, and TF-IDF vectorization. Achieved strong accuracy on benchmark datasets.',
    tech: ['Python', 'Scikit-learn', 'NLTK', 'Pandas', 'NumPy', 'Matplotlib'],
    features: [
      'Multi-class text classification',
      'NLP preprocessing pipeline',
      'TF-IDF feature extraction',
      'Model performance comparison',
      'Visualization of results',
    ],
    github: 'https://github.com/Praveen81234/landmark-detection',
    demo: '#',
    image: '/projects/nlp.svg',
    color: 'from-green-500 to-teal-400',
  },
  {
    title: 'Object Detection System',
    description:
      'A computer vision project leveraging deep learning to detect and classify objects in images and video streams in real time.',
    longDescription:
      'Built an object detection system using Python and OpenCV, implementing pre-trained deep learning models for real-time object recognition. The system can identify multiple objects simultaneously, draw bounding boxes, and display confidence scores. Supports both image and video input sources.',
    tech: ['Python', 'OpenCV', 'TensorFlow', 'NumPy', 'Matplotlib'],
    features: [
      'Real-time object detection',
      'Multi-object simultaneous recognition',
      'Bounding box visualization',
      'Confidence score display',
      'Image and video input support',
    ],
    github: 'https://github.com/Praveen81234/object-detction-tensorflow',
    demo: '#',
    image: '/projects/cv.svg',
    color: 'from-orange-500 to-red-400',
  },
];

export const certifications: Certification[] = [
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte Australia via Forage',
    date: 'October 2025',
    description:
      'Completed an immersive virtual job simulation covering real-world data analysis and forensic technology tasks. Worked extensively with Tableau for data visualization, Excel for data manipulation, SQL for querying, and applied data storytelling techniques used by Deloitte consultants.',
    link: '#',
    image: '/deloitte-cert.jpg',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    title: 'Artificial Intelligence Internship',
    issuer: 'Personifwy (Online)',
    date: '2025',
    description:
      'Completed a structured AI internship program covering core machine learning concepts, neural networks, and practical AI application development. Gained hands-on experience with Python-based AI frameworks and real-world problem-solving scenarios.',
    link: '#',
    image: '/ai-cert.jpg',
    color: 'from-purple-500 to-pink-400',
  },
];

export const achievements = [

  'Strong command of DSA, DBMS, Operating Systems, Computer Networks, and OOP principles',
  'Currently advancing skills in MERN Stack Development and Advanced DSA',
  'Completed industry-recognized Data Analytics simulation with Deloitte Australia',
  'Completed AI Internship with practical machine learning project experience',
  'Maintaining 7.53 CGPA while actively building real-world projects',
];
