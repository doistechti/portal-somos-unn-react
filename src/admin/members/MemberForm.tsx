import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { memberApi } from "./memberApi";
import type { MemberAdminRequest } from "./memberTypes";

/**
 * ✅ Toast simples (sem biblioteca) para feedback padrão
 */
type ToastType = "success" | "error" | "info";

function Toast({
                   open,
                   type = "info",
                   message,
                   onClose,
                   durationMs = 3000,
               }: {
    open: boolean;
    type?: ToastType;
    message: string;
    onClose: () => void;
    durationMs?: number;
}) {
    useEffect(() => {
        if (!open) return;
        const t = setTimeout(onClose, durationMs);
        return () => clearTimeout(t);
    }, [open, durationMs, onClose]);

    if (!open) return null;

    const tone =
        type === "success"
            ? "border-emerald-200 bg-emerald-50 text-emerald-900"
            : type === "error"
                ? "border-rose-200 bg-rose-50 text-rose-900"
                : "border-slate-200 bg-white text-slate-900";

    return (
        <div className="fixed right-4 top-4 z-[9999] w-[360px] max-w-[90vw]">
            <div className={`rounded-2xl border p-4 shadow-sm ${tone}`}>
                <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium leading-5">{message}</p>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-xs font-semibold opacity-70 hover:opacity-100"
                    >
                        Fechar
                    </button>
                </div>
            </div>
        </div>
    );
}

/**
 * ✅ Normaliza erro em mensagem amigável
 */
function getErrorMessage(
    err: unknown,
    fallback = "Ocorreu um erro. Tente novamente."
) {
    if (err instanceof Error) return err.message || fallback;
    if (typeof err === "string") return err;
    return fallback;
}

const empty: MemberAdminRequest = {
    name: "",
    role: "",
    company: "",
    imageUrl: "",
    bio: "",
    companyDescription: "",
    location: "",
    memberSince: "",
    expertise: [],
    linkedinUrl: "",
    instagramUrl: "",
    email: "",
    websiteUrl: "",
    orderIndex: 0,
    active: true,
};

