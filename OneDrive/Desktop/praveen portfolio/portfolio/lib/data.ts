// lib/data.ts — All real portfolio data sourced from Praveen Humnabade's resume

export const personalInfo = {
  name: "Praveen Humnabade",
  title: "Computer Science Engineer",
  roles: [
    "AI & ML Enthusiast",
    "Full-Stack Developer",
    "Problem Solver",
    "Open Source Contributor",
    "DSA Enthusiast",
  ],
  email: "praveenhumnabade2@gmail.com",
  phone: "+91-8123427503",
  location: "Bidar, Karnataka, India",
  github: "https://github.com/Praveen81234",
  linkedin: "https://www.linkedin.com/in/praveen-humnabade",
  leetcode: "https://leetcode.com/Praveen_humnabade",
  gfg: "https://www.geeksforgeeks.org/profile/praveenhumnabade2",
  resume: "/resume.pdf",
  profileImage: "/profile.jpg",
  about: `Motivated Computer Science Engineering student specializing in Artificial Intelligence & Machine Learning at Parul University, with a strong passion for building scalable software and data-driven solutions. Proficient in Java, Python, and modern web technologies, with hands-on project experience in REST APIs, machine learning pipelines, and full-stack web development.

I thrive at the intersection of software engineering and data analytics — whether it's architecting clean backend systems, training ML models, or crafting intuitive user interfaces. Currently deepening my expertise in MERN Stack Development and Advanced Data Structures & Algorithms, with 100+ coding challenges solved across LeetCode and GeeksforGeeks.

When I'm not coding, I'm exploring new technologies, contributing to open-source projects, and continuously leveling up my skills to be job-ready for top-tier software engineering roles.`,
  funFacts: [
    "🧠 Solved 100+ DSA problems on LeetCode & GFG",
    "🤖 Built an AI Object Detection system using Python",
    "🌦️ Created a real-time Weather App using Flask & OpenWeatherAPI",
    "📊 Completed Deloitte Data Analytics Simulation on Forage",
    "🚀 Currently learning MERN Stack & Advanced DSA",
    "💡 Strong believer in clean code and continuous learning",
  ],
};

export const stats = [
  { label: "DSA Problems Solved", value: 100, suffix: "+", icon: "Code2" },
  { label: "Projects Built", value: 4, suffix: "+", icon: "FolderOpen" },
  { label: "Certifications", value: 2, suffix: "", icon: "Award" },
  { label: "CGPA", value: 7.53, suffix: "/10", icon: "GraduationCap", decimal: true },
];

