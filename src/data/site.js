// EDIT YOUR PORTFOLIO CONTENT HERE. Most text, links and cards are controlled by this file.
export const profile = {
  name: "Prince Namdev",
  role: "B.Tech CSE Student | Frontend & Full-Stack Developer",
  headline: "Building ideas into useful digital experiences.",
  intro: "Hi, I'm Prince Namdev. I'm a B.Tech Computer Science student interested in web development, problem-solving and building practical projects.",
  location: "India",
  graduation: "B.Tech CSE Student",
  email: "princenamdev.511@gmail.com", 
  phone: "780 600 4885", 
  whatsapp: "917806004885",
  github: "https://github.com/princenamdev511-pixel",
  linkedin: "https://www.linkedin.com/in/prince-namdev-272a7433b", 
  leetcode: "https://leetcode.com/u/UmTWXeOjvG/", 
  resume: "",
  college: "Shri ram institute of Technology ", 
  cgpa: "B.Tech CSE", 
};

export const nav = [
  { label: "Home", id: "home" }, { label: "About", id: "about" },
  { label: "Skills", id: "skills" }, { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Certifications", id: "certifications" },
  { label: "Internships", id: "internships" }, { label: "Achievements", id: "achievements" },
  { label: "Resume", id: "resume" }, { label: "Contact", id: "contact" },
];

export const social = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  ...(profile.leetcode ? [{ label: "LeetCode", href: profile.leetcode }] : []),
];

export const techLogos = ["HTML", "CSS", "JavaScript", "React",  "Node.js + Express.js ","Next.js", "MongoDB"];
export const heroStats = [
  { number: "B.Tech", label: "Computer Science & Engineering" },
  { number: "Projects", label: "Learning by building" },
];
export const stats = [
  { number: "React", label: "Frontend development" },
  { number: "Java", label: "Programming & DSA practice" },
  { number: "Python", label: "Data analysis projects" },
  { number: "Git", label: "Version control" },
];

export const bio = [
  "I'm a B.Tech Computer Science and Engineering student who enjoys learning programming and building useful applications.",
  "I have worked with frontend technologies and explored backend development, databases and Python-based projects. I like understanding how things work and improving my skills through hands-on practice.",
];

export const skillGroups = [
  { title: "Programming Languages", icon: "Code2", items: ["Java", "JavaScript", "Python"], level: 85 },
  { title: "Frontend", icon: "Layout", items: ["HTML", "CSS", "React", "Tailwind CSS", "Vite"], level: 75 },
  { title: "Backend", icon: "Server", items: ["Node.js", "Express.js", "REST APIs"], level: 70 },
  { title: "Databases", icon: "Database", items: ["MongoDB", "MySQL", "SQL"], level: 70 },
  { title: "Python & Data", icon: "Brain", items: ["Python", "NumPy", "Pandas"], level: 55 },
  { title: "Tools", icon: "Wrench", items: ["Git", "GitHub", "VS Code", "Linux"], level: 65 },
];

export const projects = [
  { title: "Student Performance Analytics System", category: "Python", year: "2026", blurb: "A Python project that reads student marks and analyzes totals, averages, grades, pass/fail status and subject-wise performance.", stack: ["Python", "Pandas", "NumPy"], image: "/img/smartattend.png", live: "#", code: "https://github.com/princenamdev511-pixel/student-performance-analytics" },
  { title: "Notepad Website", category: "Frontend", year: "2026", blurb: "A notes application concept with note creation, editing, deletion, search and category organization.", stack: ["React", "JavaScript", "CSS"], image: "/img/books.png", live: "#", code: "#" },
  { title: "Nova Shop", category: "Full-Stack", year: "2026", blurb: "An e-commerce project exploring product browsing, cart functionality and user-facing shopping flows.", stack: ["React", "Node.js", "Express", "MongoDB"], image: "/img/courses-hero.png", live: "#", code: "#" },
  { title: "Hand Nova", category: "Computer Vision", year: "2026", blurb: "A hand-gesture drawing project exploring hand landmark detection and on-screen drawing tools.", stack: ["React", "MediaPipe", "Vite"], image: "/img/backstage.png", live: "#", code: "#" },
];

export const education = [
  { period: "2024 — 2028", title: "B.Tech in Computer Science & Engineering", place: profile.college, detail: "Currently pursuing B.Tech in Computer Science and Engineering . Developing technical skills in Java,  Data Structures and Algorithms, and Full Stack Web Development. Maintaining an academic CGPA of 7.6  while continuously improving programming and problem-solving skills." },
  { period: "2024", title: "Class XII", place: "Government Higher Secondary School Pahadi (Niwar)", detail: "Completed Class 12 with Agriculture as a subject, gaining basic knowledge of agricultural practices, crop production, soil management, and farming techniques." },
  { period: "2022", title: "Class X", place: "Government Higher Secondary School Pahadi (Niwar)", detail: "Completed Class 10 with Information Technology (IT) as a subject, gaining basic knowledge of computer fundamentals, digital tools, and information technology." },
];

export const certifications = [
  { title: "Career Edge – Young Professional", issuer: "TCS iON", date: "2026", link: "https://lnkd.in/p/dNturDXN" },
  { title: "AWS Cloud Fundamentals", issuer: "AWS", date: "2026", link: "https://lnkd.in/p/dsiRj2p6" },
  { title: "AWS Generative AI Fundamentals – Technical Training", issuer: "AWS", date: "2026", link: "https://lnkd.in/p/dudTbGn8" },
  { title: "Data Analytics", issuer: "Cisco Networking Academy", date: "2026", link: "https://lnkd.in/p/ddvrsyfm" },
];

export const internships = [
  { period: " 1 month ", role: " python with AI ", company: "EWB Courses (EWB EduTech Private Limited)", location: "Remote (Online)", points: ["Completed a one-month online internship in Python with AI at EWB EduTech. Learned Python, NumPy, and Pandas, and developed a Student Performance Analytics project using Python for data analysis."],
    link : "https://lnkd.in/p/dCnDEBki",
   },
];
export const achievements = [
  { title: "TCS iON Career Edge – Young Professional", detail: "Successfully completed a two-week professional course offered by TCS iON, covering communication skills, presentation skills, soft skills, accounting and IT fundamentals, and career readiness", year: "2026", 
    link : "https://lnkd.in/p/dNturDXN", },
     {
  title: "AWS Cloud Fundamentals",
  detail: "Successfully completed AWS Cloud Fundamentals training, gaining foundational knowledge of cloud computing, AWS services, and cloud concepts.",
  year: "2026",
  link: "https://lnkd.in/p/dsiRj2p6",
},
  {
  title: "AWS Generative AI Fundamentals – Technical Training",
  detail: "Successfully completed Generative AI Fundamentals technical training through a college training batch, gaining foundational knowledge of Generative AI and AWS services.",
  year: "2026",
  link: "https://lnkd.in/p/dudTbGn8",
},
{
  title: "Data Analytics – Cisco Networking Academy",
  detail: "Successfully completed the Data Analytics course through Cisco Networking Academy, gaining foundational knowledge of data analytics concepts and techniques.",
  year: "2026",
  link: "https://lnkd.in/p/ddvrsyfm",
},
];
export const resumeHighlights = [
  "B.Tech Computer Science & Engineering student",
  "Frontend and full-stack development projects",
  "Java, JavaScript, Python and SQL",
];
export const contact = {
  email: profile.email,
  phone: profile.phone,
  location: profile.location,
};
