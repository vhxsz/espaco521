"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "./ui/MagneticButton";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Início", href: "/" },
    { name: "Spa", href: "#spa" },
    { name: "Chalés", href: "#chales" },
    { name: "Gastronomia", href: "#gastronomia" },
    { name: "Eventos", href: "/eventos" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#F0EFEB]/80 backdrop-blur-md py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 z-50">
            <span className={`font-serif text-2xl tracking-widest ${isScrolled || isMobileMenuOpen ? "text-[#1A1A1A]" : "text-white mix-blend-difference"}`}>
              ESPAÇO 5•21
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 items-center">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm tracking-widest uppercase hover:opacity-70 transition-opacity ${
                  isScrolled ? "text-[#1A1A1A]" : "text-white mix-blend-difference"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <MagneticButton strength={0.2}>
              <Link
                href="#reservar"
                className={`block px-6 py-2 border transition-all duration-300 rounded-full ${
                  isScrolled
                    ? "border-[#283618] text-[#283618] hover:bg-[#283618] hover:text-white"
                    : "border-white text-white hover:bg-white hover:text-[#1A1A1A]"
                }`}
              >
                Reservar
              </Link>
            </MagneticButton>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden z-50 ${isScrolled || isMobileMenuOpen ? "text-[#1A1A1A]" : "text-white"}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#F0EFEB] flex flex-col justify-center items-center gap-8"
          >
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-3xl font-serif text-[#1A1A1A] hover:opacity-70"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#reservar"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-4 px-8 py-3 border border-[#283618] text-[#283618] text-lg hover:bg-[#283618] hover:text-white transition-colors rounded-full"
            >
              Reservar Agora
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
