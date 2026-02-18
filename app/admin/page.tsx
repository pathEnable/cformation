import { prisma } from "@/lib/prisma";
import { Users, Calendar, Newspaper, Trophy, Plus, ArrowRight, Activity } from "lucide-react";
import Link from "next/link";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
    const [playersCount, matchesCount, newsCount, sponsorsCount] =
        await Promise.all([
            prisma.player.count(),
            prisma.match.count(),
            prisma.news.count(),
            prisma.sponsor.count(),
        ]);

    const stats = [
        {
            label: "Joueurs",
            value: playersCount,
            icon: Users,
            href: "/admin/players",
            color: "#3b82f6",
            bgColor: "#eff6ff",
        },
        {
            label: "Matchs",
            value: matchesCount,
            icon: Calendar,
            href: "/admin/matches",
            color: "#16a34a",
            bgColor: "#f0fdf4",
        },
        {
            label: "Actualités",
            value: newsCount,
            icon: Newspaper,
            href: "/admin/news",
            color: "#f59e0b",
            bgColor: "#fffbeb",
        },
        {
            label: "Sponsors",
            value: sponsorsCount,
            icon: Trophy,
            href: "/admin/sponsors",
            color: "#8b5cf6",
            bgColor: "#f5f3ff",
        },
    ];

    const quickActions = [
        { label: "Actualité", sub: "Publier un article", href: "/admin/news/new", icon: Newspaper },
        { label: "Match", sub: "Ajouter une rencontre", href: "/admin/matches/new", icon: Calendar },
        { label: "Joueur", sub: "Ajouter à l'effectif", href: "/admin/players/new", icon: Users },
        { label: "Sponsor", sub: "Nouveau partenaire", href: "/admin/sponsors/new", icon: Trophy },
    ];

    return (
        <div>
            {/* Welcome */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-heading text-slate-900">
                    Tableau de Bord
                </h1>
                <p className="text-slate-500 mt-1">
                    Vue d&apos;ensemble de votre club
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {stats.map((stat) => (
                    <Link key={stat.label} href={stat.href}>
                        <Card className="group hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer border-transparent hover:border-slate-200"
                            style={{ borderLeft: `4px solid ${stat.color}` }}
                        >
                            <CardContent className="p-5">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                                        <p className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</p>
                                    </div>
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                                        style={{ backgroundColor: stat.bgColor }}
                                    >
                                        <stat.icon className="h-6 w-6" style={{ color: stat.color }} />
                                    </div>
                                </div>
                                <div className="mt-3 flex items-center gap-1 text-xs font-medium text-slate-400 group-hover:text-slate-600 transition-colors">
                                    Gérer <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>

            {/* Quick Actions */}
            <Card>
                <CardHeader className="pb-4">
                    <div className="flex items-center gap-2">
                        <Activity className="h-5 w-5 text-emerald-500" />
                        <CardTitle className="text-lg text-slate-900">Actions Rapides</CardTitle>
                    </div>
                    <CardDescription>Créer du contenu en un clic</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {quickActions.map((action) => (
                            <Link key={action.href} href={action.href}>
                                <Button
                                    variant="outline"
                                    className="w-full h-auto flex-col py-5 gap-2 group hover:border-emerald-300 hover:bg-emerald-50/50 hover:shadow-sm transition-all duration-200 focus:ring-2 focus:ring-emerald-500/20"
                                >
                                    <div className="w-9 h-9 rounded-lg bg-slate-100 group-hover:bg-emerald-100 flex items-center justify-center transition-colors duration-200">
                                        <action.icon className="h-4 w-4 text-slate-500 group-hover:text-emerald-600 transition-colors duration-200" />
                                    </div>
                                    <span className="font-semibold text-slate-700 group-hover:text-emerald-700 transition-colors">+ {action.label}</span>
                                    <span className="text-[11px] text-slate-400">{action.sub}</span>
                                </Button>
                            </Link>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
