import Marquee from "react-fast-marquee";
import { MEDIA } from "@/lib/site";

export default function TrustLogos() {
    const logos = [...MEDIA.trustLogos, ...MEDIA.trustLogos];
    return (
        <section id="nosotros" className="py-20 bg-white border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-10 text-center">
                <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
                    Confían en nosotros
                </span>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#0A192F]">
                    Empresas que visten con IB Uniformes
                </h2>
            </div>
            <div className="marquee-mask">
                <Marquee gradient={false} speed={40} pauseOnHover>
                    {logos.map((src, i) => (
                        <div key={i} className="mx-10 flex items-center justify-center" data-testid={`trust-logo-${i}`}>
                            <img
                                src={src}
                                alt="Cliente IB Uniformes"
                                className="h-14 sm:h-16 object-contain grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition"
                            />
                        </div>
                    ))}
                </Marquee>
            </div>
        </section>
    );
}
