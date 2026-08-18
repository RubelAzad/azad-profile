"use client";

import { references } from "@/data";

export function References() {
  return (
    <section id="references" className="section references" style={{ background: "var(--bg-alt)" }}>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">
            <span className="rule" />
            REFERENCE(S)
          </div>
          <h2>References</h2>
        </div>
        <div className="refs-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
          {references.map((ref) => (
            <div key={ref.id} className="ref-card" style={{ background: "var(--panel)", border: "1px solid var(--line)", borderRadius: "12px", padding: "24px" }}>
              <h3 style={{ color: "var(--accent)", marginBottom: "16px", fontSize: "1rem" }}>{ref.name}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem" }}>
                <div><span style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: "0.75rem", textTransform: "uppercase" }}>Organization: </span>{ref.organization}</div>
                <div><span style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: "0.75rem", textTransform: "uppercase" }}>Designation: </span>{ref.designation}</div>
                <div><span style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: "0.75rem", textTransform: "uppercase" }}>Address: </span>{ref.address}</div>
                <div><span style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: "0.75rem", textTransform: "uppercase" }}>Mobile: </span>{ref.mobile}</div>
                <div><span style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: "0.75rem", textTransform: "uppercase" }}>E-Mail: </span>{ref.email}</div>
                <div><span style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: "0.75rem", textTransform: "uppercase" }}>Relation: </span>{ref.relation}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}