import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, CheckCircle } from "lucide-react";
import { specialties } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return specialties.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const spec = specialties.find((s) => s.slug === slug);
  if (!spec) return {};

  return {
    title: `${spec.title} en Recoleta, Buenos Aires`,
    description: `${spec.description}. ${spec.detail} Solicite su turno en Clínica Premium Recoleta.`,
    keywords: [
      `${spec.title.toLowerCase()} Recoleta`,
      `${spec.title.toLowerCase()} Buenos Aires`,
      `especialista ${spec.title.toLowerCase()} CABA`,
    ],
  };
}

export default async function TratamientoPage({ params }: Props) {
  const { slug } = await params;
  const spec = specialties.find((s) => s.slug === slug);

  if (!spec) notFound();

  const related = specialties.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-stone-50 pt-24">
      {/* Header */}
      <div className="bg-petrol text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <Link
            href="/#especialidades"
            className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            Volver a especialidades
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <div className="gold-divider" />
            <span className="text-caption text-gold/70 uppercase tracking-[0.14em]">
              Especialidad médica
            </span>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-5xl" role="img" aria-label={spec.title}>
              {spec.icon}
            </span>
            <div>
              <h1 className="font-serif text-display-lg text-white">{spec.title}</h1>
              <p className="text-white/60 text-lg mt-2 max-w-xl">{spec.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl p-8 border border-stone-100 shadow-luxury">
              <h2 className="font-serif text-heading text-petrol mb-4">
                Descripción del servicio
              </h2>
              <p className="text-slate-600 leading-relaxed">{spec.detail}</p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-stone-100 shadow-luxury">
              <h2 className="font-serif text-heading text-petrol mb-5">
                ¿Por qué elegir nuestra clínica?
              </h2>
              <ul className="space-y-3">
                {[
                  "Especialistas con formación internacional y participación activa en congresos.",
                  "Equipamiento de origen alemán e israelí, actualizado constantemente.",
                  "Turnos disponibles dentro de las 24 horas, sin listas de espera.",
                  "Confidencialidad absoluta y atención personalizada para cada paciente.",
                  "Convenios con OSDE 410/510/610, Galeno Oro, Swiss Medical y más.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle size={16} strokeWidth={1.5} className="text-gold shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-600 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="bg-petrol rounded-3xl p-7 text-white">
              <h3 className="font-serif text-heading text-white mb-3">
                Reserve su consulta
              </h3>
              <p className="text-sm text-white/60 leading-relaxed mb-6">
                Nuestro equipo coordinará su turno dentro de las próximas 2
                horas hábiles.
              </p>
              <a
                href="/#contacto"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-gold text-petrol text-sm font-semibold hover:bg-gold-light transition-colors"
              >
                <Calendar size={15} strokeWidth={1.5} />
                Solicitar Turno
              </a>
              <a
                href="tel:+541148001234"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl border border-white/15 text-white/70 text-sm font-medium mt-3 hover:border-white/30 hover:text-white transition-all"
              >
                (011) 4800-1234
              </a>
            </div>

            {/* Related */}
            <div>
              <p className="text-xs font-medium text-petrol/40 uppercase tracking-widest mb-3">
                Otras especialidades
              </p>
              <div className="space-y-2">
                {related.map((r) => (
                  <Link
                    key={r.id}
                    href={`/tratamientos/${r.slug}`}
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-stone-100 hover:border-gold/30 hover:shadow-luxury transition-all duration-200 group"
                  >
                    <span className="text-xl">{r.icon}</span>
                    <div>
                      <p className="text-sm font-medium text-petrol group-hover:text-gold transition-colors">
                        {r.title}
                      </p>
                      <p className="text-xs text-slate-400 leading-snug truncate max-w-[180px]">
                        {r.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
