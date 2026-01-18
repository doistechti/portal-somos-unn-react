import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { memberApi } from "./memberApi";
import type { Member } from "./memberTypes";

export default function MembersList() {
    const [items, setItems] = useState<Member[]>([]);
    const [loading, setLoading] = useState(true);
    const [q, setQ] = useState("");

    async function load() {
        setLoading(true);
        try {
            const data = await memberApi.listAdmin();
            // opcional: ordenar por orderIndex e name já no front
            data.sort(
                (a, b) =>
                    (a.orderIndex ?? 0) - (b.orderIndex ?? 0) ||
                    (a.name ?? "").localeCompare(b.name ?? "")
            );
            setItems(data);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        load();
    }, []);

    const filtered = useMemo(() => {
        const qq = q.trim().toLowerCase();
        if (!qq) return items;
        return items.filter((m) => {
            return (
                (m.name || "").toLowerCase().includes(qq) ||
                (m.role || "").toLowerCase().includes(qq) ||
                (m.company || "").toLowerCase().includes(qq)
            );
        });
    }, [items, q]);

    async function onDelete(id: string) {
        if (!confirm("Remover este membro?")) return;
        await memberApi.remove(id);
        load();
    }

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-xl font-semibold tracking-tight">Membros</h1>
                    <p className="text-sm text-slate-500">
                        Gerencie a vitrine de membros exibida no site (card + modal).
                    </p>
                </div>

                <div className="flex gap-2">
                    <div className="relative">
                        <input
                            className="h-10 w-64 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none ring-0 placeholder:text-slate-400 focus:border-slate-300"
                            placeholder="Buscar por nome, cargo, empresa..."
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                        />
                    </div>

                    <Link to="/admin/members/new">
                        <button className="h-10 rounded-xl bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800 transition">
                            + Novo
                        </button>
                    </Link>
                </div>
            </div>

            {/* Card table */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="text-slate-500">
                        <tr className="border-b border-slate-100">
                            <th className="px-4 py-3 text-left font-medium">Ordem</th>
                            <th className="px-4 py-3 text-left font-medium">Nome</th>
                            <th className="px-4 py-3 text-left font-medium">Cargo</th>
                            <th className="px-4 py-3 text-left font-medium">Empresa</th>
                            <th className="px-4 py-3 text-left font-medium">Status</th>
                            <th className="px-4 py-3 text-right font-medium">Ações</th>
                        </tr>
                        </thead>

                        <tbody>
                        {loading ? (
                            <tr>
                                <td className="px-4 py-6 text-slate-500" colSpan={6}>
                                    Carregando...
                                </td>
                            </tr>
                        ) : filtered.length === 0 ? (
                            <tr>
                                <td className="px-4 py-6 text-slate-500" colSpan={6}>
                                    Nenhum membro encontrado.
                                </td>
                            </tr>
                        ) : (
                            filtered.map((m) => (
                                <tr
                                    key={m.id}
                                    className="border-b border-slate-100 hover:bg-slate-50/70 transition"
                                >
                                    <td className="px-4 py-3">{m.orderIndex ?? 0}</td>
                                    <td className="px-4 py-3 font-medium text-slate-900">
                                        {m.name}
                                    </td>
                                    <td className="px-4 py-3 text-slate-700">{m.role ?? "-"}</td>
                                    <td className="px-4 py-3 text-slate-700">
                                        {m.company ?? "-"}
                                    </td>
                                    <td className="px-4 py-3">
                      <span
                          className={[
                              "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
                              m.active
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-slate-100 text-slate-600",
                          ].join(" ")}
                      >
                        {m.active ? "Ativo" : "Inativo"}
                      </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-2">
                                            <Link to={`/admin/members/${m.id}`}>
                                                <button className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-800 hover:bg-slate-50 transition">
                                                    Editar
                                                </button>
                                            </Link>
                                            <button
                                                onClick={() => onDelete(m.id)}
                                                className="h-9 rounded-xl border border-rose-200 bg-rose-50 px-3 text-xs font-medium text-rose-700 hover:bg-rose-100 transition"
                                            >
                                                Excluir
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>

                <div className="px-4 py-3 text-xs text-slate-500">
                    Total: {filtered.length}
                </div>
            </div>
        </div>
    );
}