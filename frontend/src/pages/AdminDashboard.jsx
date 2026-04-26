import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, RefreshCcw, ExternalLink, Mail, Inbox } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { useAuth } from "@/context/AuthContext";
import { api, formatApiErrorDetail } from "@/lib/api";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MEDIA, buildWhatsappUrl } from "@/lib/site";

const statuses = ["nuevo", "contactado", "cerrado"];

const statusStyles = {
    nuevo: "bg-amber-100 text-amber-800 border-amber-200",
    contactado: "bg-blue-100 text-blue-800 border-blue-200",
    cerrado: "bg-emerald-100 text-emerald-800 border-emerald-200",
};

export default function AdminDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [quotes, setQuotes] = useState([]);
    const [loading, setLoading] = useState(true);

    const load = async () => {
        setLoading(true);
        try {
            const { data } = await api.get("/quotes");
            setQuotes(data);
        } catch (e) {
            toast.error(formatApiErrorDetail(e.response?.data?.detail) || "Error cargando cotizaciones");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const updateStatus = async (id, status) => {
        try {
            await api.patch(`/quotes/${id}/status?status=${status}`);
            setQuotes((qs) => qs.map((q) => (q.id === id ? { ...q, status } : q)));
            toast.success("Estado actualizado");
        } catch (e) {
            toast.error(formatApiErrorDetail(e.response?.data?.detail) || "Error actualizando");
        }
    };

    const stats = {
        total: quotes.length,
        nuevos: quotes.filter((q) => q.status === "nuevo").length,
        contactados: quotes.filter((q) => q.status === "contactado").length,
        cerrados: quotes.filter((q) => q.status === "cerrado").length,
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC]" data-testid="admin-dashboard">
            <header className="bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <img src={MEDIA.brandIcon} alt="" className="h-10 w-10 object-contain" />
                        <div>
                            <div className="font-display font-black text-[#0A192F]">IB UNIFORMES · Admin</div>
                            <div className="text-xs text-slate-500">{user?.email}</div>
                        </div>
                    </div>
                    <button
                        onClick={async () => {
                            await logout();
                            navigate("/admin/login", { replace: true });
                        }}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#0A192F]"
                        data-testid="admin-logout"
                    >
                        <LogOut size={16} /> Cerrar sesión
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 sm:px-8 py-10">
                <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
                    <div>
                        <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                            Centro de pedidos
                        </span>
                        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0A192F]">
                            Solicitudes de cotización
                        </h1>
                    </div>
                    <button
                        onClick={load}
                        className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200 hover:border-[#0A192F] text-sm font-semibold rounded-full"
                        data-testid="admin-refresh"
                    >
                        <RefreshCcw size={14} /> Refrescar
                    </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: "Total", value: stats.total },
                        { label: "Nuevos", value: stats.nuevos },
                        { label: "Contactados", value: stats.contactados },
                        { label: "Cerrados", value: stats.cerrados },
                    ].map((s) => (
                        <div key={s.label} className="bg-white border border-slate-200 p-5 rounded-lg" data-testid={`stat-${s.label.toLowerCase()}`}>
                            <div className="text-xs uppercase tracking-[0.2em] text-slate-500">{s.label}</div>
                            <div className="mt-2 font-display text-3xl font-bold text-[#0A192F]">{s.value}</div>
                        </div>
                    ))}
                </div>

                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                    {loading ? (
                        <div className="p-12 text-center text-slate-500" data-testid="admin-loading">Cargando…</div>
                    ) : quotes.length === 0 ? (
                        <div className="p-16 text-center" data-testid="admin-empty">
                            <Inbox className="mx-auto text-slate-300" size={42} />
                            <div className="mt-3 font-display text-lg text-[#0A192F] font-bold">Sin solicitudes aún</div>
                            <div className="text-sm text-slate-500">Las cotizaciones nuevas aparecerán aquí.</div>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Cliente</TableHead>
                                        <TableHead>WhatsApp</TableHead>
                                        <TableHead>Tipo</TableHead>
                                        <TableHead>Cantidad</TableHead>
                                        <TableHead>Logo</TableHead>
                                        <TableHead>Entrega</TableHead>
                                        <TableHead>Recibida</TableHead>
                                        <TableHead>Estado</TableHead>
                                        <TableHead className="text-right">Acciones</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {quotes.map((q) => (
                                        <TableRow key={q.id} data-testid={`quote-row-${q.id}`}>
                                            <TableCell className="font-semibold">{q.name}</TableCell>
                                            <TableCell>
                                                <a
                                                    className="text-[#0A192F] hover:underline inline-flex items-center gap-1"
                                                    href={buildWhatsappUrl(`Hola ${q.name}, te contactamos desde IB Uniformes…`)}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    {q.whatsapp} <ExternalLink size={12} />
                                                </a>
                                            </TableCell>
                                            <TableCell className="capitalize">{q.uniform_type}</TableCell>
                                            <TableCell>{q.quantity}</TableCell>
                                            <TableCell>{q.needs_logo ? "Sí" : "No"}</TableCell>
                                            <TableCell>{q.preferred_date || "—"}</TableCell>
                                            <TableCell className="text-xs text-slate-500">
                                                {q.created_at ? format(new Date(q.created_at), "dd MMM yyyy · HH:mm", { locale: es }) : "—"}
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline" className={statusStyles[q.status] || ""}>
                                                    {q.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <select
                                                    value={q.status}
                                                    onChange={(e) => updateStatus(q.id, e.target.value)}
                                                    className="border border-slate-200 rounded px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                                                    data-testid={`quote-status-${q.id}`}
                                                >
                                                    {statuses.map((s) => (
                                                        <option key={s} value={s}>
                                                            {s}
                                                        </option>
                                                    ))}
                                                </select>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </div>

                <div className="mt-6 text-xs text-slate-500 flex items-center gap-2">
                    <Mail size={12} /> Los clientes son redirigidos a WhatsApp tras enviar el formulario público.
                </div>
            </main>
            <Toaster richColors position="top-center" />
        </div>
    );
}
