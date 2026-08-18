"use client";

import { languages } from "@/data";

export function Languages() {
  return (
    <section id="languages" className="section languages" style={{ background: "var(--bg-alt)" }}>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">
            <span className="rule" />
            LANGUAGE PROFICIENCY
          </div>
          <h2>Languages</h2>
        </div>
        <div className="lang-table" style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem", maxWidth: "600px" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid var(--line)", textAlign: "left" }}>
                <th style={{ padding: "12px 16px", color: "var(--accent)", fontWeight: 600 }}>Language</th>
                <th style={{ padding: "12px 16px", color: "var(--accent)", fontWeight: 600 }}>Reading</th>
                <th style={{ padding: "12px 16px", color: "var(--accent)", fontWeight: 600 }}>Writing</th>
                <th style={{ padding: "12px 16px", color: "var(--accent)", fontWeight: 600 }}>Speaking</th>
              </tr>
            </thead>
            <tbody>
              {languages.map((lang) => (
                <tr key={lang.id} style={{ borderBottom: "1px solid var(--line)" }}>
                  <td style={{ padding: "12px 16px", color: "var(--text)", fontWeight: 500 }}>{lang.name}</td>
                  <td style={{ padding: "12px 16px", color: "var(--muted)" }}>{lang.reading}</td>
                  <td style={{ padding: "12px 16px", color: "var(--muted)" }}>{lang.writing}</td>
                  <td style={{ padding: "12px 16px", color: "var(--muted)" }}>{lang.speaking}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}