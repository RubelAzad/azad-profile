"use client";

import Link from "next/link";
import { profile } from "@/data";

export function Header() {
  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#certifications", label: "Certifications" },
    { href: "#education", label: "Education" },
    { href: "#specialization", label: "Specialization" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="header">
      <nav className="wrap nav">
        <div className="logo">
          <span className="brk" dangerouslySetInnerHTML={{ __html: "</>" }} /> Azad.
        </div>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <span className="badge">Team Lead · Akij iBOS</span>
          <a href="#contact">
            <button className="btn">Hire Me</button>
          </a>
        </div>
      </nav>
    </header>
  );
}