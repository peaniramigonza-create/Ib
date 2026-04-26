import { ArrowUpRight } from "lucide-react";
import { MEDIA } from "@/lib/site";

const cards = [
    {
        id: "medica",
        kicker: "Línea Médica & Salud",
        title: "Comodidad y estilo para jornadas largas.",
        copy: "Scrubs en verde, negro y estampados exclusivos. Telas técnicas, costuras reforzadas y cortes pensados para el ritmo del personal de salud.",
        bullets: ["Tela antifluido", "Cortes unisex y femeninos", "Estampados exclusivos"],
        image: MEDIA.medical,
        accent: "#10B981",
        accentLabel: "Médico",
    },
    {
        id: "industrial",
        kicker: "Seguridad Industrial",
        title: "Normativa, protección y alta visibilidad.",
        copy: "Camisas en naranja y neón con cintas reflectivas certificadas. Diseño robusto para construcción, logística y manufactura.",
        bullets: ["Cinta reflectiva grado ingeniería", "Tela ripstop antidesgarre", "Bolsillos funcionales"],
        image: MEDIA.industrial,
        accent: "#F97316",
        accentLabel: "Industrial",
    },
];

export default function CategoriesSection() {
    return (
        <section id="categorias" className="py-24 sm:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6 sm:px-8">
                <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
                    <div>
                        <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
                            Colecciones
                        </span>
                        <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#0A192F] max-w-2xl leading-tight">
                            Dos líneas. Un mismo estándar de excelencia.
                        </h2>
                    </div>
                    <p className="text-base text-slate-600 max-w-md">
                        Cada prenda combina diseño funcional con materiales de alta resistencia. Pensadas para tu equipo, fabricadas para durar.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {cards.map((c) => (
                        <a
                            key={c.id}
                            id={c.id}
                            href="#cotizar"
                            className="group relative overflow-hidden bg-white border border-slate-100 hover:shadow-xl transition-all duration-500"
                            data-testid={`category-card-${c.id}`}
                        >
                            <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                                <img
                                    src={c.image}
                                    alt={c.kicker}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="p-7 sm:p-9">
                                <div className="flex items-center gap-2 mb-3">
                                    <span
                                        className="inline-block h-2 w-2 rounded-full"
                                        style={{ background: c.accent }}
                                    />
                                    <span className="text-xs uppercase tracking-[0.25em] font-semibold" style={{ color: c.accent }}>
                                        {c.accentLabel}
                                    </span>
                                </div>
                                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A192F] leading-tight">
                                    {c.title}
                                </h3>
                                <p className="mt-3 text-slate-600 leading-relaxed">{c.copy}</p>
                                <ul className="mt-5 space-y-1.5">
                                    {c.bullets.map((b) => (
                                        <li key={b} className="text-sm text-slate-700 flex items-center gap-2">
                                            <span className="h-1 w-1 rounded-full bg-[#0A192F]" /> {b}
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#0A192F] group-hover:gap-4 transition-all">
                                    Solicitar cotización <ArrowUpRight size={18} />
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
