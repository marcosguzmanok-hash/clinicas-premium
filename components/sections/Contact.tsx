"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Phone, MapPin, Clock, CheckCircle } from "lucide-react";

interface FormData {
  nombre: string;
  email: string;
  telefono: string;
  especialidad: string;
  cobertura: string;
  mensaje: string;
}

interface FormErrors {
  [key: string]: string;
}

const initialForm: FormData = {
  nombre: "",
  email: "",
  telefono: "",
  especialidad: "",
  cobertura: "",
  mensaje: "",
};

const especialidades = [
  "Cardiología",
  "Neurología",
  "Oncología",
  "Check-Up Ejecutivo",
  "Diagnóstico por Imágenes",
  "Gastroenterología",
  "Traumatología",
  "Dermatología",
  "Otra especialidad",
];

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.nombre.trim() || data.nombre.trim().length < 2)
    errors.nombre = "Por favor ingrese su nombre completo.";
  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Ingrese un correo electrónico válido.";
  if (!data.telefono.trim() || !/^[\d\s()+-]{8,}$/.test(data.telefono))
    errors.telefono = "Ingrese un número de teléfono válido.";
  if (!data.especialidad)
    errors.especialidad = "Seleccione una especialidad.";
  return errors;
}

export function Contact() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    // Simulate submission delay
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
    setForm(initialForm);
  }

  const inputClasses = (field: string) =>
    `w-full px-4 py-3.5 rounded-2xl border text-sm text-petrol placeholder-slate-400 bg-stone-50 outline-none transition-all duration-200 focus:bg-white focus:ring-2 focus:ring-gold/20 ${
      errors[field]
        ? "border-red-300 focus:border-red-400"
        : "border-stone-200 focus:border-gold/40"
    }`;

  return (
    <section id="contacto" className="section-padding bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="gold-divider" />
              <span className="text-caption text-gold/80 uppercase tracking-[0.14em]">
                Solicite su turno
              </span>
            </div>
            <h2 className="font-serif text-display-md text-petrol mb-5">
              Comience su experiencia de atención premium
            </h2>
            <p className="text-slate-500 leading-relaxed mb-10">
              Nuestro equipo de coordinación se comunicará con usted dentro de
              las próximas 2 horas hábiles para confirmar su turno y atender
              cualquier requerimiento especial.
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: Phone,
                  label: "Línea directa",
                  value: "(011) 4800-1234",
                  sub: "Lunes a viernes, 8 a 20 hs",
                  href: "tel:+541148001234",
                },
                {
                  icon: MapPin,
                  label: "Dirección",
                  value: "Av. Alvear 1234, Recoleta",
                  sub: "Buenos Aires, Argentina",
                  href: "https://www.google.com/maps/search/?api=1&query=Av.+Alvear+1234+Recoleta+Buenos+Aires",
                },
                {
                  icon: Clock,
                  label: "Horario de atención",
                  value: "Lunes a Viernes, 8 a 20 hs",
                  sub: "Sábados, 9 a 14 hs",
                },
              ].map(({ icon: Icon, label, value, sub, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="mt-0.5 w-9 h-9 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                    <Icon size={16} strokeWidth={1.5} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-0.5">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-sm font-medium text-petrol hover:text-gold transition-colors duration-200"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-petrol">{value}</p>
                    )}
                    <p className="text-xs text-slate-400">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-3xl bg-white border border-stone-100 p-10 text-center shadow-luxury"
              >
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle size={28} strokeWidth={1.5} className="text-gold" />
                </div>
                <h3 className="font-serif text-heading text-petrol mb-3">
                  Solicitud recibida
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6">
                  Gracias por contactarnos. Nuestro equipo se comunicará con
                  usted en las próximas 2 horas hábiles.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-sm text-gold border-b border-gold/30 hover:border-gold transition-colors"
                >
                  Enviar otra consulta
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl bg-white border border-stone-100 p-8 shadow-luxury space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-petrol/60 mb-1.5">
                      Nombre completo *
                    </label>
                    <input
                      name="nombre"
                      value={form.nombre}
                      onChange={handleChange}
                      placeholder="Juan García"
                      className={inputClasses("nombre")}
                    />
                    {errors.nombre && (
                      <p className="text-xs text-red-500 mt-1">{errors.nombre}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-petrol/60 mb-1.5">
                      Correo electrónico *
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="juan@empresa.com"
                      className={inputClasses("email")}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-petrol/60 mb-1.5">
                      Teléfono *
                    </label>
                    <input
                      name="telefono"
                      value={form.telefono}
                      onChange={handleChange}
                      placeholder="(011) 15-0000-0000"
                      className={inputClasses("telefono")}
                    />
                    {errors.telefono && (
                      <p className="text-xs text-red-500 mt-1">{errors.telefono}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-petrol/60 mb-1.5">
                      Especialidad *
                    </label>
                    <select
                      name="especialidad"
                      value={form.especialidad}
                      onChange={handleChange}
                      className={inputClasses("especialidad")}
                    >
                      <option value="">Seleccionar…</option>
                      {especialidades.map((e) => (
                        <option key={e} value={e}>{e}</option>
                      ))}
                    </select>
                    {errors.especialidad && (
                      <p className="text-xs text-red-500 mt-1">{errors.especialidad}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-petrol/60 mb-1.5">
                    Cobertura médica
                  </label>
                  <input
                    name="cobertura"
                    value={form.cobertura}
                    onChange={handleChange}
                    placeholder="OSDE 510, Galeno Oro, particular…"
                    className={inputClasses("cobertura")}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-petrol/60 mb-1.5">
                    Mensaje adicional
                  </label>
                  <textarea
                    name="mensaje"
                    value={form.mensaje}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Indique si tiene algún estudio previo, requerimiento especial o preferencia de horario."
                    className={`${inputClasses("mensaje")} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="relative overflow-hidden w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-petrol text-white text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-petrol-light disabled:opacity-70 group"
                >
                  <span className="absolute inset-0 bg-shimmer opacity-0 group-hover:opacity-40 transition-opacity" />
                  {loading ? (
                    <span className="relative flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando…
                    </span>
                  ) : (
                    <span className="relative flex items-center gap-2">
                      <Send size={14} strokeWidth={1.5} />
                      Solicitar Turno
                    </span>
                  )}
                </button>

                <p className="text-xs text-center text-slate-400">
                  Sus datos son tratados con absoluta confidencialidad. No
                  compartimos información con terceros.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
