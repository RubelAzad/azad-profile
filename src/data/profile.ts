export interface Profile {
  name: string;
  title: string;
  subtitle: string;
  location: string;
  phone: string;
  email: string;
  github: string;
  githubUsername: string;
  locationFull: string;
  summary: string;
  avatarInitials: string;
  stats: {
    yearsExp: string;
    companies: number;
    teamRole: string;
  };
}

export const profile: Profile = {
  name: "MD. ABUL KALAM AZAD",
  title: "SENIOR SOFTWARE ENGINEER",
  subtitle: "TEAM LEAD  •  PHP / LARAVEL",
  location: "Dhaka, Bangladesh",
  phone: "+88 01736625062",
  email: "rubelazad123@gmail.com",
  github: "https://github.com/RubelAzad",
  githubUsername: "RubelAzad",
  locationFull: "House-20, Road-16, Mirpur-11, Dhaka",
  summary:
    "Senior Software Engineer and Team Lead with 10+ years of experience designing and delivering large-scale, business-critical web applications across travel, e-commerce, healthcare, and fintech. Specializes in PHP/Laravel backend architecture, REST API design, and relational database systems (MySQL, MSSQL), with additional experience across Vue.js, JavaScript, and WordPress. Proven track record leading engineering teams end-to-end — from requirement gathering and technical planning through hands-on development, code review, and production delivery. Comfortable working with international clients and distributed teams.",
  avatarInitials: "AA",
  stats: {
    yearsExp: "10+",
    companies: 6,
    teamRole: "Lead",
  },
};