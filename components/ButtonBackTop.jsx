"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ButtonBackTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = 100; // jarak scroll agar tombol muncul
      setIsVisible(window.scrollY > threshold);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-50 p-3 rounded-full shadow-lg bg-orange-600 text-white transition-all duration-300 
      ${isVisible ? "opacity-100 visible" : "opacity-0 invisible"}`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
