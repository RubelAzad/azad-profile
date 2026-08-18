"use client";

import { profile } from "@/data";

export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="wrap hero-inner">
        <div>
          <div className="eyebrow">
            <span className="rule" />
            {profile.title}
          </div>
          <h1>
            {profile.name}
          </h1>
          <p style={{ color: "var(--accent)", fontFamily: "var(--mono)", fontSize: "0.95rem", marginBottom: "20px", fontWeight: 500 }}>
            {profile.subtitle}
          </p>
          <div style={{ 
            color: "var(--muted)", 
            fontFamily: "var(--mono)", 
            fontSize: "0.8rem", 
            marginBottom: "24px",
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            alignItems: "center"
          }}>
            <span>{profile.location}</span>
            <span>•</span>
            <span>{profile.phone}</span>
            <span>•</span>
            <span>{profile.email}</span>
            <span>•</span>
            <span>{profile.githubUsername}</span>
          </div>
          <p className="lead">{profile.summary}</p>
          <div className="cta-row">
            <a href="#contact">
              <button className="btn">Get In Touch</button>
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <button className="btn-outline">View GitHub</button>
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="avatar">{profile.avatarInitials}</div>
          <div className="stat-strip">
            <div className="stat">
              <div className="num">{profile.stats.yearsExp}</div>
              <div className="lbl">Years Exp</div>
            </div>
            <div className="stat">
              <div className="num">{profile.stats.companies}</div>
              <div className="lbl">Companies</div>
            </div>
            <div className="stat">
              <div className="num">{profile.stats.teamRole}</div>
              <div className="lbl">Team Role</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}