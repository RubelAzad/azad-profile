export interface Certification {
  id: string;
  icon: string;
  title: string;
  issuer: string;
  from: string;
  to: string;
}

export const certifications: Certification[] = [
  {
    id: "php-codeigniter",
    icon: "🐘",
    title: "PHP & CodeIgniter Framework",
    issuer: "Bangladesh Association of Software and Information Services (BASIS)",
    from: "Feb 6, 2014",
    to: "May 12, 2014",
  },
  {
    id: "ccna",
    icon: "🌐",
    title: "Cisco Certified Network Associate (CCNA)",
    issuer: "CSL Training, Dhaka",
    from: "Dec 6, 2013",
    to: "Feb 9, 2014",
  },
  {
    id: "web-dev",
    icon: "💻",
    title: "HTML, CSS, WordPress, PHP",
    issuer: "Bangladesh Association of Software and Information Services (BASIS)",
    from: "Jul 9, 2013",
    to: "Sep 13, 2013",
  },
];