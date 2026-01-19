export function getErrorMessage(err: unknown, fallback = "Ocorreu um erro. Tente novamente.") {
    if (err instanceof Error) return err.message || fallback;
    if (typeof err === "string") return err;
    return fallback;
}