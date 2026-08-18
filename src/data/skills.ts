export interface SkillCategory {
  id: string;
  icon: string;
  title: string;
  tags: string[];
}

export const skills: SkillCategory[] = [
  {
    id: "backend",
    icon: "🐘",
    title: "Backend Development",
    tags: ["PHP", "Laravel", "CodeIgniter", "REST API Design"],
  },
  {
    id: "databases",
    icon: "🗄️",
    title: "Databases",
    tags: ["MySQL", "MSSQL"],
  },
  {
    id: "frontend",
    icon: "🎨",
    title: "Frontend",
    tags: ["Vue.js", "JavaScript", "jQuery", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    id: "cms",
    icon: "🧩",
    title: "CMS",
    tags: ["WordPress (Theme Customization & Development)"],
  },
  {
    id: "leadership",
    icon: "👥",
    title: "Leadership",
    tags: ["Team Leadership", "Project Management", "Requirement Gathering", "Mentoring", "Code Review"],
  },
  {
    id: "tools",
    icon: "🛠️",
    title: "Tools & Workflow",
    tags: [
      "Git/GitHub",
      "Jira",
      "ClickUp",
      "Trello",
      "Slack",
      "Draw.io",
      "Lucidchart",
    ],
  },
];