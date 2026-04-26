import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { COMPANY, MEDIA } from "@/lib/site";

export default function HeroCarousel() {
    const slides = MEDIA.heroCarousel;
    const [idx, setIdx] = useState(0);

    useEffect(() => {
        const id = setInterval(() => setIdx((i) => (i + 1) % slides.length), 5500);
        return () => clearInterval(id);
    }, [slides.length]);

    return (
        <section
            id="inicio"
            className="relative h-[88vh] min-h-[620px] w-full overflow-hidden bg-[#0A192F]"
            data-testid="hero-section"
        >
            {slides.map((s, i) => (
                <div
                    key={s.url}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === idx ? "opacity-100" : "opacity-0"}`}
                    aria-hidden={i !== idx}
                >
                    <img src={s.url} alt={s.alt} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0A192F]/85 via-[#0A192F]/55 to-[#0A192F]/20" />
                </div>
            ))}

            <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 h-full flex flex-col justify-center">
                <div className="max-w-3xl text-white ib-rise">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="h-px w-12 bg-[#D4AF37]" />
                        <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-semibold" data-testid="hero-kicker">
                            {slides[idx].kicker}
                        </span>
                    </div>
                    <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.02] tracking-tight">
                        {COMPANY.tagline}
                    </h1>
                    <p className="mt-6 text-lg sm:text-xl text-white/85 max-w-2xl leading-relaxed">
                        {COMPANY.subtitle}
                    </p>
                    <div className="mt-10 flex flex-wrap items-center gap-4">
                        <a
                            href="#cotizar"
                            className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0A192F] px-8 py-4 text-sm font-bold rounded-full hover:bg-[#C5A028] transition-colors"
                            data-testid="hero-cta-cotizar"
                        >
                            Cotizar Ahora <ArrowRight size={18} />
                        </a>
                        <a
                            href="#medica"
                            className="inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-full transition-colors"
                            data-testid="hero-cta-explore"
                        >
                            Ver colecciones
                        </a>
                    </div>
                </div>

                <div className="absolute bottom-10 left-6 sm:left-8 right-6 sm:right-8 flex items-center justify-between text-white/70">
                    <div className="flex gap-2">
                        {slides.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setIdx(i)}
                                className={`h-1.5 rounded-full transition-all ${i === idx ? "w-10 bg-[#D4AF37]" : "w-5 bg-white/40"}`}
                                aria-label={`Slide ${i + 1}`}
                                data-testid={`hero-slide-dot-${i}`}
                            />
                        ))}
                    </div>
                    <div className="hidden sm:block text-xs uppercase tracking-[0.3em]">
                        {String(idx + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                    </div>
                </div>
            </div>
        </section>
    );
}
