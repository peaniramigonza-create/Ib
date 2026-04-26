import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import CategoriesSection from "@/components/CategoriesSection";
import CustomizationSection from "@/components/CustomizationSection";
import TrustLogos from "@/components/TrustLogos";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Toaster } from "@/components/ui/sonner";

export default function Landing() {
    return (
        <div className="bg-white" data-testid="landing-page">
            <Header />
            <HeroCarousel />
            <CategoriesSection />
            <CustomizationSection />
            <TrustLogos />

            <section id="cotizar" className="py-24 sm:py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
                    <div className="lg:col-span-2 lg:sticky lg:top-28">
                        <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
                            Agenda tu pedido
                        </span>
                        <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#0A192F] leading-tight">
                            ¡Haz tu pedido <span className="text-[#D4AF37]">hoy</span>!
                        </h2>
                        <p className="mt-5 text-slate-600 leading-relaxed text-lg">
                            Completa tus datos y un asesor te contactará por WhatsApp para confirmar tallas, materiales y tiempos de entrega.
                        </p>
                        <ul className="mt-7 space-y-3 text-slate-700">
                            {[
                                "Asesoría sin costo",
                                "Producción en 7 a 15 días hábiles",
                                "Envíos a todo el país",
                            ].map((b) => (
                                <li key={b} className="flex items-center gap-3">
                                    <span className="h-1.5 w-6 bg-[#D4AF37]" /> {b}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <QuoteForm />
                    </div>
                </div>
            </section>

            <Footer />
            <WhatsAppFloat />
            <Toaster richColors position="top-center" />
        </div>
    );
}
