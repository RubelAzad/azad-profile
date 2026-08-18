"use client";

import { profile } from "@/data";

export function Contact() {
  return (
    <section id="contact" className="section contact" style={{ background: "var(--bg-alt)" }}>
      <div className="wrap">
        <div className="contact-panel">
          <div className="eyebrow" style={{ justifyContent: "center" }}>
            <span className="rule" />
            GET IN TOUCH
          </div>
          <h2>Contact</h2>
          <p>
            Open to Software Engineering, Team Lead, and Project Management opportunities. Let's build something great together.
          </p>
          <div className="contact-links">
            <a className="contact-link" href={`mailto:${profile.email}`}>
              ✉ {profile.email}
            </a>
            <a className="contact-link" href={`tel:${profile.phone}`}>
              📞 {profile.phone}
            </a>
            <a className="contact-link" href={profile.github} target="_blank" rel="noopener noreferrer">
              ⌥ {profile.githubUsername}
            </a>
            <span className="contact-link">📍 {profile.locationFull}</span>
          </div>
        </div>
      </div>
    </section>
  );
}