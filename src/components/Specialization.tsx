"use client";

import { specializations } from "@/data";

export function Specialization() {
  return (
    <section id="specialization" className="section specialization">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">
            <span className="rule" />
            SPECIALIZATION
          </div>
          <h2>Specialization</h2>
        </div>
        <div className="specialization-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          {specializations.map((spec) => (
            <div key={spec.id} className="specialization-card" style={{ background: "var(--panel)", border: "1px solid var(--line)", borderRadius: "12px", padding: "24px" }}>
              <h3 style={{ color: "var(--accent)", marginBottom: "16px", fontSize: "1rem" }}>{spec.category}</h3>
              <ul style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {spec.items.map((item, idx) => (
                  <li key={idx} style={{ color: "var(--muted)", fontSize: "0.9rem", paddingLeft: "16px", position: "relative" }}>
                    <span style={{ position: "absolute", left: 0, color: "var(--accent)" }}>—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}