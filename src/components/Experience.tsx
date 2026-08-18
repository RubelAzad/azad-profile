"use client";

import { experiences } from "@/data";

export function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">
            <span className="rule" />
            EMPLOYMENT HISTORY
          </div>
          <h2>Experience</h2>
        </div>
        <div className="timeline">
          {experiences.map((exp) => (
            <div key={exp.id} className="tl-item">
              <div className="tl-date">{exp.period}</div>
              <h3>{exp.company}</h3>
              <div className="tl-role">
                {exp.role} · {exp.location}
              </div>
              <ul>
                {exp.description.map((desc, idx) => (
                  <li key={idx}>{desc}</li>
                ))}
              </ul>
              {exp.keyProjects.length > 0 && (
                <div className="key-projects">
                  {exp.keyProjects.map((project, pIdx) => (
                    <div key={pIdx} className="key-project">
                      <div className="project-name">
                        <span className="accent">Key Project:</span> {project.name}
                      </div>
                      <ul className="project-details">
                        {project.details.map((detail, dIdx) => (
                          <li key={dIdx}>{detail}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              {exp.projects.length > 0 && (
                <div className="proj-inline">
                  Projects:{' '}
                  <span className="accent">
                    {exp.projects.join(", ")}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}