import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, MEDIA } from "@/lib/site";

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header
            className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/85 border-b border-slate-100"
            data-testid="site-header"
        >
            <div className="max-w-7xl mx-auto px-6 sm:px-8 h-20 flex items-center justify-between">
                <a href="#inicio" className="flex items-center gap-3" data-testid="logo-link">
                    <img
                        src={MEDIA.brandIcon}
                        alt="IB Uniformes"
                        className="h-10 w-10 object-contain"
                    />
                    <div className="leading-tight">
                        <div className="font-display text-lg font-black text-[#0A192F]">IB UNIFORMES</div>
                        <div className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                            Aguja dorada
                        </div>
                    </div>
                </a>

                <nav className="hidden lg:flex items-center gap-9">
                    {NAV_LINKS.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            className="text-sm font-semibold text-slate-700 hover:text-[#0A192F] transition-colors"
                            data-testid={`nav-${l.href.replace('#', '')}`}
                        >
                            {l.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <a
                        href="#cotizar"
                        className="hidden sm:inline-flex items-center bg-[#0A192F] text-white px-6 py-3 text-sm font-semibold hover:bg-[#112240] transition-colors rounded-full"
                        data-testid="header-cta-cotizar"
                    >
                        Cotizar Ahora
                    </a>
                    <button
                        className="lg:hidden p-2 text-[#0A192F]"
                        onClick={() => setOpen((v) => !v)}
                        aria-label="Menu"
                        data-testid="mobile-menu-toggle"
                    >
                        {open ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {open && (
                <div className="lg:hidden border-t border-slate-100 bg-white">
                    <div className="px-6 py-6 flex flex-col gap-4">
                        {NAV_LINKS.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                onClick={() => setOpen(false)}
                                className="text-base font-semibold text-slate-800"
                                data-testid={`mobile-nav-${l.href.replace('#', '')}`}
                            >
                                {l.label}
                            </a>
                        ))}
                        <a
                            href="#cotizar"
                            onClick={() => setOpen(false)}
                            className="mt-2 inline-flex justify-center bg-[#0A192F] text-white px-6 py-3 text-sm font-semibold rounded-full"
                            data-testid="mobile-cta-cotizar"
                        >
                            Cotizar Ahora
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