export default function MemberForm() {
    const { id } = useParams();
    const isEdit = !!id && id !== "new";
    const nav = useNavigate();

    const [form, setForm] = useState<MemberAdminRequest>(empty);
    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);

    /**
     * ✅ CORREÇÃO MANTIDA:
     * Especialidades ficam em string (texto livre com vírgula).
     * Conversão para array apenas no submit.
     */
    const [expertiseText, setExpertiseText] = useState("");

    /**
     * ✅ Toast state
     */
    const [toastOpen, setToastOpen] = useState(false);
    const [toastType, setToastType] = useState<ToastType>("info");
    const [toastMsg, setToastMsg] = useState("");

    function showToast(type: ToastType, message: string) {
        setToastType(type);
        setToastMsg(message);
        setToastOpen(true);
    }

    useEffect(() => {
        if (!isEdit) {
            // Novo: limpa tudo e mantém coerência com expertiseText
            setForm(empty);
            setExpertiseText("");
            setLoading(false);
            return;
        }

        (async () => {
            try {
                setLoading(true);

                const m = await memberApi.getAdmin(id!);

                const nextForm: MemberAdminRequest = {
                    name: m.name ?? "",
                    role: m.role ?? "",
                    company: m.company ?? "",
                    imageUrl: m.imageUrl ?? "",
                    bio: m.bio ?? "",
                    companyDescription: m.companyDescription ?? "",
                    location: m.location ?? "",
                    memberSince: m.memberSince ?? "",
                    expertise: m.expertise ?? [],
                    linkedinUrl: m.social?.linkedin ?? "",
                    instagramUrl: m.social?.instagram ?? "",
                    email: m.social?.email ?? "",
                    websiteUrl: m.social?.website ?? "",
                    orderIndex: m.orderIndex ?? 0,
                    active: !!m.active,
                };

                setForm(nextForm);

                /**
                 * ✅ CORREÇÃO MANTIDA:
                 * Array -> string SOMENTE ao carregar (edição)
                 */
                setExpertiseText((nextForm.expertise ?? []).join(", "));
            } catch (err) {
                showToast("error", getErrorMessage(err, "Falhou ao carregar o membro."));
            } finally {
                setLoading(false);
            }
        })();
    }, [isEdit, id]);

    function set<K extends keyof MemberAdminRequest>(key: K, value: MemberAdminRequest[K]) {
        /**
         * ✅ CORREÇÃO MANTIDA:
         * Não reescrever expertiseText aqui.
         * (Isso era a causa de travar/pular no input de especialidades.)
         */
        setForm((prev) => ({ ...prev, [key]: value }));
    }

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSaving(true);

        try {
            /**
             * ✅ CORREÇÃO MANTIDA:
             * Converte "a, b, c" -> ["a","b","c"] só no submit.
             */
            const payload: MemberAdminRequest = {
                ...form,
                expertise: expertiseText
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
            };

            /**
             * ✅ Validação do orderIndex (evita NaN / vazio)
             */
            if (!Number.isFinite(payload.orderIndex)) {
                showToast("error", "A ordem é obrigatória e precisa ser um número válido.");
                return;
            }

            if (isEdit) await memberApi.update(id!, payload);
            else await memberApi.create(payload);

            showToast("success", isEdit ? "Membro atualizado com sucesso." : "Membro criado com sucesso.");

            // UX: pequeno delay para o usuário ver o toast antes de navegar
            setTimeout(() => nav("/admin/members"), 400);
        } catch (err) {
            showToast("error", getErrorMessage(err, "Falhou ao salvar o membro."));
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm text-slate-500">Carregando...</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {/* ✅ Toast padrão da página */}
            <Toast
                open={toastOpen}
                type={toastType}
                message={toastMsg}
                onClose={() => setToastOpen(false)}
            />

            {/* Header */}
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h1 className="text-xl font-semibold tracking-tight">
                        {isEdit ? "Editar membro" : "Novo membro"}
                    </h1>
                    <p className="text-sm text-slate-500">
                        Esses dados alimentam o card e o popup do membro no site.
                    </p>
                </div>

                <Link
                    to="/admin/members"
                    className="text-sm font-medium text-slate-700 hover:text-slate-900"
                >
                    Voltar
                </Link>
            </div>

            <form onSubmit={onSubmit} className="space-y-4">
                {/* Card: Básico */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-sm font-semibold text-slate-900">Informações</h2>
                    <p className="mt-1 text-xs text-slate-500">
                        Nome, cargo, empresa e foto.
                    </p>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                        <Field label="Nome *">
                            <input
                                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-slate-300"
                                value={form.name}
                                onChange={(e) => set("name", e.target.value)}
                                required
                            />
                        </Field>

                        <Field label="Cargo">
                            <input
                                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-slate-300"
                                value={form.role ?? ""}
                                onChange={(e) => set("role", e.target.value)}
                            />
                        </Field>

                        <Field label="Empresa">
                            <input
                                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-slate-300"
                                value={form.company ?? ""}
                                onChange={(e) => set("company", e.target.value)}
                            />
                        </Field>

                        <Field label="Foto (URL)">
                            <input
                                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-slate-300"
                                value={form.imageUrl ?? ""}
                                onChange={(e) => set("imageUrl", e.target.value)}
                            />
                        </Field>
                    </div>
                </section>

                {/* Card: Modal */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-sm font-semibold text-slate-900">Conteúdo do popup</h2>
                    <p className="mt-1 text-xs text-slate-500">
                        Texto exibido no modal ao clicar no membro.
                    </p>

                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                        <Field label="Localização">
                            <input
                                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-slate-300"
                                value={form.location ?? ""}
                                onChange={(e) => set("location", e.target.value)}
                            />
                        </Field>

                        <Field label="Membro desde">
                            <input
                                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-slate-300"
                                value={form.memberSince ?? ""}
                                onChange={(e) => set("memberSince", e.target.value)}
                            />
                        </Field>

                        <Field label="Especialidades (separe por vírgula)" className="md:col-span-2">
                            <input
                                className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-slate-300"
                                value={expertiseText}
                                onChange={(e) => setExpertiseText(e.target.value)}
                                placeholder="Ex: Marketing, Vendas, Tecnologia"
                            />
                        </Field>

                        <Field label="Bio" className="md:col-span-2">
              <textarea
                  className="min-h-[120px] w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-slate-300"
                  value={form.bio ?? ""}
                  onChange={(e) => set("bio", e.target.value)}
              />
                        </Field>

                        <Field label="Descrição da empresa" className="md:col-span-2">
              <textarea
                  className="min-h-[100px] w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-slate-300"
                  value={form.companyDescription ?? ""}
                  onChange={(e) => set("companyDescription", e.target.value)}
              />
                        </Field>
                    </div>
                </section>

                {/* Card: Sociais + Config */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="grid gap-6 lg:grid-cols-3">
                        <div className="lg:col-span-2">
                            <h2 className="text-sm font-semibold text-slate-900">Links sociais</h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Opcional. Aparecem no popup do membro.
                            </p>

                            <div className="mt-4 grid gap-4 md:grid-cols-2">
                                <Field label="LinkedIn">
                                    <input
                                        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-slate-300"
                                        value={form.linkedinUrl ?? ""}
                                        onChange={(e) => set("linkedinUrl", e.target.value)}
                                    />
                                </Field>

                                <Field label="Instagram">
                                    <input
                                        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-slate-300"
                                        value={form.instagramUrl ?? ""}
                                        onChange={(e) => set("instagramUrl", e.target.value)}
                                    />
                                </Field>

                                <Field label="E-mail">
                                    <input
                                        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-slate-300"
                                        value={form.email ?? ""}
                                        onChange={(e) => set("email", e.target.value)}
                                    />
                                </Field>

                                <Field label="Site">
                                    <input
                                        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-slate-300"
                                        value={form.websiteUrl ?? ""}
                                        onChange={(e) => set("websiteUrl", e.target.value)}
                                    />
                                </Field>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-sm font-semibold text-slate-900">Configuração</h2>
                            <p className="mt-1 text-xs text-slate-500">Ordem e status.</p>

                            <div className="mt-4 space-y-4">
                                <Field label="Ordem *">
                                    <input
                                        type="number"
                                        min={0}
                                        step={1}
                                        required
                                        className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-slate-300"
                                        // Permite mostrar vazio se estiver NaN (para o usuário corrigir)
                                        value={Number.isFinite(form.orderIndex) ? form.orderIndex : ""}
                                        onChange={(e) => {
                                            const raw = e.target.value;
                                            const n = raw === "" ? NaN : Number(raw);
                                            set("orderIndex", n as any);
                                        }}
                                    />
                                </Field>

                                <label className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                                    <span className="text-sm font-medium text-slate-800">Ativo</span>
                                    <input
                                        type="checkbox"
                                        className="h-5 w-5 rounded border-slate-300"
                                        checked={!!form.active}
                                        onChange={(e) => set("active", e.target.checked)}
                                    />
                                </label>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer actions */}
                <div className="flex items-center justify-end gap-2">
                    <Link to="/admin/members">
                        <button
                            type="button"
                            className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 transition"
                        >
                            Cancelar
                        </button>
                    </Link>

                    <button
                        type="submit"
                        disabled={saving}
                        className="h-10 rounded-xl bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60 transition"
                    >
                        {saving ? "Salvando..." : isEdit ? "Salvar" : "Criar"}
                    </button>
                </div>
            </form>
        </div>
    );
}

function Field({
                   label,
                   children,
                   className,
               }: {
    label: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <label className={["block", className ?? ""].join(" ")}>
            <span className="mb-1 block text-xs font-medium text-slate-600">{label}</span>
            {children}
        </label>
    );
}