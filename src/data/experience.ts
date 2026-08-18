export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
  keyProjects: { name: string; details: string[] }[];
  projects: string[];
}

export const experiences: Experience[] = [
  {
    id: "akij-ibos",
    company: "Akij iBOS Ltd.",
    role: "Senior Software Engineer",
    period: "Sep 2024 – Present",
    location: "6/2 Kazi Nazrul Islam Rd, Lalmatia, Mohammadpur, Dhaka-1207",
    description: [
      "Serve as Senior Software Engineer on the Akij Air platform, combining a Team Lead role with hands-on software development across the PHP/Laravel stack.",
      "Lead and mentor a team of engineers — assigning tasks, reviewing code, and setting technical direction to keep delivery on schedule and to a consistent quality standard.",
      "Own end-to-end project management for assigned modules: scoping requirements with business stakeholders, planning sprints, and tracking delivery against deadlines.",
      "Design and build large-scale, business-critical software solutions, ensuring the architecture is optimized, secure, and scalable as usage grows.",
      "Write and review production code directly — REST APIs, Eloquent-based data layers, and queued background jobs — rather than only overseeing others' work.",
      "Identify inefficiencies in both the codebase and business processes, and recommend and implement improvements to development workflows.",
      "Act as a bridge between business/product needs and the engineering team, translating requirements into actionable technical plans.",
    ],
    keyProjects: [
      {
        name: "Akij Air — Airline Ticketing & OTA Platform",
        details: [
          "Full airline ticketing system covering search, booking, issuance, and post-ticketing servicing end-to-end.",
          "OTA back-office module for internal staff to manage bookings, agents, fares, and day-to-day operations.",
          "Supplier integration layer connecting multiple flight/GDS suppliers for live inventory, fares, and booking flow.",
          "Payment gateway integration handling secure online transactions for ticket purchases.",
          "Add-ons API enabling ancillary services (e.g. baggage, seat selection, and other extras) alongside core ticketing.",
        ],
      },
    ],
    projects: ["Akij Air — Airline Ticketing & OTA Platform"],
  },
  {
    id: "api-solutions",
    company: "API Solutions Ltd.",
    role: "Senior Software Engineer",
    period: "Mar 2022 – Aug 2024",
    location: "House-4, Road 23/A, Block B, Banani, Dhaka-1213, Bangladesh",
    description: [
      "Led a development team as Team Lead, guiding day-to-day work, conducting training, and setting technical and process standards for the group.",
      "Planned project goals and led the design of large-scale software systems, from architecture decisions through to optimized, production-ready solutions.",
      "Engaged directly with clients to gather and refine requirements, translating business needs into clear technical specifications.",
      "Delivered hands-on software development across multiple concurrent projects, in addition to leading the team's overall technical direction.",
      "Implemented projects end-to-end while safeguarding system integrity, and authored user documentation for delivered systems.",
      "Identified inefficiencies across both engineering and business workflows, and recommended optimal practices to improve outcomes.",
    ],
    keyProjects: [
      {
        name: "Nirog Plus — Healthcare Platform for HAEFA",
        details: [
          "Doctor–patient healthcare platform connecting patients with doctors for consultation and care.",
          "Appointment booking and doctor scheduling to manage patient-doctor consultations.",
          "Patient and doctor profile management, including medical history and consultation records.",
        ],
      },
      {
        name: "IFAD Ecommerce — Full E-commerce Platform for IFAD Group",
        details: [
          "Full e-commerce system built for IFAD Group, covering product catalog, cart, checkout, and order management.",
          "Inventory and stock management integrated with the storefront for real-time product availability.",
          "Admin dashboard for managing products, orders, customers, and sales operations across the platform.",
        ],
      },
    ],
    projects: [
      "Inventory Management System",
      "IFAD Autos and Motors",
      "Insignia Hotel Management and Reservation System",
      "E-voting Application",
    ],
  },
  {
    id: "nec-money",
    company: "NEC Money Transfer Ltd.",
    role: "Software Engineer",
    period: "Mar 2019 – Feb 2022",
    location: "31, Block-A, Road #2, Banasree, Rampura, Dhaka-1219",
    description: [
      "Designed and built large-scale cargo management software from the ground up, ensuring the solution was optimized for performance and reliability.",
      "Gathered and analyzed requirements from both internal teams and external clients to shape product direction.",
      "Analyzed risk factors relevant to international business expansion, supporting informed technical and business decisions.",
      "Guided a development team through building and deploying complete products, ensuring proper optimization at every stage of the release cycle.",
    ],
    keyProjects: [],
    projects: [
      "NEC Cargo Application",
      "NEC Currency Converter Software",
      "ERP System",
      "NEC Online Exam Software",
      "NEC Money Website",
    ],
  },
  {
    id: "asb-ict",
    company: "ASB ICT Ltd.",
    role: "Web Designer & Developer",
    period: "Apr 2017 – Mar 2019",
    location: "68/69 (Concept Tower, Level-4), Green Road, Panthapath, Dhanmondi, Dhaka-1205",
    description: [
      "Designed and developed client websites end-to-end, from layout and styling through to functional back-end integration.",
      "Built a School Management Software solution, handling both the application logic and the user-facing interface.",
      "Managed ongoing website updates and maintenance to keep client-facing sites reliable and current.",
    ],
    keyProjects: [],
    projects: [],
  },
  {
    id: "sbss",
    company: "Society for Bright Social Services (SBSS)",
    role: "Web Design & Development Trainer",
    period: "Feb 2015 – Feb 2017",
    location: "68/5/1, South Mugdha Para, Dhaka-1214",
    description: [
      "Designed and developed websites while training others in core web development skills, from HTML/CSS fundamentals through to practical project work.",
    ],
    keyProjects: [],
    projects: [],
  },
  {
    id: "sky-soft",
    company: "Sky Soft Technology",
    role: "IT Marketing Officer",
    period: "Jun 2014 – Jan 2015",
    location: "Mirpur-10, Dhaka",
    description: [
      "Installed and maintained accounting software for clients, ensuring smooth setup and ongoing operation.",
      "Trained clients on effective use of the software to support their day-to-day operations.",
      "Handled web design and development tasks alongside core IT marketing responsibilities.",
    ],
    keyProjects: [],
    projects: [],
  },
];