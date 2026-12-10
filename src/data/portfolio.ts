export interface DeliveredApp {
  name: string;
  url?: string;
  stack: string[];
  description: string;
  type: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Full-Stack" | "Data & BI" | "AI / ML" | "Automation";
  stack: string[];
  summary: string;
  highlights: string[];
  accent: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export const portfolioData = {
  profile: {
    name: "Bavankumar Baskar",
    shortName: "Bavankumar",
    initials: "BB",
    headline: "Software Engineer · Full-Stack, Python & AI/ML",
    roles: [
      "Full-Stack Software Engineer",
      "Python & Backend Developer",
      "Generative AI / ML Engineer",
      "Data & BI Analyst",
    ],
    summary:
      "Computer Science graduate (CGPA 8.75) building scalable web & mobile applications, automated data pipelines, interactive BI dashboards, and AI/ML solutions using Next.js, Python, Django, FastAPI, SQL, and Power BI.",
    location: "Madurai, Tamil Nadu, India",
    email: "bavankumar2002@gmail.com",
    phone: "+91 8072224577",
    linkedin: "https://linkedin.com/in/bavan-kumar-8b0735264",
    github: "https://github.com/Bavankumar2002",
    availability: "Open to Software Engineering, Full-Stack, Python, AI/ML & Data Roles",
  },
  about: {
    eyebrow: "01 / About Me",
    heading: "Engineering Reliable Software, Data & AI Systems",
    paragraphs: [
      "I'm Bavankumar Baskar, a Computer Science and Engineering graduate (B.Tech, CGPA 8.75) from K.L.N College of Engineering, based in Madurai, India. I specialize in turning complex requirements into clean, production-ready web, mobile, and data applications.",
      "Currently working as a Software Developer at Shreetech Innovative IT R&D, I build full-stack web platforms with Next.js and Python, cross-platform React Native mobile apps, automated Python/SQL data validation pipelines, and machine learning workflows.",
    ],
    pillars: [
      {
        title: "Full-Stack Web & Mobile",
        detail: "Production SSR web apps in Next.js & React.js alongside cross-platform React Native mobile apps.",
      },
      {
        title: "Python & Backend APIs",
        detail: "Scalable RESTful services, ORM modeling, and automation with Django, FastAPI, Flask, and SQL.",
      },
      {
        title: "Generative AI & ML",
        detail: "RAG pipelines, LangChain, LLM integrations, and OpenCV/scikit-learn computer vision systems.",
      },
      {
        title: "Data & BI Analytics",
        detail: "Automated Pandas/SQL ETL & quality-control pipelines feeding interactive Power BI dashboards.",
      },
    ],
  },
  stats: [
    { label: "B.Tech CSE CGPA", value: "8.75", detail: "K.L.N College of Engineering" },
    { label: "Live Production Apps", value: "3+", detail: "Web & Cross-Platform Mobile" },
    { label: "AI, Data & Web Projects", value: "4+", detail: "End-to-End Pipelines & Apps" },
    { label: "Core Disciplines", value: "5", detail: "Full-Stack, Python, AI/ML, BI, QA" },
  ],
  experience: {
    role: "Software Developer",
    company: "Shreetech Innovative IT R&D",
    period: "Feb 2026 – Present",
    location: "India",
    highlights: [
      "Developed, maintained, and optimized full-stack web and backend applications using Python, RESTful APIs, Next.js, React.js, and SQL databases.",
      "Built cross-platform mobile applications with React Native integrated with scalable backend services and relational databases.",
      "Designed automated data processing and validation pipelines using Python, Pandas, and SQL to ensure high data accuracy and quality control (QC).",
      "Implemented Machine Learning and Data Science workflows to turn complex datasets into structured, actionable insights.",
    ],
    deliveredApps: [
      {
        name: "Tpom Website",
        url: "https://www.tpom.in",
        stack: ["Next.js", "SSR", "SEO", "Responsive UI"],
        description:
          "Engineered a modern, responsive production web application with server-side rendering for optimal performance and search visibility.",
        type: "Production Web App",
      },
      {
        name: "AP Trust Website",
        url: "https://www.aptrustmadurai.org",
        stack: ["PHP", "Dynamic Modules", "Forms"],
        description:
          "Developed and maintained the official organizational website handling dynamic content modules, contact forms, and workflows.",
        type: "Organizational Platform",
      },
      {
        name: "Blood Donor App",
        stack: ["React Native", "RESTful APIs", "Real-Time Search"],
        description:
          "Built a cross-platform mobile application connecting blood donors with recipients featuring donor registration, real-time search, and notifications.",
        type: "Mobile Application",
      },
    ] as DeliveredApp[],
  },
  projects: [
    {
      id: "dataspark",
      title: "DataSpark – Global Electronics Analytics",
      subtitle: "Retail & Customer Intelligence Pipeline",
      category: "Data & BI",
      stack: ["Python", "Pandas", "SQL", "Power BI", "EDA"],
      summary:
        "End-to-end retail analytics pipeline transforming raw electronics sales and customer datasets into executive Power BI KPI dashboards.",
      highlights: [
        "Built Python & Pandas pipelines to clean, validate, and transform large retail and customer datasets.",
        "Performed SQL-based sales, growth, and customer segmentation analysis to uncover top-performing products and market opportunities.",
        "Designed interactive Power BI dashboards with dynamic filters, KPIs, and drill-through reports.",
      ],
      accent: "from-emerald-500/15 to-teal-500/15",
    },
    {
      id: "redbus-scraper",
      title: "Redbus Data Scraping & Filtering App",
      subtitle: "Guvi Capstone · Automated Transit Intelligence",
      category: "Automation",
      stack: ["Python", "Selenium", "Pandas", "SQL", "Streamlit"],
      summary:
        "Automated web extraction and real-time transit route exploration platform backed by structured SQL storage.",
      highlights: [
        "Automated structured route & competitor data extraction using Python and Selenium.",
        "Cleaned, validated, and standardized transit datasets with Pandas before persisting to SQL databases.",
        "Built an interactive Streamlit dashboard for real-time querying, filtering, and visual exploration.",
      ],
      accent: "from-emerald-500/20 to-teal-500/20",
    },
    {
      id: "inventory-system",
      title: "Online Inventory Management System",
      subtitle: "Full-Stack Role-Based Enterprise Platform",
      category: "Full-Stack",
      stack: ["Python", "Django", "RESTful APIs", "MySQL", "Bootstrap"],
      summary:
        "Full-stack inventory platform managing products, suppliers, stock levels, and transactions with RBAC and automated alerts.",
      highlights: [
        "Architected relational MySQL schemas via Django ORM for fast CRUD operations and inventory reporting.",
        "Implemented automated low-stock alerts, product search, and real-time stock updates.",
        "Enforced user authentication, role-based access control (RBAC), and server-side validation.",
      ],
      accent: "from-violet-500/20 to-purple-500/20",
    },
    {
      id: "face-mask-detection",
      title: "Face Mask Detection",
      subtitle: "Computer Vision & SVM Classification Pipeline",
      category: "AI / ML",
      stack: ["Python", "OpenCV", "scikit-learn", "SVM", "Image Processing"],
      summary:
        "Automated computer vision classification pipeline detecting masked vs. unmasked faces for public safety monitoring.",
      highlights: [
        "Built an end-to-end image preprocessing, feature extraction, and classification pipeline with OpenCV.",
        "Trained and evaluated Support Vector Machine (SVM) models using scikit-learn for reliable detection accuracy.",
      ],
      accent: "from-amber-500/20 to-orange-500/20",
    },
  ] as ProjectItem[],
  skillGroups: [
    {
      title: "Programming Languages",
      subtitle: "Core & Systems",
      skills: ["Python (3.12+)", "SQL", "JavaScript", "Java", "C", "C++", "HTML5", "CSS3"],
    },
    {
      title: "Frontend & Mobile",
      subtitle: "Modern UI & SSR",
      skills: ["Next.js", "React.js", "React Native", "Tailwind CSS", "Bootstrap", "Streamlit"],
    },
    {
      title: "Backend & Databases",
      subtitle: "APIs & Persistence",
      skills: [
        "Django",
        "FastAPI",
        "Flask",
        "AsyncIO",
        "RESTful APIs",
        "Microservices",
        "PostgreSQL",
        "MySQL",
        "SSMS",
        "Redis",
      ],
    },
    {
      title: "Generative AI & ML",
      subtitle: "LLMs & Vision",
      skills: [
        "Generative AI",
        "LLMs",
        "RAG",
        "LangChain",
        "Prompt Engineering",
        "OpenAI / Gemini APIs",
        "Hugging Face",
        "scikit-learn",
        "OpenCV",
        "SVM",
        "NLP",
      ],
    },
    {
      title: "Data, BI & Quality",
      subtitle: "Analytics & Testing",
      skills: [
        "Power BI",
        "Pandas",
        "NumPy",
        "EDA",
        "Automated Data Pipelines",
        "Selenium",
        "Test Automation",
        "Manual Testing",
        "Git",
      ],
    },
  ] as SkillGroup[],
  education: [
    {
      degree: "B.Tech – Computer Science and Engineering",
      institution: "K.L.N College of Engineering",
      period: "2020 – 2024",
      score: "CGPA: 8.75",
    },
    {
      degree: "HSC – State Board",
      institution: "Higher Secondary Education",
      period: "2020",
      score: "67%",
    },
    {
      degree: "SSLC – State Board",
      institution: "Secondary School Education",
      period: "2018",
      score: "77%",
    },
  ] as EducationItem[],
  certifications: [
    {
      title: "IIT-M Pravartak – Advanced Programmer (Data Science Mastery)",
      issuer: "IIT Madras Pravartak",
    },
    {
      title: "Software Development: C, C++, Java, Python",
      issuer: "Core Programming Certification",
    },
    {
      title: "Web Development Workshop: HTML, CSS, JavaScript",
      issuer: "Frontend Foundations",
    },
  ],
};
