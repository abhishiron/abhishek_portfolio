import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";

export const DATA = {
  name: "Abhishek Kumar",
  initials: "AK",
  url: "https://abhishcodes.online",
  location: "Delhi, India",
  locationLink: "https://www.google.com/maps/place/delhi",
  description:
    "Data Analyst skilled in Python, SQL, Power BI, Statistics, and Machine Learning, focused on uncovering insights, building dashboards, and solving real-world business problems.",
  summary:
    "I am a B.Tech Information Technology student at [Maharaja Surajmal Institute of Technology](/#education) with a strong interest in Data Analytics, Business Intelligence, and Decision Science. I work across exploratory data analysis, hypothesis testing, predictive modeling, and classification using Pandas, NumPy, and Scikit-Learn, and build dashboards in Power BI and SQL. I enjoy taking projects end-to-end — from cleaning messy data to delivering insights stakeholders can act on — whether that's [reducing customer churn](/#projects), running A/B tests on marketing campaigns, or detecting fraud through [funnel analysis](/#projects). I'm currently looking for Data Analyst, Business Analyst, and Analytics internship opportunities.",
  avatarUrl: "/me.png",
  resumeUrl: "/resume.pdf",
  skills: [
    { name: "Python", icon: Icons.python },
    { name: "SQL", icon: Icons.sql },
    { name: "Power BI", icon: Icons.powerbi },
    { name: "Pandas", icon: Icons.pandas },
    { name: "NumPy", icon: Icons.numpy },
    { name: "Matplotlib", icon: Icons.matplotlib },
    { name: "Statistical Modeling", icon: Icons.statistics },
    { name: "REST APIs", icon: Icons.api },
    { name: "AWS", icon: Icons.aws },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "abhish.iron174@gmail.com",
    tel: "+91 9718621765",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/abhishiron",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/abhishek-kumar-4b535322b/",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/AbhishIron174",
        icon: Icons.x,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:abhish.iron174@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Direfty",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Data Analyst Intern",
      logoUrl: "/direfty.png",
      start: "May 2025",
      end: "Present",
      description:
        "Analyzing business datasets to surface actionable insights using Python, SQL, and Power BI. Building dashboards and reports to support data-driven decision making, performing exploratory data analysis, and contributing to predictive modeling tasks for business use cases.",
    },
  ],
  education: [
    {
      school: "Maharaja Surajmal Institute of Technology",
      href: "#",
      degree: "B.Tech, Information Technology (CGPA: 8.24)",
      logoUrl: "/msit.png",
      start: "2023",
      end: "2027",
    },
  ],
  projects: [
    {
      title: "Telecom Customer Churn Analysis",
      href: "https://github.com/abhishiron/telecom-customer-churnn",
      dates: "2024",
      active: true,
      description:
        "Analyzed 7,032 customer records to identify churn drivers. Found that month-to-month users had a 42.7% churn rate, flagging $1.93M in monthly revenue at risk. Built a churn prediction model achieving 80% recall.",
      technologies: ["Python", "Pandas", "Scikit-Learn", "Matplotlib"],
      links: [
        {
          type: "Source",
          href: "https://github.com/abhishiron/telecom-customer-churnn",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/churn-analysis.png",
      video: "",
    },
    {
      title: "Marketing Campaign A/B Testing",
      href: "https://github.com/abhishiron/a-b-testing",
      dates: "2024",
      active: true,
      description:
        "Analyzed 365 days of marketing campaign data and found Facebook generated 96% higher conversions than other channels. Built a regression model with 76.35% R² and delivered budget optimization recommendations.",
      technologies: ["Python", "Statsmodels", "SciPy", "Pandas"],
      links: [
        {
          type: "Source",
          href: "https://github.com/abhishiron/a-b-testing",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/ab-testing.png",
      video: "",
    },
    {
      title: "Credit Card Spend Intelligence & Funnel Analysis",
      href: "https://github.com/abhishiron/credit_card_intelligence",
      dates: "2025",
      active: true,
      description:
        "Analyzed 284,807 transactions to identify fraud patterns, finding fraud peaks between 2–3 AM. Built a risk segmentation model and created an interactive Power BI dashboard, uncovering a critical retention drop-off at Month 6.",
      technologies: ["Python", "SQL", "SQLite", "Power BI"],
      links: [
        {
          type: "Source",
          href: "https://github.com/abhishiron/credit_card_intelligence",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/fraud-dashboard.png",
      video: "",
    },
  ],
  hackathons: [],
  achievements: [
    {
      title: "5-Star SQL Badge — HackerRank",
      dates: "2024",
      description:
        "Earned the top SQL proficiency rating on HackerRank, reflecting strength in complex queries, joins, and optimization.",
    },
    {
      title: "3rd Place — Saleable Business Pitch 2024",
      dates: "2024",
      description:
        "Recognized for presenting a data-backed, market-ready business pitch in a competitive evaluation round.",
    },
    {
      title: "Hashacks Hackathon — Finalist",
      dates: "2024",
      description:
        "Finalist at Hashacks Hackathon, Delhi University.",
    },
  ],
} as const;