import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { Toaster } from "@/components/ui/sonner";
import { MEDIA } from "@/lib/site";

export default function AdminLogin() {
    const { login, user, error } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (user && user.role) navigate("/admin", { replace: true });
    }, [user, navigate]);

    const onSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        const ok = await login(email, password);
        setSubmitting(false);
        if (ok) navigate("/admin", { replace: true });
    };

    return (
        <div className="min-h-screen bg-[#0A192F] flex items-center justify-center p-6 relative overflow-hidden" data-testid="admin-login-page">
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-[#D4AF37] blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-[#D4AF37]/40 blur-3xl" />
            </div>

            <a
                href="/"
                className="absolute top-6 left-6 inline-flex items-center gap-2 text-white/70 hover:text-white text-sm"
                data-testid="back-to-site"
            >
                <ArrowLeft size={16} /> Volver al sitio
            </a>

            <form
                onSubmit={onSubmit}
                className="relative w-full max-w-md bg-white p-8 sm:p-10 shadow-2xl rounded-xl"
                data-testid="admin-login-form"
            >
                <div className="flex items-center gap-3 mb-7">
                    <img src={MEDIA.brandIcon} alt="" className="h-12 w-12 object-contain" />
                    <div>
                        <div className="font-display font-black text-lg text-[#0A192F]">IB UNIFORMES</div>
                        <div className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                            Panel administrativo
                        </div>
                    </div>
                </div>

                <h1 className="font-display text-3xl font-bold text-[#0A192F]">Iniciar sesión</h1>
                <p className="mt-2 text-sm text-slate-600">Acceso restringido al equipo de IB Uniformes.</p>

                <div className="mt-7 space-y-4">
                    <div>
                        <Label className="text-xs uppercase tracking-[0.18em] text-slate-600">Correo</Label>
                        <Input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-2 h-12"
                            placeholder="admin@ibuniformes.com"
                            required
                            data-testid="admin-login-email"
                        />
                    </div>
                    <div>
                        <Label className="text-xs uppercase tracking-[0.18em] text-slate-600">Contraseña</Label>
                        <Input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-2 h-12"
                            placeholder="••••••••"
                            required
                            data-testid="admin-login-password"
                        />
                    </div>
                </div>

                {error && (
                    <div className="mt-4 text-sm text-red-600" data-testid="admin-login-error">
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={submitting}
                    className="mt-7 w-full inline-flex items-center justify-center gap-2 bg-[#0A192F] text-white py-3.5 font-semibold rounded-full hover:bg-[#112240] disabled:opacity-60"
                    data-testid="admin-login-submit"
                >
                    <Lock size={16} />
                    {submitting ? "Accediendo…" : "Entrar"}
                </button>
            </form>
            <Toaster richColors position="top-center" />
        </div>
    );
}
