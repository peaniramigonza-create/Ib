import { useState } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Calendar as CalendarIcon, Send, CheckCircle2 } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { api, formatApiErrorDetail } from "@/lib/api";
import { buildWhatsappUrl } from "@/lib/site";

const initialForm = {
    name: "",
    whatsapp: "",
    uniform_type: "medico",
    quantity: "",
    needs_logo: "no",
    notes: "",
};

export default function QuoteForm() {
    const [form, setForm] = useState(initialForm);
    const [date, setDate] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.whatsapp || !form.quantity) {
            toast.error("Por favor completa los campos requeridos.");
            return;
        }
        setSubmitting(true);
        const payload = {
            name: form.name.trim(),
            whatsapp: form.whatsapp.trim(),
            uniform_type: form.uniform_type,
            quantity: parseInt(form.quantity, 10) || 0,
            needs_logo: form.needs_logo === "si",
            preferred_date: date ? format(date, "yyyy-MM-dd") : null,
            notes: form.notes,
        };
        try {
            await api.post("/quotes", payload);
            toast.success("¡Solicitud enviada! Te redirigimos a WhatsApp.");
            setSubmitted(true);

            const lines = [
                `Hola, soy ${payload.name}.`,
                `Quiero cotizar uniformes:`,
                `• Tipo: ${labelType(payload.uniform_type)}`,
                `• Cantidad estimada: ${payload.quantity}`,
                `• Logo bordado/estampado: ${payload.needs_logo ? "Sí" : "No"}`,
                payload.preferred_date ? `• Fecha preferida de entrega: ${payload.preferred_date}` : null,
                payload.notes ? `• Notas: ${payload.notes}` : null,
                `Mi WhatsApp: ${payload.whatsapp}`,
            ].filter(Boolean);
            const url = buildWhatsappUrl(lines.join("\n"));
            setTimeout(() => window.open(url, "_blank", "noopener"), 600);
        } catch (e) {
            toast.error(formatApiErrorDetail(e.response?.data?.detail) || "No pudimos enviar tu solicitud.");
        } finally {
            setSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <div
                className="bg-white border border-slate-200 p-10 sm:p-12 text-center shadow-xl rounded-xl"
                data-testid="quote-success"
            >
                <CheckCircle2 className="mx-auto text-[#10B981]" size={48} />
                <h3 className="mt-4 font-display text-3xl font-bold text-[#0A192F]">¡Solicitud recibida!</h3>
                <p className="mt-3 text-slate-600">
                    Un asesor te contactará por WhatsApp para confirmar tallas y detalles. Si no se abrió la conversación,
                </p>
                <button
                    onClick={() => {
                        setSubmitted(false);
                        setForm(initialForm);
                        setDate(null);
                    }}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0A192F] underline underline-offset-4"
                    data-testid="quote-reset"
                >
                    enviar otra solicitud
                </button>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white border border-slate-200 p-7 sm:p-10 shadow-xl rounded-xl"
            data-testid="quote-form"
        >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                    <Label className="text-xs uppercase tracking-[0.18em] text-slate-600">Nombre / Empresa *</Label>
                    <Input
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Clínica San Lucas"
                        className="mt-2 h-12"
                        data-testid="quote-input-name"
                        required
                    />
                </div>
                <div>
                    <Label className="text-xs uppercase tracking-[0.18em] text-slate-600">WhatsApp *</Label>
                    <Input
                        value={form.whatsapp}
                        onChange={(e) => update("whatsapp", e.target.value)}
                        placeholder="+502 1234 5678"
                        className="mt-2 h-12"
                        data-testid="quote-input-whatsapp"
                        required
                    />
                </div>
            </div>

            <div className="mt-6">
                <Label className="text-xs uppercase tracking-[0.18em] text-slate-600">Tipo de Uniforme *</Label>
                <RadioGroup
                    value={form.uniform_type}
                    onValueChange={(v) => update("uniform_type", v)}
                    className="mt-3 grid grid-cols-3 gap-3"
                >
                    {[
                        { v: "medico", l: "Médico" },
                        { v: "industrial", l: "Industrial" },
                        { v: "otro", l: "Otro" },
                    ].map((o) => (
                        <label
                            key={o.v}
                            htmlFor={`type-${o.v}`}
                            className={`cursor-pointer border px-4 py-3 text-sm font-semibold flex items-center gap-3 transition ${
                                form.uniform_type === o.v
                                    ? "border-[#0A192F] bg-[#0A192F] text-white"
                                    : "border-slate-200 text-slate-700 hover:border-[#0A192F]"
                            }`}
                            data-testid={`quote-type-${o.v}`}
                        >
                            <RadioGroupItem id={`type-${o.v}`} value={o.v} className="sr-only" />
                            {o.l}
                        </label>
                    ))}
                </RadioGroup>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                    <Label className="text-xs uppercase tracking-[0.18em] text-slate-600">Cantidad estimada *</Label>
                    <Input
                        type="number"
                        min="1"
                        value={form.quantity}
                        onChange={(e) => update("quantity", e.target.value)}
                        placeholder="25"
                        className="mt-2 h-12"
                        data-testid="quote-input-quantity"
                        required
                    />
                </div>
                <div>
                    <Label className="text-xs uppercase tracking-[0.18em] text-slate-600">Fecha preferida de entrega</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <button
                                type="button"
                                className="mt-2 h-12 w-full border border-slate-200 rounded-md px-3 text-left text-sm flex items-center justify-between hover:border-[#0A192F] transition-colors"
                                data-testid="quote-date-trigger"
                            >
                                <span className={date ? "text-slate-900" : "text-slate-400"}>
                                    {date ? format(date, "PPP", { locale: es }) : "Selecciona una fecha"}
                                </span>
                                <CalendarIcon size={18} className="text-slate-500" />
                            </button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                                locale={es}
                                initialFocus
                            />
                        </PopoverContent>
                    </Popover>
                </div>
            </div>

            <div className="mt-6">
                <Label className="text-xs uppercase tracking-[0.18em] text-slate-600">¿Requiere logo bordado o estampado?</Label>
                <RadioGroup
                    value={form.needs_logo}
                    onValueChange={(v) => update("needs_logo", v)}
                    className="mt-3 flex gap-3"
                >
                    {[
                        { v: "si", l: "Sí, con logo" },
                        { v: "no", l: "No, sin logo" },
                    ].map((o) => (
                        <label
                            key={o.v}
                            htmlFor={`logo-${o.v}`}
                            className={`flex-1 cursor-pointer border px-4 py-3 text-sm font-semibold text-center transition ${
                                form.needs_logo === o.v
                                    ? "border-[#D4AF37] bg-[#FFF8E6] text-[#0A192F]"
                                    : "border-slate-200 text-slate-700 hover:border-[#D4AF37]"
                            }`}
                            data-testid={`quote-logo-${o.v}`}
                        >
                            <RadioGroupItem id={`logo-${o.v}`} value={o.v} className="sr-only" />
                            {o.l}
                        </label>
                    ))}
                </RadioGroup>
            </div>

            <div className="mt-6">
                <Label className="text-xs uppercase tracking-[0.18em] text-slate-600">Notas adicionales</Label>
                <Textarea
                    value={form.notes}
                    onChange={(e) => update("notes", e.target.value)}
                    placeholder="Tallas aproximadas, color preferido, fecha de entrega, etc."
                    className="mt-2 min-h-24"
                    data-testid="quote-input-notes"
                />
            </div>

            <button
                type="submit"
                disabled={submitting}
                className="mt-8 w-full inline-flex items-center justify-center gap-2 bg-[#0A192F] text-white px-8 py-4 font-bold tracking-wide hover:bg-[#112240] transition-colors rounded-full disabled:opacity-60"
                data-testid="quote-submit"
            >
                {submitting ? "Enviando…" : (
                    <>
                        Enviar solicitud <Send size={18} />
                    </>
                )}
            </button>
            <p className="mt-3 text-center text-xs text-slate-500">
                Al enviar, te redirigiremos a WhatsApp con tus datos para que un asesor confirme detalles.
            </p>
        </form>
    );
}

function labelType(t) {
    return t === "medico" ? "Médico" : t === "industrial" ? "Industrial" : "Otro";
}