export const skills = [
  {
    category: "Programming Languages",
    icon: "Code2",
    color: "from-blue-500 to-cyan-400",
    glow: "rgba(0,212,255,0.3)",
    items: [
      { name: "Java", level: 80 },
      { name: "Python", level: 85 },
      { name: "C", level: 70 },
      { name: "SQL", level: 75 },
    ],
  },
  {
    category: "Web Development",
    icon: "Globe",
    color: "from-purple-500 to-pink-400",
    glow: "rgba(159,92,247,0.3)",
    items: [
      { name: "HTML & CSS", level: 85 },
      { name: "Flask", level: 75 },
      { name: "Django", level: 65 },
      { name: "REST API", level: 70 },
    ],
  },
  {
    category: "Data & Analytics",
    icon: "BarChart3",
    color: "from-emerald-500 to-teal-400",
    glow: "rgba(16,185,129,0.3)",
    items: [
      { name: "Tableau", level: 70 },
      { name: "Microsoft Excel", level: 80 },
      { name: "Data Visualization", level: 72 },
      { name: "MySQL", level: 75 },
    ],
  },
  {
    category: "CS Fundamentals",
    icon: "Cpu",
    color: "from-orange-500 to-yellow-400",
    glow: "rgba(249,115,22,0.3)",
    items: [
      { name: "Data Structures & Algorithms", level: 75 },
      { name: "OOP", level: 80 },
      { name: "DBMS", level: 72 },
      { name: "Operating Systems", level: 70 },
      { name: "Computer Networks", level: 68 },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "Wrench",
    color: "from-sky-500 to-blue-400",
    glow: "rgba(14,165,233,0.3)",
    items: [
      { name: "Git & GitHub", level: 82 },
      { name: "VS Code", level: 90 },
      { name: "Jupyter Notebook", level: 78 },
      { name: "Linux Basics", level: 60 },
    ],
  },
  {
    category: "Currently Learning",
    icon: "Sparkles",
    color: "from-rose-500 to-pink-400",
    glow: "rgba(244,63,94,0.3)",
    items: [
      { name: "React.js", level: 55 },
      { name: "Node.js", level: 45 },
      { name: "MongoDB", level: 40 },
      { name: "Advanced DSA", level: 60 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Weather App",
    tagline: "Real-Time Weather at Your Fingertips",
    description:
      "A full-stack weather application built with Flask and the OpenWeatherMap API. Users can search any city worldwide and instantly receive live weather data including temperature, humidity, wind speed, UV index, and a 5-day forecast — all displayed in a clean, responsive interface.",
    image: "/weather-app.jpg",
    tags: ["Python", "Flask", "HTML", "CSS", "OpenWeather API", "REST API"],
    year: "2025",
    github: "https://github.com/Praveen81234",
    demo: "#",
    features: [
      "Live weather data via OpenWeatherMap API",
      "Dynamic city-based search with real-time updates",
      "5-day weather forecast display",
      "Responsive UI with weather condition icons",
      "Error handling for invalid city names",
    ],
    category: "Full-Stack Web App",
    status: "Completed",
  },
  {
    id: 2,
    title: "Lost & Found Portal",
    tagline: "Connecting People with Their Lost Belongings",
    description:
      "A community-driven web portal that helps people report lost items and search for found ones. Built with Java and HTML/CSS, the platform features intuitive item reporting forms, a searchable listings dashboard, and a clean user experience for campus or community-wide deployment.",
    image: "/lost-found.jpg",
    tags: ["Java", "HTML", "CSS", "JDBC", "MySQL"],
    year: "2025",
    github: "https://github.com/Praveen81234",
    demo: "#",
    features: [
      "Report lost or found items with descriptions & images",
      "Searchable item database with category filters",
      "User-friendly reporting and discovery interface",
      "Contact integration to connect item owner and finder",
      "Responsive design for mobile and desktop",
    ],
    category: "Web Application",
    status: "Completed",
  },
  {
    id: 3,
    title: "Text Classification Engine",
    tagline: "NLP-Powered Intelligent Document Classification",
    description:
      "A machine learning pipeline built in Python that classifies text documents into predefined categories using Natural Language Processing techniques. The project implements tokenization, TF-IDF vectorization, and multiple classifier models, achieving strong accuracy on benchmark datasets.",
    image: "/text-classification.jpg",
    tags: ["Python", "scikit-learn", "NLP", "TF-IDF", "Pandas", "NumPy"],
    year: "2024",
    github: "https://github.com/Praveen81234",
    demo: "#",
    features: [
      "Text preprocessing: tokenization, stop-word removal, lemmatization",
      "TF-IDF vectorization for feature extraction",
      "Multiple ML classifiers: Naïve Bayes, SVM, Logistic Regression",
      "Model evaluation with accuracy, precision, recall metrics",
      "Jupyter Notebook with full exploratory data analysis",
    ],
    category: "Machine Learning",
    status: "Completed",
  },
  {
    id: 4,
    title: "Object Detection System",
    tagline: "Real-Time Computer Vision with Deep Learning",
    description:
      "A real-time object detection application leveraging Python's computer vision libraries. The system identifies and localizes multiple objects in images and video streams, drawing bounding boxes and confidence scores — demonstrating practical application of deep learning in computer vision.",
    image: "/object-detection.jpg",
    tags: ["Python", "OpenCV", "Deep Learning", "NumPy", "Matplotlib"],
    year: "2024",
    github: "https://github.com/Praveen81234",
    demo: "#",
    features: [
      "Real-time multi-object detection in images and video",
      "Bounding box rendering with confidence scores",
      "Support for multiple pre-trained model architectures",
      "Frame-by-frame processing with FPS counter",
      "Export detection results as annotated images",
    ],
    category: "Computer Vision / AI",
    status: "Completed",
  },
];

export const experience = [
  {
    company: "Personifwy",
    role: "Artificial Intelligence Intern",
    duration: "2025",
    type: "Internship",
    location: "Remote",
    description:
      "Completed a hands-on AI internship focused on practical applications of artificial intelligence and machine learning. Worked on real-world AI tasks, gaining exposure to model development workflows, data preprocessing, and deployment-ready AI solutions.",
    responsibilities: [
      "Developed and tested AI/ML models for real-world use cases",
      "Applied Python and ML libraries to build and evaluate AI solutions",
      "Collaborated on data preprocessing and feature engineering pipelines",
      "Documented model performance metrics and prepared technical reports",
      "Participated in code reviews and agile development sprints",
    ],
    skills: ["Python", "Machine Learning", "Data Preprocessing", "AI Modeling"],
    color: "from-purple-500 to-pink-500",
  },
];

export const education = [
  {
    institution: "Parul University",
    degree: "B.Tech in Computer Science Engineering (AI & ML)",
    location: "Vadodara, Gujarat",
    duration: "2024 – 2028",
    grade: "7.53 / 10 CGPA",
    type: "University",
    status: "Ongoing",
    courses: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Artificial Intelligence",
      "Machine Learning",
      "Object-Oriented Programming",
      "Software Engineering",
    ],
    color: "from-blue-500 to-purple-500",
    icon: "GraduationCap",
  },
  {
    institution: "Shaheen Independent PU College",
    degree: "Class XII — Karnataka State Board (PCMB)",
    location: "Bidar, Karnataka",
    duration: "2022 – 2024",
    grade: "83.67%",
    type: "Higher Secondary",
    status: "Completed",
    courses: ["Physics", "Chemistry", "Mathematics", "Biology"],
    color: "from-emerald-500 to-teal-500",
    icon: "BookOpen",
  },
  {
    institution: "Kendriya Vidyalaya AFS Bidar",
    degree: "Class X — CBSE",
    location: "Bidar, Karnataka",
    duration: "Till 2022",
    grade: "78.40%",
    type: "Secondary",
    status: "Completed",
    courses: ["Science", "Mathematics", "Social Science", "English", "Hindi"],
    color: "from-orange-500 to-red-500",
    icon: "School",
  },
];

export const certifications = [
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte Australia",
    platform: "Forage",
    date: "October 2025",
    credentialUrl: "https://www.theforage.com",
    description:
      "Completed Deloitte Australia's virtual job simulation covering real-world data analytics workflows. Gained hands-on experience with data analysis, forensic technology, business reporting, and data visualization using Tableau, Excel, and SQL.",
    skills: ["Tableau", "Excel", "SQL", "Data Visualization", "Forensic Technology", "Business Analysis"],
    color: "from-blue-600 to-cyan-500",
    logo: "📊",
    badge: "Data Analytics",
  },
  {
    title: "Artificial Intelligence Internship Certificate",
    issuer: "Personifwy",
    platform: "Personifwy",
    date: "2025",
    credentialUrl: "#",
    description:
      "Earned certification upon successful completion of an AI internship program. Demonstrated proficiency in applying machine learning concepts and Python-based AI tools to solve practical problems.",
    skills: ["Python", "Machine Learning", "Artificial Intelligence", "Data Preprocessing"],
    color: "from-purple-600 to-pink-500",
    logo: "🤖",
    badge: "Artificial Intelligence",
  },
];

export const timeline = [
  {
    year: "2022",
    title: "Class X — CBSE",
    org: "Kendriya Vidyalaya AFS Bidar",
    desc: "Secured 78.40% in CBSE board exams, building a strong foundation in Mathematics and Science.",
    icon: "School",
    color: "bg-orange-500",
  },
  {
    year: "2024",
    title: "Class XII — Karnataka State Board",
    org: "Shaheen Independent PU College",
    desc: "Achieved 83.67% in PCM stream. Developed strong analytical thinking and problem-solving skills.",
    icon: "BookOpen",
    color: "bg-emerald-500",
  },
  {
    year: "2024",
    title: "B.Tech CSE (AI & ML) — Started",
    org: "Parul University, Vadodara",
    desc: "Enrolled in B.Tech Computer Science Engineering with AI & ML specialization. Began competitive programming journey.",
    icon: "GraduationCap",
    color: "bg-blue-500",
  },
  {
    year: "2025",
    title: "AI Internship @ Personifwy",
    org: "Personifwy (Remote)",
    desc: "Completed hands-on Artificial Intelligence internship, building and evaluating ML models for real-world use cases.",
    icon: "Briefcase",
    color: "bg-purple-500",
  },
  {
    year: "2025",
    title: "Deloitte Data Analytics Simulation",
    org: "Forage",
    desc: "Completed Deloitte Australia's Data Analytics virtual job simulation, working with Tableau, SQL, and Excel.",
    icon: "Award",
    color: "bg-cyan-500",
  },
  {
    year: "2025",
    title: "100+ DSA Problems Solved",
    org: "LeetCode & GeeksforGeeks",
    desc: "Crossed 100+ solved problems in Data Structures & Algorithms across LeetCode and GeeksforGeeks platforms.",
    icon: "Code2",
    color: "bg-pink-500",
  },
];
