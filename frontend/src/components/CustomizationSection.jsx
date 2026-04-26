import { Sparkles, ScissorsLineDashed, Stamp } from "lucide-react";
import { MEDIA } from "@/lib/site";

export default function CustomizationSection() {
    return (
        <section id="personalizados" className="py-24 sm:py-32 bg-[#F8FAFC] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div className="relative">
                    <div className="absolute -top-4 -left-4 h-24 w-24 border-2 border-[#D4AF37]" aria-hidden="true" />
                    <img
                        src={MEDIA.embroidery}
                        alt="Bordado personalizado IB Uniformes"
                        className="relative w-full aspect-[4/5] object-cover shadow-xl"
                    />
                    <div className="absolute -bottom-6 -right-6 bg-white border border-slate-200 px-6 py-4 shadow-xl">
                        <div className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold">Aguja Dorada</div>
                        <div className="font-display font-bold text-lg text-[#0A192F]">Tu logo, bordado a perfección</div>
                    </div>
                </div>

                <div>
                    <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
                        Personalización
                    </span>
                    <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#0A192F] leading-tight">
                        Tu logo aquí. <br />
                        <span className="text-[#D4AF37]">Tu marca al frente.</span>
                    </h2>
                    <p className="mt-5 text-slate-600 leading-relaxed text-lg">
                        Desde un bordado clásico hasta estampados de alta resolución. Convertimos cada uniforme en una herramienta de branding visible para tu negocio.
                    </p>

                    <div className="mt-10 grid sm:grid-cols-3 gap-5">
                        {[
                            { icon: ScissorsLineDashed, title: "Bordado", text: "Hilos premium, acabado resistente al lavado industrial." },
                            { icon: Stamp, title: "Estampado", text: "DTF y serigrafía de alta definición a pleno color." },
                            { icon: Sparkles, title: "Diseño", text: "Asesoría con nuestro equipo creativo, sin costo." },
                        ].map(({ icon: Icon, title, text }) => (
                            <div key={title} className="border border-slate-200 bg-white p-5" data-testid={`custom-feature-${title.toLowerCase()}`}>
                                <Icon className="text-[#0A192F]" size={22} />
                                <div className="mt-3 font-display font-bold text-[#0A192F]">{title}</div>
                                <div className="mt-1 text-sm text-slate-600">{text}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
