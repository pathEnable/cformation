import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Edit, Calendar, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function AdminMatchesPage() {
    const matches = await prisma.match.findMany({
        orderBy: { date: "desc" },
    });

    const statusConfig: Record<string, { label: string; className: string }> = {
        upcoming: { label: "À venir", className: "bg-blue-100 text-blue-700" },
        live: { label: "En cours", className: "bg-red-100 text-red-700 animate-pulse" },
        finished: { label: "Terminé", className: "bg-slate-100 text-slate-600" },
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-heading text-slate-900">Gestion des Matchs</h1>
                    <p className="text-slate-500 mt-1">{matches.length} match{matches.length !== 1 ? "s" : ""} enregistré{matches.length !== 1 ? "s" : ""}</p>
                </div>
                <Link href="/admin/matches/new">
                    <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200">
                        <Plus className="h-4 w-4" />
                        Ajouter un match
                    </Button>
                </Link>
            </div>

            <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b bg-slate-50">
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Adversaire</th>
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Compétition</th>
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Score</th>
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Statut</th>
                                <th className="p-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {matches.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="p-12 text-center text-slate-400">
                                        <Calendar className="h-10 w-10 mx-auto mb-3 text-slate-300" />
                                        <p className="font-medium">Aucun match enregistré</p>
                                        <p className="text-sm mt-1">Commencez par ajouter un match au calendrier.</p>
                                    </td>
                                </tr>
                            ) : (
                                matches.map((match) => (
                                    <tr key={match.id} className="group hover:bg-slate-50/80 transition-colors duration-150">
                                        <td className="p-4">
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-slate-900">{new Date(match.date).toLocaleDateString('fr-FR')}</span>
                                                <span className="text-xs text-slate-400">{new Date(match.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="font-semibold text-slate-900">{match.opponent}</div>
                                            <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                                                <MapPin className="h-3 w-3" /> {match.location}
                                                <span className={`ml-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${match.isHome ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'}`}>
                                                    {match.isHome ? 'DOM' : 'EXT'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                                                {match.competition || "—"}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className="font-mono font-bold text-slate-900 text-lg">
                                                {match.scoreHome !== null && match.scoreAway !== null
                                                    ? `${match.scoreHome} - ${match.scoreAway}`
                                                    : "—"}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${statusConfig[match.status]?.className || "bg-slate-100 text-slate-600"}`}>
                                                {statusConfig[match.status]?.label || match.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <Link href={`/admin/matches/${match.id}`}>
                                                <Button variant="ghost" size="sm" className="gap-1.5 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200">
                                                    <Edit className="h-3.5 w-3.5" />
                                                    Modifier
                                                </Button>
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
