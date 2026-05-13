"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowRight, Shield, Clock, Star } from "lucide-react";

const badges = [
  { icon: Shield, text: "Privacidad garantizada" },
  { icon: Clock, text: "Turnos en 24 hs" },
  { icon: Star, text: "+20 años de excelencia" },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(titleRef, { once: true });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

  const stagger = {
    container: {
      hidden: {},
      visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
    },
    item: {
      hidden: { opacity: 0, y: 28 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-petrol"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_40%,rgba(197,160,89,0.12)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_80%_at_0%_100%,rgba(26,46,53,0.8)_0%,transparent_60%)]" />

      {/* Parallax decorative lines */}
      <motion.div
        style={{ y }}
        className="absolute right-0 top-0 h-full w-1/2 pointer-events-none"
      >
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute top-0 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent"
            style={{ right: `${8 + i * 7}%`, opacity: 0.4 + i * 0.08 }}
          />
        ))}
        <div className="absolute right-[12%] top-[20%] w-64 h-64 rounded-full border border-gold/10" />
        <div className="absolute right-[8%] top-[30%] w-96 h-96 rounded-full border border-gold/6" />
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-32 lg:py-0 lg:min-h-screen flex items-center">
          <div className="max-w-3xl" ref={titleRef}>
            <motion.div
              variants={stagger.container}
              initial="hidden"
              animate={isTitleInView ? "visible" : "hidden"}
              className="flex flex-col gap-7"
            >
              {/* Eyebrow */}
              <motion.div variants={stagger.item} className="flex items-center gap-3">
                <div className="gold-divider" />
                <span className="text-caption text-gold/80 uppercase tracking-[0.14em] font-medium">
                  Recoleta · Buenos Aires · desde 2004
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={stagger.item}
                className="font-serif text-display-xl text-white font-medium"
              >
                La medicina que{" "}
                <span className="relative inline-block">
                  <span className="text-gold">usted merece</span>
                  <span className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-gold/60 to-transparent" />
                </span>
                <br />
                en el corazón de Buenos Aires.
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                variants={stagger.item}
                className="text-lg text-white/60 leading-relaxed max-w-xl"
              >
                Especialistas de primer nivel, tecnología alemana e israelí de
                vanguardia, y el tiempo y la privacidad que su salud merece.
                Una experiencia médica verdaderamente diferente.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={stagger.item} className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#contacto"
                  className="relative overflow-hidden group flex items-center gap-3 px-7 py-4 rounded-full bg-gold text-petrol text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-gold-light hover:shadow-[0_0_40px_rgba(197,160,89,0.3)]"
                >
                  <span className="absolute inset-0 bg-shimmer opacity-0 group-hover:opacity-60" />
                  <span className="relative">Solicitar Turno</span>
                  <ArrowRight size={15} strokeWidth={2} className="relative transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#especialidades"
                  className="flex items-center gap-2 px-7 py-4 rounded-full border border-white/15 text-white/80 text-sm font-medium tracking-wide hover:border-white/30 hover:text-white transition-all duration-300"
                >
                  Ver especialidades
                </a>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                variants={stagger.item}
                className="flex flex-wrap gap-5 pt-4 border-t border-white/8"
              >
                {badges.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2">
                    <Icon size={14} strokeWidth={1.5} className="text-gold/70" />
                    <span className="text-sm text-white/50">{text}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Right side floating card */}
          <motion.div
            className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="glass-card rounded-3xl p-8 w-72"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center">
                  <Star size={18} strokeWidth={1.5} className="text-gold" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-petrol">Excelencia verificada</p>
                  <p className="text-xs text-petrol/50">Certificado internacionalmente</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Satisfacción del paciente", value: "99%" },
                  { label: "Tiempo de espera promedio", value: "< 10 min" },
                  { label: "Especialidades disponibles", value: "22+" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-xs text-petrol/60">{label}</span>
                    <span className="text-sm font-semibold text-petrol">{value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-petrol/8">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="fill-gold text-gold" />
                  ))}
                  <span className="text-xs text-petrol/50 ml-1">4.9 · 2.400+ reseñas</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-stone-50 to-transparent" />
    </section>
  );
}
