"use client";

import { extracurriculars } from "@/data";

export function Extracurricular() {
  return (
    <section id="extracurricular" className="section extracurricular">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">
            <span className="rule" />
            EXTRA-CURRICULAR ACTIVITIES
          </div>
          <h2>Extra-curricular</h2>
        </div>
        <div className="extra-list" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {extracurriculars.map((activity) => (
            <span key={activity} className="tag" style={{ background: "var(--accent-soft)", borderColor: "var(--accent)", color: "var(--accent)" }}>
              {activity}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}