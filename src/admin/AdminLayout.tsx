import { NavLink, Outlet } from "react-router-dom";

export default function AdminLayout() {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <div className="flex min-h-screen">
                {/* Sidebar */}
                <aside className="hidden md:flex w-64 flex-col border-r border-slate-200 bg-white">
                    <div className="px-6 py-5">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-semibold">
                                UNN
                            </div>
                            <div>
                                <p className="text-sm font-semibold leading-4">Admin</p>
                                <p className="text-xs text-slate-500">Somos UNN</p>
                            </div>
                        </div>
                    </div>

                    <nav className="px-3 pb-6">
                        <NavItem to="/admin/members" label="Membros" />
                    </nav>

                    <div className="mt-auto px-6 py-5 border-t border-slate-200">
                        <p className="text-xs text-slate-500">
                            © {new Date().getFullYear()} Somos UNN
                        </p>
                    </div>
                </aside>

                {/* Content */}
                <div className="flex-1">
                    {/* Topbar */}
                    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
                        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="md:hidden h-10 w-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-semibold">
                                    UNN
                                </div>
                                <div>
                                    <p className="text-sm font-semibold leading-4">Painel Admin</p>
                                    <p className="text-xs text-slate-500">
                                        Gerencie conteúdo do site
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                <span className="hidden sm:inline text-xs text-slate-500">
                  Ambiente local
                </span>
                            </div>
                        </div>
                    </header>

                    <main className="mx-auto max-w-6xl px-4 py-6">
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    );
}

function NavItem({ to, label }: { to: string; label: string }) {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                [
                    "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition",
                    isActive
                        ? "bg-slate-900 text-white"
                        : "text-slate-700 hover:bg-slate-100",
                ].join(" ")
            }
        >
            <span className="h-2 w-2 rounded-full bg-current opacity-70" />
            {label}
        </NavLink>
    );
}
