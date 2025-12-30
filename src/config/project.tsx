import { StaticImageData } from 'next/image';
import Workstat from '@/images/workstat_new.png';
import LivinAds from '@/images/livinads_new.png';
import SunriseMorning from '@/images/sunrise_new.png';
import ManasviFoundation from '@/images/manasvi_new.png';

export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  image: StaticImageData | string;
  link: string | null;
  github: string | null;
  featured: boolean;
  tags: string[];
}

export type ProjectsData = Project[];

export const PROJECTS_DATA: ProjectsData =
  [
    {
      id: 1,
      title: "Workstat – Productivity and Behavior Tracking Platform",
      description: "A full-stack monitoring system to analyze employee activity, productivity, and real-time engagement.",
      longDescription: "Designed a full-stack monitoring system to analyze employee activity, productivity, and real-time engagement. Used Next.js (App Router) for front-end, PostgreSQL + Drizzle ORM for backend data modeling, and Socket.io for live status updates. Integrated modules like Timesheets, Employee Analytics, Shift Scheduling, and Performance Reports. Optimized large PostgreSQL queries using indexes, lateral joins, and timezone-aware logic. Implemented clean code structure with modular APIs, error handling, and reusable components. Deployed and maintained builds in production with version control and CI/CD pipelines.",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Socket.io"],
      image: Workstat,
      link: "https://workstat.ai/",
      github: null,
      featured: true,
      tags: ["Full Stack", "Productivity", "Real-time", "Analytics"]
    },
    {
      id: 2,
      title: "LivinAds – Digital Marketing Agency Website",
      description: "Created intuitive layouts, smooth navigation, and user-focused design for higher engagement.",
      longDescription: "Created intuitive layouts, smooth navigation, and user-focused design for higher engagement. Designed and developed the official website for LivinAds with a clean, modern, and fully responsive UI. Implemented SEO-friendly structure, optimized meta tags, and improved page loading performance for better search visibility. Ensured cross-browser compatibility, mobile responsiveness, and accessibility best practices. Delivered a polished, production-ready website aligned with the brand's visual identity and marketing goals.",
      technologies: ["Next.js", "React", "Tailwind CSS", "SEO"],
      image: LivinAds,
      link: "https://livinads.com",
      github: null,
      featured: true,
      tags: ["Web Design", "SEO", "Responsive", "Marketing"]
    },
    {
      id: 3,
      title: "Suvidha Mobile Application – Citizen Services App",
      description: "A smooth, user-friendly mobile app for citizen services, making it fast, stable, and easy to use.",
      longDescription: "Developed a smooth, user-friendly mobile app using React Native, making it fast, stable, and easy to use. Built secure backend services with Node.js and MySQL to handle login, data storage, and user actions safely. Added strong security features like safe token handling, encrypted storage, and protection against hacking attempts. Improved the app's speed using caching, optimized images, and efficient screen loading techniques. Set up automated testing and deployment, hosting the system on AWS for high reliability and scalability. Successfully launched on the Google Play Store, achieving 5,000+ downloads with consistently positive user engagement.",
      technologies: ["React Native", "Node.js", "MySQL", "AWS"],
      image: SunriseMorning,
      link: "https://play.google.com/store/apps/details?id=com.suvidhaapp",
      github: null,
      featured: true,
      tags: ["Mobile App", "React Native", "AWS", "Citizen Services"]
    },
    {
      id: 4,
      title: "Manasvi Foundation – NGO Website Platform",
      description: "Dedicated platform to showcase the NGO's mission, initiatives, and social impact with informative content.",
      longDescription: "Designed and developed a dedicated platform to showcase the NGO's mission, initiatives, and social impact. Built an informative and visually appealing About Us section, project highlights, and success stories to improve engagement. Delivered a clean, accessible, and user-focused website aligned with the foundation's values and goals.",
      technologies: ["React", "Next.js", "Tailwind CSS"],
      image: ManasviFoundation,
      link: "https://manasvi.vercel.app",
      github: null,
      featured: true,
      tags: ["NGO", "Non-profit", "Web Design", "React"]
    }
  ]