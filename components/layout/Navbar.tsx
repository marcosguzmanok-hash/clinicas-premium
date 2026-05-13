"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, Calendar, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Especialidades", href: "#especialidades" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Cobertura", href: "#cobertura" },
  { label: "Contacto", href: "#contacto" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (y) => {
      setIsScrolled(y > 40);
    });
    return unsubscribe;
  }, [scrollY]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "glass-nav py-3" : "py-5"
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-serif text-xl font-semibold tracking-tight text-petrol group-hover:text-gold transition-colors duration-300">
              Clínica Premium
            </span>
            <span className="text-caption text-petrol/50 tracking-[0.12em] uppercase">
              Recoleta · Buenos Aires
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-petrol/70 hover:text-petrol tracking-wide transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+541148001234"
              className="flex items-center gap-2 text-sm font-medium text-petrol/70 hover:text-petrol transition-colors duration-200"
            >
              <Phone size={15} strokeWidth={1.5} />
              <span>(011) 4800-1234</span>
            </a>
            <a
              href="#contacto"
              className="relative overflow-hidden flex items-center gap-2 px-5 py-2.5 rounded-full bg-petrol text-white text-sm font-medium tracking-wide transition-all duration-300 hover:bg-petrol-light hover:shadow-lg group"
            >
              <span className="absolute inset-0 bg-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Calendar size={14} strokeWidth={1.5} />
              <span className="relative">Solicitar Turno</span>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden p-2 text-petrol"
            aria-label="Menú"
          >
            {isMobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <motion.div
        className="fixed inset-0 z-40 lg:hidden"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: isMobileOpen ? 1 : 0, y: isMobileOpen ? 0 : -20 }}
        style={{ pointerEvents: isMobileOpen ? "auto" : "none" }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute inset-0 bg-stone-50/95 backdrop-blur-xl pt-24 px-6">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, x: -16 }}
                animate={{
                  opacity: isMobileOpen ? 1 : 0,
                  x: isMobileOpen ? 0 : -16,
                }}
                transition={{ delay: i * 0.06, duration: 0.3 }}
              >
                <a
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block py-4 text-xl font-serif font-medium text-petrol border-b border-petrol/8 hover:text-gold transition-colors"
                >
                  {link.label}
                </a>
              </motion.li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <a
              href="tel:+541148001234"
              className="flex items-center justify-center gap-2 py-3 rounded-2xl border border-petrol/15 text-petrol font-medium"
            >
              <Phone size={16} strokeWidth={1.5} />
              (011) 4800-1234
            </a>
            <a
              href="#contacto"
              onClick={() => setIsMobileOpen(false)}
              className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-petrol text-white font-medium"
            >
              <Calendar size={16} strokeWidth={1.5} />
              Solicitar Turno
            </a>
          </div>
        </div>
      </motion.div>
    </>
  );
}
