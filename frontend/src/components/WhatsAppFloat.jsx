import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER, buildWhatsappUrl } from "@/lib/site";

export default function WhatsAppFloat() {
    const url = buildWhatsappUrl(
        "Hola IB Uniformes, me gustaría hacer una consulta sobre uniformes."
    );
    return (
        <a
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label="Chatea con nosotros por WhatsApp"
            className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-4 rounded-full shadow-2xl shadow-emerald-900/30 hover:scale-105 transition-transform"
            data-testid="whatsapp-float"
        >
            <MessageCircle size={22} />
            <span className="hidden sm:inline text-sm font-semibold">Chatear ahora</span>
        </a>
    );
}
