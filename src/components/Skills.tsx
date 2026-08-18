"use client";

import { skills } from "@/data";

export function Skills() {
  return (
    <section id="skills" className="section skills" style={{ background: "var(--bg-alt)" }}>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">
            <span className="rule" />
            CORE SKILLS
          </div>
          <h2>Skills & Expertise</h2>
        </div>
        <div className="skill-grid">
          {skills.map((skill) => (
            <div key={skill.id} className="skill-card">
              <div className="ico">{skill.icon}</div>
              <h3>{skill.title}</h3>
              <div className="tag-row">
                {skill.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}