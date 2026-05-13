"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MessageCircle } from "lucide-react";

export function StickyBookingBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        >
          <div className="glass-card flex items-center gap-3 px-4 py-3 rounded-full">
            <a
              href="#contacto"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-petrol text-white text-sm font-medium whitespace-nowrap hover:bg-petrol-light transition-colors duration-200"
            >
              <Calendar size={14} strokeWidth={1.5} />
              <span className="hidden sm:inline">Solicitar Turno</span>
              <span className="sm:hidden">Turno</span>
            </a>
            <a
              href="https://wa.me/5491148001234?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20un%20turno"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-sm font-medium whitespace-nowrap hover:bg-[#20bb59] transition-colors duration-200"
            >
              <MessageCircle size={14} strokeWidth={1.5} />
              <span className="hidden sm:inline">WhatsApp</span>
              <span className="sm:hidden">WA</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
