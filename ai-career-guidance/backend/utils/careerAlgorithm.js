// Career recommendation algorithm based on interest and skill scores
const getCareerRecommendation = (interestAnswers, skillAnswers) => {
  // Ensure we have objects, not Maps
  const interest = typeof interestAnswers === 'object' && interestAnswers.constructor === Map
    ? Object.fromEntries(interestAnswers)
    : interestAnswers || {};
  const skills = typeof skillAnswers === 'object' && skillAnswers.constructor === Map
    ? Object.fromEntries(skillAnswers)
    : skillAnswers || {};

  // Calculate scores for different career categories
  const scores = {
    softwareDev: ((interest['1'] || 0) + (interest['2'] || 0) + (interest['6'] || 0) + (interest['7'] || 0)) / 4 +
                 ((skills['1'] || 0) + (skills['2'] || 0) + (skills['6'] || 0) + (skills['7'] || 0)) / 4,
    uiUxDesign: ((interest['3'] || 0) + (interest['8'] || 0)) / 2 +
                ((skills['3'] || 0) + (skills['8'] || 0)) / 2,
    cybersecurity: ((interest['4'] || 0) + (interest['9'] || 0)) / 2 +
                   ((skills['4'] || 0) + (skills['9'] || 0)) / 2,
    digitalMarketing: ((interest['5'] || 0) + (interest['10'] || 0)) / 2 +
                     ((skills['5'] || 0) + (skills['10'] || 0)) / 2,
    dataAnalysis: ((interest['2'] || 0) + (interest['7'] || 0)) / 2 +
                  ((skills['2'] || 0) + (skills['7'] || 0)) / 2,
  };

  // Find the highest scoring career
  const bestCareer = Object.keys(scores).reduce((a, b) =>
    scores[a] > scores[b] ? a : b
  );

  // Career mappings
  const careerMap = {
    softwareDev: {
      title: "Software Developer",
      description: "Build applications and solve complex problems with code",
      skills: ["JavaScript", "Python", "SQL", "Git"],
      resources: [
        { name: "freeCodeCamp", url: "https://www.freecodecamp.org/", type: "Free Courses" },
        { name: "The Odin Project", url: "https://www.theodinproject.com/", type: "Free Curriculum" },
        { name: "Codecademy", url: "https://www.codecademy.com/", type: "Interactive Learning" },
        { name: "CS50 (Harvard)", url: "https://cs50.harvard.edu/college/2024/spring/", type: "University Course" },
        { name: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", type: "Documentation" }
      ]
    },
    uiUxDesign: {
      title: "UI/UX Designer",
      description: "Create beautiful and user-friendly digital experiences",
      skills: ["Figma", "User Research", "Wireframing", "Prototyping"],
      resources: [
        { name: "Google UX Design", url: "https://grow.google/ux-design/", type: "Free Certificate" },
        { name: "Coursera UX Course", url: "https://www.coursera.org/specializations/google-ux-design", type: "Professional Course" },
        { name: "Interaction Design Foundation", url: "https://www.interaction-design.org/", type: "Design Theory" },
        { name: "Figma Learn", url: "https://www.figma.com/resources/learn-design/", type: "Tool Tutorials" },
        { name: "Dribbble", url: "https://dribbble.com/", type: "Inspiration & Community" }
      ]
    },
    cybersecurity: {
      title: "Cybersecurity Specialist",
      description: "Protect systems and data from digital threats",
      skills: ["Network Security", "Vulnerability Assessment", "Firewalls", "Ethical Hacking"],
      resources: [
        { name: "Cybrary", url: "https://www.cybrary.it/", type: "Free Training" },
        { name: "TryHackMe", url: "https://tryhackme.com/", type: "Practical Labs" },
        { name: "CompTIA Security+", url: "https://www.comptia.org/certifications/security", type: "Certification" },
        { name: "OWASP", url: "https://owasp.org/www-project-top-ten/", type: "Security Standards" },
        { name: "HackTheBox", url: "https://www.hackthebox.com/", type: "CTF Challenges" }
      ]
    },
    digitalMarketing: {
      title: "Digital Marketing Specialist",
      description: "Grow brands and engage audiences online",
      skills: ["Social Media", "SEO", "Content Creation", "Analytics"],
      resources: [
        { name: "Google Digital Garage", url: "https://learndigital.withgoogle.com/digitalgarage", type: "Free Certificate" },
        { name: "HubSpot Academy", url: "https://academy.hubspot.com/", type: "Marketing Courses" },
        { name: "Google Ads Certification", url: "https://ads.google.com/home/courses/", type: "Ads Certification" },
        { name: "SEMrush Learning", url: "https://www.semrush.com/academy/", type: "SEO Tools" },
        { name: "Buffer Social Media Guide", url: "https://buffer.com/library/", type: "Social Media Resources" }
      ]
    },
    dataAnalysis: {
      title: "Data Analyst",
      description: "Extract insights from data to drive business decisions",
      skills: ["SQL", "Statistics", "Data Visualization", "Excel"],
      resources: [
        { name: "Google Data Analytics", url: "https://grow.google/data-analytics/", type: "Free Certificate" },
        { name: "Kaggle Learn", url: "https://www.kaggle.com/learn", type: "Free Courses" },
        { name: "DataCamp", url: "https://www.datacamp.com/", type: "Interactive Learning" },
        { name: "Tableau Public", url: "https://public.tableau.com/en-us/s/", type: "Visualization Tool" },
        { name: "SQLZoo", url: "https://sqlzoo.net/", type: "SQL Practice" }
      ]
    },
  };

  const career = careerMap[bestCareer];

  return {
    career: career.title,
    description: career.description,
    skills: career.skills,
    resources: career.resources,
    score: Math.round(scores[bestCareer] * 10) / 10, // Round to 1 decimal
  };
};

const generateActionPlan = (career) => {
  const plans = {
    "Software Developer": [
      "Learn a programming language (JavaScript/Python)",
      "Build small projects on GitHub",
      "Take online courses (freeCodeCamp, Codecademy)",
      "Join coding communities (Stack Overflow, Reddit)",
      "Get a computer science degree or bootcamp",
    ],
    "UI/UX Designer": [
      "Learn design tools (Figma, Adobe XD)",
      "Study UI/UX principles and user research",
      "Build a portfolio with design projects",
      "Take design courses (Coursera, Interaction Design Foundation)",
      "Network with designers on LinkedIn/Dribbble",
    ],
    "Cybersecurity Specialist": [
      "Learn networking fundamentals",
      "Get certifications (CompTIA Security+, CEH)",
      "Study ethical hacking and penetration testing",
      "Join cybersecurity communities",
      "Pursue a degree in cybersecurity or IT",
    ],
    "Digital Marketing Specialist": [
      "Learn social media marketing and SEO",
      "Study Google Analytics and advertising",
      "Build a portfolio with marketing campaigns",
      "Get certifications (Google Ads, HubSpot)",
      "Network in marketing communities",
    ],
    "Data Analyst": [
      "Learn SQL and Excel advanced functions",
      "Study statistics and data visualization",
      "Practice with datasets (Kaggle)",
      "Get certifications (Google Data Analytics)",
      "Take courses in Python/R for data analysis",
    ],
  };

  return plans[career] || ["Research your chosen career path", "Take relevant courses", "Build a portfolio", "Network in your field", "Gain practical experience"];
};

module.exports = { getCareerRecommendation, generateActionPlan };