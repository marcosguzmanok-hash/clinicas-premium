export interface Specialty {
  id: string;
  slug: string;
  icon: string;
  title: string;
  description: string;
  detail: string;
  featured?: boolean;
  tag?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface Insurer {
  name: string;
  plan: string;
  category: "premium" | "standard";
}

export const specialties: Specialty[] = [
  {
    id: "cardiologia",
    slug: "cardiologia",
    icon: "❤️",
    title: "Cardiología",
    description: "Diagnóstico y tratamiento cardiovascular de precisión",
    detail:
      "Ecocardiogramas 4D, Holter digital avanzado y seguimiento cardiológico personalizado con los mejores especialistas de CABA.",
    featured: true,
    tag: "Alta demanda",
  },
  {
    id: "neurologia",
    slug: "neurologia",
    icon: "🧠",
    title: "Neurología",
    description: "Diagnóstico neurológico con tecnología de vanguardia",
    detail:
      "RMN funcional, electroencefalogramas computarizados y neurología cognitiva para una evaluación completa.",
    featured: true,
  },
  {
    id: "oncologia",
    slug: "oncologia",
    icon: "🔬",
    title: "Oncología",
    description: "Tratamientos oncológicos integrales y personalizados",
    detail:
      "Protocolo multidisciplinario con oncólogos de referencia internacional. Seguimiento cercano y continuo.",
    tag: "Centro de referencia",
  },
  {
    id: "check-up",
    slug: "check-up-ejecutivo",
    icon: "📋",
    title: "Check-Up Ejecutivo",
    description: "Evaluación médica completa en un solo día",
    detail:
      "Programa integral de diagnóstico preventivo diseñado para ejecutivos. Resultados en 48 horas con informe detallado.",
    featured: true,
    tag: "Más solicitado",
  },
  {
    id: "imagenologia",
    slug: "diagnostico-por-imagenes",
    icon: "🏥",
    title: "Diagnóstico por Imágenes",
    description: "Tecnología de imagen alemana de última generación",
    detail:
      "Resonador 3 Tesla Siemens, tomógrafo de 128 cortes y mamógrafo digital con inteligencia artificial.",
  },
  {
    id: "gastroenterologia",
    slug: "gastroenterologia",
    icon: "💊",
    title: "Gastroenterología",
    description: "Endoscopías y tratamientos digestivos de alta complejidad",
    detail:
      "Videocolonoscopías HD, cápsula endoscópica y manometría esofágica con sedación profunda para su confort.",
  },
  {
    id: "traumatologia",
    slug: "traumatologia",
    icon: "🦴",
    title: "Traumatología",
    description: "Cirugía ortopédica y rehabilitación deportiva",
    detail:
      "Artroscopias, cirugía protésica y medicina deportiva. Convenios con selecciones y clubes de primera.",
  },
  {
    id: "dermatologia",
    slug: "dermatologia",
    icon: "✨",
    title: "Dermatología",
    description: "Dermatología clínica, cosmética y oncológica",
    detail:
      "Dermatoscopía digital, tratamientos láser israelíes y dermatología estética con criterio médico.",
  },
];

export const insurers: Insurer[] = [
  { name: "OSDE", plan: "410 / 510 / 610", category: "premium" },
  { name: "Galeno", plan: "Oro / Platino", category: "premium" },
  { name: "Swiss Medical", plan: "SMG50 / SMG60", category: "premium" },
  { name: "Medicus", plan: "Plan A / Plan B", category: "premium" },
  { name: "Accord Salud", plan: "Plan Oro", category: "standard" },
  { name: "Omint", plan: "Internacional", category: "premium" },
];

export const testimonials: Testimonial[] = [
  {
    name: "Dr. Federico Morales",
    role: "CEO, grupo empresarial",
    text: "La atención es impecable. Desde el primer momento uno siente que está en otro nivel. El tiempo de espera es mínimo y los especialistas tienen una dedicación excepcional.",
    rating: 5,
  },
  {
    name: "Silvia Bertrand",
    role: "Paciente desde 2018",
    text: "Mi Check-Up fue una experiencia completamente diferente. Todo coordinado, sin esperas, con resultados detallados al día siguiente. Definitivamente recomendable.",
    rating: 5,
  },
  {
    name: "Ing. Martín Casares",
    role: "Paciente de Cardiología",
    text: "El nivel tecnológico y la calidez humana son una combinación poco común. Me sentí en un centro de salud de primer mundo, sin salir de Buenos Aires.",
    rating: 5,
  },
];
