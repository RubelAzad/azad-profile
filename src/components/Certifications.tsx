"use client";

import { certifications } from "@/data";

export function Certifications() {
  return (
    <section id="certifications" className="section certifications" style={{ background: "var(--bg-alt)" }}>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">
            <span className="rule" />
            PROFESSIONAL QUALIFICATION
          </div>
          <h2>Certifications</h2>
        </div>
        <div className="cert-grid">
          {certifications.map((cert) => (
            <div key={cert.id} className="cert-card">
              <div className="ico">{cert.icon}</div>
              <h4>{cert.title}</h4>
              <div className="src">{cert.issuer}</div>
              <div className="cert-date" style={{ fontFamily: "var(--mono)", fontSize: "0.75rem", color: "var(--muted)", marginTop: "8px" }}>
                {cert.from} – {cert.to}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}