import Link from "next/link";
import { Phone, MapPin, Share2, Globe } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-petrol text-white/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <span className="font-serif text-xl font-semibold text-white">
                Clínica Premium
              </span>
              <p className="text-caption text-white/30 tracking-[0.1em] uppercase mt-0.5">
                Recoleta · Buenos Aires
              </p>
            </div>
            <p className="text-sm leading-relaxed max-w-xs mb-6">
              Más de 20 años ofreciendo atención médica de excelencia en el
              corazón de Buenos Aires. Privacidad, tecnología y calidez humana.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Redes sociales"
                className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center hover:border-gold/50 hover:text-gold transition-all duration-200"
              >
                <Share2 size={14} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                aria-label="Sitio web"
                className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center hover:border-gold/50 hover:text-gold transition-all duration-200"
              >
                <Globe size={14} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">
              Especialidades
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                ["Cardiología", "/tratamientos/cardiologia"],
                ["Neurología", "/tratamientos/neurologia"],
                ["Check-Up Ejecutivo", "/tratamientos/check-up-ejecutivo"],
                ["Diagnóstico por Imágenes", "/tratamientos/diagnostico-por-imagenes"],
                ["Ver todas", "#especialidades"],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="hover:text-gold transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={14} strokeWidth={1.5} className="shrink-0 mt-0.5 text-gold/60" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Av.+Alvear+1234+Recoleta+Buenos+Aires"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors duration-200"
                >
                  Av. Alvear 1234, Recoleta, CABA
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={14} strokeWidth={1.5} className="shrink-0 text-gold/60" />
                <a href="tel:+541148001234" className="hover:text-gold transition-colors">
                  (011) 4800-1234
                </a>
              </li>
            </ul>
            <a
              href="#contacto"
              className="inline-flex mt-5 px-4 py-2.5 rounded-full border border-gold/30 text-gold text-xs font-medium hover:bg-gold/10 transition-all duration-200"
            >
              Solicitar turno online
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {year} Clínica Premium Recoleta. Todos los derechos reservados.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gold transition-colors">Política de privacidad</a>
            <a href="#" className="hover:text-gold transition-colors">Términos de uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
