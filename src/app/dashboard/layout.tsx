"use client";

import { ReactNode, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Globe, Users, Clapperboard, Share2, Settings, Film, Briefcase, Menu, X, Sparkles, Wallet, MapPin, Video } from "lucide-react";
import AuthProtectedLayout from "./AuthProtectedLayout";

export default function DashboardLayout({ children }: { children: ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const pathname = usePathname();

    // Fecha a sidebar automaticamente no mobile quando a rota muda
    useEffect(() => {
        setIsSidebarOpen(false);
    }, [pathname]);

    return (
        <AuthProtectedLayout>
            <div className="flex h-screen bg-background text-foreground overflow-hidden">

                {/* Mobile Top Header (Header só para Celulares) */}
                <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-card/60 backdrop-blur-xl border-b border-border/50 z-30 flex items-center justify-between px-4">
                    <span className="font-heading font-bold text-xl tracking-tight flex items-center gap-2">
                        <Film className="w-5 h-5 text-accent" />
                        Reset.System
                    </span>
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-2 bg-muted rounded-lg border border-border/50 text-foreground hover:text-accent transition-colors"
                    >
                        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                {/* Overlay Escurecido para Mobile (quando a sidebar está aberta) */}
                {isSidebarOpen && (
                    <div
                        className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
                        onClick={() => setIsSidebarOpen(false)}
                    />
                )}

                {/* Sidebar Cinematográfica */}
                <aside className={`
                    fixed md:relative top-0 left-0 h-full w-64 
                    border-r border-border/50 bg-card/95 md:bg-card/60 backdrop-blur-2xl 
                    flex flex-col z-50 transition-transform duration-300 ease-in-out
                    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                `}>
                    <div className="h-16 flex items-center justify-between px-6 border-b border-border/50">
                        <span className="font-heading font-bold text-xl tracking-tight flex items-center gap-2">
                            <Film className="w-5 h-5 text-accent" />
                            Reset.System
                        </span>
                        <button
                            className="md:hidden text-muted-foreground hover:text-foreground"
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                        <div className="text-xs font-semibold text-muted-foreground/60 uppercase tracking-wider mb-3 px-3">Geral</div>
                        <NavItem href="/dashboard" icon={<LayoutDashboard size={18} />} label="Visão Geral" />

                        <div className="mt-8 mb-3 px-3">
                            <div className="text-xs font-semibold text-muted-foreground/60 uppercase tracking-wider">Módulos Principais</div>
                        </div>
                        <NavItem href="/dashboard/proposals" icon={<Sparkles size={18} className="text-amber-500" />} label="Construtor de Propostas" />

                        <div className="mt-6 mb-3 px-3 line-through opacity-50">
                            <div className="text-[10px] font-semibold text-muted-foreground/40 uppercase tracking-wider">Outros Módulos</div>
                        </div>
                        <NavItem href="/dashboard/websites" icon={<Globe size={18} />} label="Sites & Portfólio" />
                        <NavItem href="/dashboard/social" icon={<Share2 size={18} />} label="AI Social Engine" />
                        <NavItem href="/dashboard/crm" icon={<Users size={18} />} label="Produção (CRM)" />
                        <NavItem href="/dashboard/finances" icon={<Wallet size={18} />} label="Contas a Pagar" />
                        <NavItem href="/dashboard/hire" icon={<MapPin size={18} />} label="Contrate Pros" />
                        <NavItem href="/dashboard/meetings" icon={<Video size={18} />} label="Salas de Reunião" />
                        <NavItem href="/dashboard/editor" icon={<Clapperboard size={18} />} label="AI Video Editor" />
                    </nav>

                    <div className="p-4 border-t border-border/50">
                        <NavItem href="/dashboard/settings" icon={<Settings size={18} />} label="Configurações" />
                    </div>
                </aside>

                {/* Área Principal de Conteúdo */}
                <main className="flex-1 overflow-y-auto relative bg-[radial-gradient(ellipse_at_top,_var(--color-muted),_var(--color-background))] pt-16 md:pt-0">
                    <div className="relative z-10 p-4 md:p-8 min-h-full">
                        {children}
                    </div>
                </main>
            </div>
        </AuthProtectedLayout>
    );
}

function NavItem({ href, icon, label }: { href: string; icon: ReactNode; label: string }) {
    const pathname = usePathname();
    const isActive = pathname === href || pathname.startsWith(`${href}/`);

    return (
        <Link
            href={href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 font-medium group text-sm ${isActive ? 'bg-accent/10 text-accent' : 'text-muted-foreground hover:bg-foreground/5 hover:text-foreground'}`}
        >
            <span className={`${isActive ? 'text-accent' : 'text-muted-foreground group-hover:text-accent'} transition-colors`}>
                {icon}
            </span>
            {label}
        </Link>
    );
}
