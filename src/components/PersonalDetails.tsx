"use client";

import { personalDetails } from "@/data";

export function PersonalDetails() {
  return (
    <section id="personal" className="section personal">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">
            <span className="rule" />
            PERSONAL DETAILS
          </div>
          <h2>Personal Details</h2>
        </div>
        <p style={{ color: "var(--muted)", maxWidth: "700px", marginBottom: "24px", fontSize: "0.85rem" }}>
          The personal details and references below follow common practice for job applications in Bangladesh. 
          For international applications, these sections are typically omitted or provided separately on request.
        </p>
        <div className="personal-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
          {personalDetails.map((detail) => (
            <div key={detail.id} className="personal-item" style={{ background: "var(--panel)", border: "1px solid var(--line)", borderRadius: "10px", padding: "16px 20px" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: "0.75rem", color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: "4px" }}>
                {detail.label}
              </div>
              <div style={{ color: "var(--text)", fontSize: "0.95rem" }}>{detail.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}