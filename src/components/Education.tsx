"use client";

import { education } from "@/data";

export function Education() {
  return (
    <section id="education" className="section education">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">
            <span className="rule" />
            ACADEMIC QUALIFICATION
          </div>
          <h2>Education</h2>
        </div>
        <div className="edu-table" style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid var(--line)", textAlign: "left" }}>
                <th style={{ padding: "12px 16px", color: "var(--accent)", fontWeight: 600 }}>Exam Title</th>
                <th style={{ padding: "12px 16px", color: "var(--accent)", fontWeight: 600 }}>Concentration / Major</th>
                <th style={{ padding: "12px 16px", color: "var(--accent)", fontWeight: 600 }}>Institute</th>
                <th style={{ padding: "12px 16px", color: "var(--accent)", fontWeight: 600 }}>Result</th>
                <th style={{ padding: "12px 16px", color: "var(--accent)", fontWeight: 600 }}>Year</th>
              </tr>
            </thead>
            <tbody>
              {education.map((edu) => (
                <tr key={edu.id} style={{ borderBottom: "1px solid var(--line)" }}>
                  <td style={{ padding: "12px 16px", color: "var(--text)" }}>{edu.degree}</td>
                  <td style={{ padding: "12px 16px", color: "var(--muted)" }}>{edu.major}</td>
                  <td style={{ padding: "12px 16px", color: "var(--muted)" }}>{edu.institution}</td>
                  <td style={{ padding: "12px 16px", color: "var(--accent)", fontFamily: "var(--mono)" }}>{edu.result}</td>
                  <td style={{ padding: "12px 16px", color: "var(--muted)", fontFamily: "var(--mono)" }}>{edu.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}