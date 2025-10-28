import React from "react";
import Header from "../components/Header";

export default function MainLayout({ children }) {
  return (
    <div>
      <Header onLogoClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 20px" }}>
        {children}
      </main>
      <footer style={{
        borderTop: "1px solid #e5e7eb",
        color: "#6b7280",
        textAlign: "center",
        padding: "20px"
      }}>
        © {new Date().getFullYear()} portalin — React + CSS
      </footer>
    </div>
  );
}
