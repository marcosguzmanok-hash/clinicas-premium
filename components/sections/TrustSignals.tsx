"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle, Star } from "lucide-react";
import { insurers, testimonials } from "@/lib/data";

export function TrustSignals() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="cobertura" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* ── Cobertura ─────────────────────────── */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="gold-divider" />
            <span className="text-caption text-gold/80 uppercase tracking-[0.14em]">
              Planes y coberturas
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <h2 className="font-serif text-display-md text-petrol max-w-lg">
              Aceptamos las principales coberturas premium de Argentina
            </h2>
            <p className="text-slate-500 max-w-xs leading-relaxed">
              Trabajamos con los planes de mayor jerarquía para que usted acceda
              a la atención que merece.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {insurers.map((ins, i) => (
              <motion.div
                key={ins.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className={`group rounded-2xl p-5 text-center border transition-all duration-300 hover:border-gold/30 hover:shadow-luxury ${
                  ins.category === "premium"
                    ? "border-stone-200 bg-stone-50"
                    : "border-stone-100 bg-white"
                }`}
              >
                {ins.category === "premium" && (
                  <CheckCircle
                    size={14}
                    strokeWidth={1.5}
                    className="text-gold mx-auto mb-2"
                  />
                )}
                <p className="font-serif font-semibold text-sm text-petrol group-hover:text-gold transition-colors">
                  {ins.name}
                </p>
                <p className="text-xs text-slate-400 mt-1">{ins.plan}</p>
              </motion.div>
            ))}
          </div>

          <p className="text-xs text-slate-400 mt-5 text-center">
            También atendemos pacientes particulares y empresas con convenio
            directo.{" "}
            <a href="#contacto" className="text-gold underline-offset-2 hover:underline">
              Consulte aquí.
            </a>
          </p>
        </motion.div>

        {/* ── Testimonials ──────────────────────── */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="gold-divider" />
            <span className="text-caption text-gold/80 uppercase tracking-[0.14em]">
              Lo que dicen nuestros pacientes
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.55 }}
                className="rounded-3xl p-7 bg-stone-50 border border-stone-100 luxury-card"
              >
                <div className="flex gap-0.5 mb-5">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={13} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed italic mb-6">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-stone-200">
                  <div className="w-8 h-8 rounded-full bg-petrol/10 flex items-center justify-center">
                    <span className="text-xs font-semibold text-petrol">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-petrol">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Nosotros ───────────────────────────── */}
        <motion.div
          id="nosotros"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-20 rounded-4xl bg-petrol p-10 lg:p-16 grid lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="gold-divider" />
              <span className="text-caption text-gold/70 uppercase tracking-[0.14em]">
                Nuestra filosofía
              </span>
            </div>
            <h2 className="font-serif text-display-md text-white mb-5">
              Medicina de excelencia, con el trato que usted merece
            </h2>
            <p className="text-white/60 leading-relaxed mb-4">
              Fundada en 2004 en Recoleta, nuestra clínica nació con una
              convicción: que la medicina de alta calidad debe ir acompañada de
              una experiencia humana excepcional.
            </p>
            <p className="text-white/60 leading-relaxed">
              Contamos con equipamiento de origen alemán e israelí, actualizado
              constantemente, y un equipo de más de 80 especialistas que
              participan activamente en congresos internacionales.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "+20", label: "Años de trayectoria" },
              { value: "80+", label: "Especialistas de primer nivel" },
              { value: "22", label: "Especialidades médicas" },
              { value: "99%", label: "Satisfacción del paciente" },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="rounded-2xl p-5 border border-white/8 bg-white/5"
              >
                <p className="font-serif text-3xl font-medium text-gold mb-1">
                  {value}
                </p>
                <p className="text-xs text-white/50 leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
