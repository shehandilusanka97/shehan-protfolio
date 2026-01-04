import { PortfolioData, Service, PortfolioProject, MailServiceConfig } from './types';

export const portfolioData: PortfolioData = {
  name: "Shehan Dilushanka",
  pageTitle: "Shehan Dilushanka - Software Engineer Portfolio",
  logoText: "SK",
  logoSrc: "",
  metaImage: "",
  description: "Software Engineer specializing in scalable, high performance, and accessible web applications, with proven experience delivering production grade mobile solutions for Corss platform. Proficient across the stack from modern frontend frameworks to backend services and APIs translating product requirements into secure, maintainable, and user friendly  web and mobile experiences.",
  profile: "",
  address: "New York, NY",
  phone: "+1 (555) 123-4567",
  email: "shehan.dilushanka@gmail.com",
  projects: [
    {
      title: "Health_Prediction_System",
      platform: "App",
      description: "A responsive personal portfolio website to showcase my projects and skills.",
      link: "https://github.com/shehandilusanka97/Health_Prediction_System",
      tags: ["Flutter", "Dart", "Firebase"],
      image: ""
    },
    {
      title: "Pizza Mania",
      platform: "Web",
      description: "A web application to manage daily tasks with features like deadlines, priorities, and notifications.",
      link: "https://github.com/shehandilusanka97/pizza-mania",
      tags: ["React", "TypeScript", "Node.js"],
      image: ""
    },
    {
      title: "Uber Clone",
      platform: "App",
      description: "A clone of the Uber app with real-time tracking and ride-hailing features.",
      link: "https://github.com/shehandilusanka97/uber-clone-reactnative",
      tags: ["React Native", "JavaScript", "Google Maps API"],
      image: ""
    },
    {
      title: "Dream Job Finder",
      platform: "App",
      description: "A mobile application to help users find their dream jobs based on their skills and preferences.",
      link: "https://github.com/shehandilusanka97/RN_FindYourDreamJob",
      tags: ["React Native", "Expo", "REST API"],
    }
  ],
  about: {
    subtitle: "A glimpse into my professional journey and philosophy",
    bioTitle: "Crafting Digital Excellence",
    bio: "Passionate Software Engineer with expertise in building scalable and high-performance web and mobile applications. Skilled in modern frontend frameworks, backend services, and API development. Committed to delivering secure, maintainable, and user-friendly digital experiences.",
    skills: [
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "React", level: 90 },
      { name: "Flutter", level: 80 },
    ],
    cvSrc: ""
  },
  contact_us: [
    {
      method: "email",
      src: "shehan@example.com",
      icon: "envelope"
    },
    {
      method: "linkedin",
      src: "https://www.linkedin.com/in/shehandilushanka",
      icon: "linkedin"
    },
    {
      method: "github",
      src: "https://github.com/shehandilusanka97",
      icon: "github"
    }
  ]
};

export const services: Service[] = [
  {
    icon: "fa-palette",
    title: "UI/UX Design",
    description: "Creating intuitive and beautiful interfaces that enhance user engagement and drive conversions.",
    features: [
      "User Research & Testing",
      "Wireframing & Prototyping",
      "Interactive Design"
    ]
  },
  {
    icon: "fa-code",
    title: "Web Development",
    description: "Building responsive, high-performance websites and applications with cutting-edge technologies.",
    features: [
      "Frontend & Backend Development",
      "E-commerce Solutions",
      "API Integration"
    ]
  },
  {
    icon: "fa-chart-line",
    title: "Digital Strategy",
    description: "Developing comprehensive digital roadmaps that align with your business objectives and brand vision.",
    features: [
      "Brand Positioning",
      "Market Analysis",
      "Growth Strategy"
    ]
  }
];

export const portfolioProjects: PortfolioProject[] = [
  {
    title: "Luxury Fashion E-commerce",
    description: "A premium online shopping experience for a high-end fashion brand",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
    tags: ["React", "Node.js", "MongoDB"],
    link: ""
  },
  {
    title: "Financial Analytics Dashboard",
    description: "Interactive data visualization for a wealth management platform",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1115&q=80",
    tags: ["Vue.js", "D3.js", "Firebase"],
    link: ""
  },
  {
    title: "Luxury Real Estate Platform",
    description: "A premium property listing and management system",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80",
    tags: ["Next.js", "GraphQL", "PostgreSQL"],
    link: ""
  }
];

export const mailServerConfig: MailServiceConfig = {
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  tls:{
    rejectUnauthorized: false,
    servername: "maxgo.dev.db@gmail.com"
  },
  auth: {
    user: "maxgo.dev.db@gmail.com",
    pass: "jbcb iqab zasu qslm",
  }
}