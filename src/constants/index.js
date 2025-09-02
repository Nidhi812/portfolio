import project1 from "../assets/projects/project1.jpg";
import project2 from "../assets/projects/picture2.png";


export const HERO_CONTENT = `I am a passionate Full Stack Developer with expertise in Java (Spring Boot Microservices), React.js, MySQL, and REST APIs. I have hands-on experience building scalable applications with secure authentication, role-based access control, and optimized database design. My goal is to leverage modern technologies to deliver impactful solutions that enhance user experiences and drive business growth.`;

export const ABOUT_TEXT = [
  `Hi, I’m Nidhi Panghal, a passionate Full Stack Developer with expertise in Java (Spring Boot Microservices), React.js, MySQL, and REST APIs. I enjoy building scalable, secure, and user-focused web applications that solve real-world problems.`,
  
  `I have recently completed my Post Graduate Diploma in Advanced Computing (CDAC, 2025) and hold a B.Tech in Computer Science (2024). Over the course of my learning, I have developed projects like a News Aggregator Platform, implementing JWT authentication, role-based access, personalized feeds, and activity tracking using Spring Boot Microservices and React.js.`,

  `Beyond coding, I take pride in my problem-solving abilities, adaptability, and teamwork skills. I enjoy exploring new technologies, contributing to innovative projects, and continuously improving my craft.`,

  ` My goal is to contribute as a Full Stack Developer in building impactful applications that enhance user experiences and drive business growth.`
];

export const DATA = [
  { title: "About", href: "#about" },
  { title: "Technologies", href: "#technologies" },
  { title: "Projects", href: "#projects" },
  { title: "Certificates", href: "#certificates" },
  { title: "Contact", href: "#contact" },
];


export const PROJECTS = [
  {
    title: "HeadLinr",
    image: project1,
    code: "https://github.com/Nidhi812/news-aggregator-project",
    description: [
      "Designed and developed a full-stack News Aggregator Platform using Spring Boot microservices, React.js, and MySQL.",
      "Implemented JWT-based authentication with role-based access (User, Admin, Reporter).",
      "Enabled features such as personalized feeds, interest tagging, bookmarking, liking, commenting, and sharing news.",
      "Integrated multiple RSS feeds to fetch real-time news, with admin-controlled reporter submissions.",
      "Optimized microservice communication using Eureka, API Gateway, and ensured scalability with modular architecture."
    ],
    technologies: ["Spring Boot", "React.js", "MySQL", "JWT", "Eureka", "API Gateway", "Tailwind CSS"],
  },
  {
    title: "Sentimental Analysis for Online Education by Using Tweets During and After COVID-19",
    image: project2,
    link: "https://www.propulsiontechjournal.com/index.php/journal/article/view/5987",
    description: [
      // "Developed a sentiment analysis tool to evaluate student feedback on online education using Twitter data.",
      // "Implemented data collection, preprocessing, and analysis pipelines to extract insights from tweets.",
      "Developed a sentiment analysis system to evaluate public perception of online education during and after COVID-19 using Twitter data.",
      "Preprocessed and cleaned large-scale tweet datasets with techniques like tokenization, stop-word removal, and lemmatization.",
      "Implemented Machine Learning models (Naive Bayes) and compared accuracy for sentiment classification.",
      "Visualized sentiment trends (positive, negative, neutral) to analyze the evolution of online learning acceptance post-pandemic.",
    ],
    technologies: ["Python","NLTK","Twitter API"],
  },

];

export const CONTACT = {
  address: "Meerut, Uttar Pradesh, India",
  phoneNo: "+91 8126922092",
  email: "nidhipanghal84@gmail.com",
};
