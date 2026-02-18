import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Edit, User } from "lucide-react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function AdminPlayersPage() {
    const players = await prisma.player.findMany({
        orderBy: { number: "asc" },
    });

    const positions: Record<string, string> = {
        GOALKEEPER: "Gardien",
        DEFENDER: "Défenseur",
        MIDFIELDER: "Milieu",
        FORWARD: "Attaquant",
        COACH: "Entraîneur",
    };

    const positionColors: Record<string, string> = {
        GOALKEEPER: "bg-amber-100 text-amber-700",
        DEFENDER: "bg-blue-100 text-blue-700",
        MIDFIELDER: "bg-emerald-100 text-emerald-700",
        FORWARD: "bg-red-100 text-red-700",
        COACH: "bg-purple-100 text-purple-700",
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-heading text-slate-900">Gestion des Joueurs</h1>
                    <p className="text-slate-500 mt-1">{players.length} joueur{players.length !== 1 ? "s" : ""} enregistré{players.length !== 1 ? "s" : ""}</p>
                </div>
                <Link href="/admin/players/new">
                    <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200">
                        <Plus className="h-4 w-4" />
                        Ajouter un joueur
                    </Button>
                </Link>
            </div>

            <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b bg-slate-50">
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Joueur</th>
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Poste</th>
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">N°</th>
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Nationalité</th>
                                <th className="p-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {players.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="p-12 text-center text-slate-400">
                                        <User className="h-10 w-10 mx-auto mb-3 text-slate-300" />
                                        <p className="font-medium">Aucun joueur enregistré</p>
                                        <p className="text-sm mt-1">Commencez par ajouter un joueur à l&apos;effectif.</p>
                                    </td>
                                </tr>
                            ) : (
                                players.map((player) => (
                                    <tr key={player.id} className="group hover:bg-slate-50/80 transition-colors duration-150">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden relative border-2 border-slate-200 group-hover:border-emerald-300 transition-colors duration-200 shrink-0">
                                                    {player.photo ? (
                                                        <Image
                                                            src={player.photo}
                                                            fill
                                                            className="object-cover"
                                                            alt={`${player.firstName} ${player.lastName}`}
                                                        />
                                                    ) : (
                                                        <div className="flex items-center justify-center h-full text-slate-400">
                                                            <User size={18} />
                                                        </div>
                                                    )}
                                                </div>
                                                <span className="font-semibold text-slate-900">{player.firstName} {player.lastName}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${positionColors[player.position] || "bg-slate-100 text-slate-600"}`}>
                                                {positions[player.position] || player.position}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className="font-mono font-bold text-emerald-600 text-lg">{player.number}</span>
                                        </td>
                                        <td className="p-4 text-slate-600">
                                            {player.nationality || "—"}
                                        </td>
                                        <td className="p-4 text-right">
                                            <Link href={`/admin/players/${player.id}`}>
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
