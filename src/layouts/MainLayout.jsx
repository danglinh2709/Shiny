import React from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer/Footer.jsx";

export default function MainLayout({ children }) {
  return (
    <div
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}
