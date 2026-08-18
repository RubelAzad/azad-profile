"use client";

import { trainings } from "@/data";

export function Training() {
  return (
    <section id="training" className="section training" style={{ background: "var(--bg-alt)" }}>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">
            <span className="rule" />
            TRAINING SUMMARY
          </div>
          <h2>Training</h2>
        </div>
        <div className="training-table" style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid var(--line)", textAlign: "left" }}>
                <th style={{ padding: "12px 16px", color: "var(--accent)", fontWeight: 600 }}>Training Title</th>
                <th style={{ padding: "12px 16px", color: "var(--accent)", fontWeight: 600 }}>Institute</th>
                <th style={{ padding: "12px 16px", color: "var(--accent)", fontWeight: 600 }}>Location</th>
                <th style={{ padding: "12px 16px", color: "var(--accent)", fontWeight: 600 }}>Duration / Year</th>
              </tr>
            </thead>
            <tbody>
              {trainings.map((training) => (
                <tr key={training.id} style={{ borderBottom: "1px solid var(--line)" }}>
                  <td style={{ padding: "12px 16px", color: "var(--text)" }}>{training.title}</td>
                  <td style={{ padding: "12px 16px", color: "var(--muted)" }}>{training.institute}</td>
                  <td style={{ padding: "12px 16px", color: "var(--muted)" }}>{training.location}</td>
                  <td style={{ padding: "12px 16px", color: "var(--muted)", fontFamily: "var(--mono)" }}>{training.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}