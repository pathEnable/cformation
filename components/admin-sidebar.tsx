"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
    LayoutDashboard,
    Users,
    Calendar,
    Newspaper,
    Trophy,
    Home,
    ChevronRight,
} from "lucide-react";

const navItems = [
    { href: "/admin", label: "Tableau de bord", icon: LayoutDashboard },
    { href: "/admin/players", label: "Joueurs", icon: Users },
    { href: "/admin/matches", label: "Matchs", icon: Calendar },
    { href: "/admin/news", label: "Actualités", icon: Newspaper },
    { href: "/admin/sponsors", label: "Sponsors", icon: Trophy },
];

export function AdminSidebar({ userName }: { userName: string }) {
    const pathname = usePathname();

    const isActive = (href: string) => {
        if (href === "/admin") return pathname === "/admin";
        return pathname.startsWith(href);
    };

    return (
        <aside className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col"
            style={{
                background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
            }}
        >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #16a34a, #22c55e)' }}
                >
                    <Image src="/club-badge.svg" alt="FC Club" width={28} height={28} />
                </div>
                <div>
                    <span className="font-heading font-bold text-white text-sm">FC Club</span>
                    <span className="block text-[11px] text-slate-400">Administration</span>
                </div>
            </div>

            <div className="mx-4 h-px bg-white/10" />

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 space-y-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 px-3 mb-2 block">
                    Menu
                </span>
                {navItems.map((item) => {
                    const active = isActive(item.href);
                    return (
                        <Link key={item.href} href={item.href}>
                            <div
                                className={`
                                    group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                                    transition-all duration-200 cursor-pointer
                                    ${active
                                        ? "bg-emerald-500/15 text-emerald-400 shadow-sm"
                                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                                    }
                                `}
                            >
                                <item.icon className={`h-[18px] w-[18px] transition-colors duration-200 ${active ? "text-emerald-400" : "text-slate-500 group-hover:text-slate-300"
                                    }`} />
                                <span className="flex-1">{item.label}</span>
                                {active && (
                                    <ChevronRight className="h-3.5 w-3.5 text-emerald-400/60" />
                                )}
                            </div>
                        </Link>
                    );
                })}
            </nav>

            <div className="mx-4 h-px bg-white/10" />

            {/* Footer */}
            <div className="p-3 space-y-1">
                <Link href="/">
                    <div className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-white transition-all duration-200 cursor-pointer">
                        <Home className="h-[18px] w-[18px] text-slate-500 group-hover:text-slate-300 transition-colors duration-200" />
                        Retour au site
                    </div>
                </Link>
            </div>

            {/* User badge */}
            <div className="mx-3 mb-4 px-3 py-3 rounded-lg bg-white/5 border border-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                        style={{ background: 'linear-gradient(135deg, #16a34a, #22c55e)' }}
                    >
                        {userName.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-white truncate">{userName}</div>
                        <div className="text-[11px] text-slate-500">Administrateur</div>
                    </div>
                </div>
            </div>
        </aside>
    );
}
