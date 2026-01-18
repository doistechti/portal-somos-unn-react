import type { Member, MemberAdminRequest } from "./memberTypes";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";

async function http<T>(url: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${url}`, {
        headers: { "Content-Type": "application/json", ...(options?.headers || {}) },
        ...options,
    });

    if (!res.ok) {
        let message = `HTTP ${res.status}`;
        try {
            const body = await res.json();
            message = body?.message ?? message;
        } catch {}
        throw new Error(message);
    }

    // 204 no content
    if (res.status === 204) return undefined as T;
    return (await res.json()) as T;
}

export const memberApi = {
    // ADMIN
    listAdmin: () => http<Member[]>("/api/admin/members"),
    getAdmin: (id: string) => http<Member>(`/api/admin/members/${id}`),

    create: (payload: MemberAdminRequest) =>
        http<Member>("/api/admin/members", { method: "POST", body: JSON.stringify(payload) }),

    update: (id: string, payload: MemberAdminRequest) =>
        http<Member>(`/api/admin/members/${id}`, { method: "PUT", body: JSON.stringify(payload) }),

    remove: (id: string) =>
        http<void>(`/api/admin/members/${id}`, { method: "DELETE" }),

    reorder: (items: { id: string; orderIndex: number }[]) =>
        http<void>("/api/admin/members/reorder", {
            method: "PATCH",
            body: JSON.stringify({ items }),
        }),

    // PUBLIC (se quiser testar no admin)
    listPublic: () => http<Member[]>("/api/public/members"),
};