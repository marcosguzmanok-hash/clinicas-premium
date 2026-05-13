"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { specialties } from "@/lib/data";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  }),
};

export function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="especialidades" className="section-padding bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="gold-divider" />
            <span className="text-caption text-gold/80 uppercase tracking-[0.14em]">
              Especialidades médicas
            </span>
          </div>
          <h2 className="font-serif text-display-md text-petrol mb-4">
            Atención integral de alta complejidad
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed">
            Cada especialidad cuenta con un equipo de referentes nacionales e
            internacionales, equipamiento de última generación y protocolos que
            garantizan resultados de excelencia.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[220px] gap-4">
          {specialties.map((spec, i) => {
            const isFeatured = spec.featured;
            const isWide = i === 0 || i === 3;

            return (
              <motion.div
                key={spec.id}
                custom={i}
                variants={itemVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className={`group relative overflow-hidden rounded-3xl bg-white luxury-card cursor-pointer ${
                  isWide ? "lg:col-span-2" : "lg:col-span-1"
                } ${isFeatured ? "border border-gold/15" : "border border-stone-100"}`}
              >
                <Link href={`/tratamientos/${spec.slug}`} className="block h-full p-7 flex flex-col justify-between">
                  {/* Top area */}
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-3xl" role="img" aria-label={spec.title}>
                        {spec.icon}
                      </span>
                      {spec.tag && (
                        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-gold/10 text-gold border border-gold/20">
                          {spec.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-heading text-petrol mb-2 group-hover:text-gold transition-colors duration-300">
                      {spec.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {spec.description}
                    </p>
                  </div>

                  {/* Hover reveal */}
                  <motion.div
                    className="overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    whileHover={{ height: "auto", opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-xs text-petrol/60 leading-relaxed pt-3 border-t border-stone-100 mt-3">
                      {spec.detail}
                    </p>
                  </motion.div>

                  {/* CTA */}
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-petrol/40 group-hover:text-gold transition-colors duration-300">
                    <span>Ver más</span>
                    <ArrowUpRight
                      size={12}
                      strokeWidth={2}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </Link>

                {/* Hover background glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold/0 to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none rounded-3xl" />
              </motion.div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-slate-400 mb-4">
            ¿No encuentra su especialidad? Contáctenos directamente.
          </p>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 text-sm font-medium text-petrol border-b border-petrol/20 pb-0.5 hover:border-gold hover:text-gold transition-all duration-200"
          >
            Consultar disponibilidad
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
