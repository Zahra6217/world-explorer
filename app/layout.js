"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./globals.css";

export default function RootLayout({ children }) {

  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) setDark(saved === "dark");
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
    document.body.className = dark ? "dark" : "";
  }, [dark]);

  return (
    <html>
      <body>
        <Navbar dark={dark} setDark={setDark} />
        {children}
        <Footer />
      </body>
    </html>
  );
}