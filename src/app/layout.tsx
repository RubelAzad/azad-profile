import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Md. Abul Kalam Azad — Senior Software Engineer",
  description: "Senior Software Engineer with 10+ years building large-scale web applications in PHP, Laravel, REST APIs, and MySQL/MSSQL. Currently leading a team at Akij iBOS Ltd.",
  keywords: ["Senior Software Engineer", "PHP", "Laravel", "REST API", "MySQL", "MSSQL", "Vue.js", "Team Lead"],
  authors: [{ name: "Md. Abul Kalam Azad" }],
  openGraph: {
    title: "Md. Abul Kalam Azad — Senior Software Engineer",
    description: "Senior Software Engineer with 10+ years building large-scale web applications in PHP, Laravel, REST APIs, and MySQL/MSSQL.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0e17",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}