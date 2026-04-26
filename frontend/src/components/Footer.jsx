import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";
import { COMPANY, SOCIAL, MEDIA, WHATSAPP_NUMBER } from "@/lib/site";

export default function Footer() {
    return (
        <footer className="bg-[#0A192F] text-white pt-20 pb-10" data-testid="site-footer">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                <div>
                    <div className="flex items-center gap-3">
                        <img src={MEDIA.brandIcon} alt="" className="h-12 w-12 object-contain" />
                        <div>
                            <div className="font-display font-black text-xl">{COMPANY.name}</div>
                            <div className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                                Aguja dorada
                            </div>
                        </div>
                    </div>
                    <p className="mt-5 text-white/70 leading-relaxed">
                        Vestimos la excelencia de tu equipo. Uniformes empresariales con diseño exclusivo y resistencia comprobada.
                    </p>
                </div>

                <div>
                    <div className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-4">
                        Contacto
                    </div>
                    <ul className="space-y-3 text-white/80">
                        <li className="flex items-start gap-3">
                            <Phone size={16} className="mt-1 text-[#D4AF37]" />
                            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" data-testid="footer-whatsapp">
                                +{WHATSAPP_NUMBER}
                            </a>
                        </li>
                        <li className="flex items-start gap-3">
                            <Mail size={16} className="mt-1 text-[#D4AF37]" />
                            <a href="mailto:contacto@ibuniformes.com">contacto@ibuniformes.com</a>
                        </li>
                        <li className="flex items-start gap-3">
                            <MapPin size={16} className="mt-1 text-[#D4AF37]" />
                            <span>América Latina · Pedidos a todo el país</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <div className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-4">
                        Únete a nuestra comunidad
                    </div>
                    <p className="text-white/70 mb-4">Síguenos para nuevas colecciones, ofertas y guías de tallas.</p>
                    <div className="flex items-center gap-3">
                        <a
                            href={SOCIAL.facebook}
                            target="_blank"
                            rel="noreferrer"
                            className="h-11 w-11 inline-flex items-center justify-center border border-white/20 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A192F] transition-colors rounded-full"
                            data-testid="footer-facebook"
                            aria-label="Facebook"
                        >
                            <Facebook size={18} />
                        </a>
                        <a
                            href={SOCIAL.instagram}
                            target="_blank"
                            rel="noreferrer"
                            className="h-11 w-11 inline-flex items-center justify-center border border-white/20 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A192F] transition-colors rounded-full"
                            data-testid="footer-instagram"
                            aria-label="Instagram"
                        >
                            <Instagram size={18} />
                        </a>
                        <span className="text-sm text-white/70 ml-2">{SOCIAL.instagramHandle}</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 sm:px-8 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
                <div>© {new Date().getFullYear()} {COMPANY.name}. Todos los derechos reservados.</div>
                <a href="/admin/login" className="hover:text-white transition-colors" data-testid="footer-admin-link">
                    Acceso administrativo
                </a>
            </div>
        </footer>
    );
}
