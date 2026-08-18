"use client";

import { profile } from "@/data";

export function About() {
  const metrics = [
    { num: "10+", lbl: "Years Experience" },
    { num: "15+", lbl: "Projects Delivered" },
    { num: "6", lbl: "Companies" },
    { num: "3", lbl: "Certifications" },
  ];

  return (
    <section id="about" className="section about">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">
            <span className="rule" />
            PROFESSIONAL SUMMARY
          </div>
          <h2>About</h2>
        </div>
        <div className="about-grid">
          <div className="frame">Photo placeholder</div>
          <div className="about-copy">
            <p>{profile.summary}</p>
            <div className="metric-grid">
              {metrics.map((metric) => (
                <div key={metric.lbl} className="metric">
                  <div className="num">{metric.num}</div>
                  <div className="lbl">{metric.lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}