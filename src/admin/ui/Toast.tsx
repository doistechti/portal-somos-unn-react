import { useEffect } from "react";

export type ToastType = "success" | "error" | "info";

export function Toast({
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