"use client";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      © {year} MD. ABUL KALAM AZAD · SENIOR SOFTWARE ENGINEER · <span className="accent">PHP / LARAVEL</span>
    </footer>
  );
}