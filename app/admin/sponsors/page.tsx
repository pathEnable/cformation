import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Edit, Trophy, ExternalLink } from "lucide-react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function AdminSponsorsPage() {
    const sponsors = await prisma.sponsor.findMany({
        orderBy: { name: "asc" },
    });

    const tiers: Record<string, string> = {
        gold: "Or",
        silver: "Argent",
        bronze: "Bronze",
    };

    const tierColors: Record<string, string> = {
        gold: "bg-amber-100 text-amber-700",
        silver: "bg-slate-100 text-slate-600",
        bronze: "bg-orange-100 text-orange-700",
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-heading text-slate-900">Gestion des Sponsors</h1>
                    <p className="text-slate-500 mt-1">{sponsors.length} sponsor{sponsors.length !== 1 ? "s" : ""}</p>
                </div>
                <Link href="/admin/sponsors/new">
                    <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200">
                        <Plus className="h-4 w-4" />
                        Nouveau sponsor
                    </Button>
                </Link>
            </div>

            <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b bg-slate-50">
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Sponsor</th>
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Niveau</th>
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Site Web</th>
                                <th className="p-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {sponsors.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="p-12 text-center text-slate-400">
                                        <Trophy className="h-10 w-10 mx-auto mb-3 text-slate-300" />
                                        <p className="font-medium">Aucun sponsor enregistré</p>
                                        <p className="text-sm mt-1">Commencez par ajouter un partenaire.</p>
                                    </td>
                                </tr>
                            ) : (
                                sponsors.map((sponsor) => (
                                    <tr key={sponsor.id} className="group hover:bg-slate-50/80 transition-colors duration-150">
                                        <td className="p-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden relative border border-slate-200 group-hover:border-emerald-300 transition-colors duration-200 shrink-0 flex items-center justify-center">
                                                    {sponsor.logo ? (
                                                        <Image
                                                            src={sponsor.logo}
                                                            fill
                                                            className="object-contain p-1.5"
                                                            alt={sponsor.name}
                                                        />
                                                    ) : (
                                                        <Trophy size={20} className="text-slate-300" />
                                                    )}
                                                </div>
                                                <span className="font-semibold text-slate-900">{sponsor.name}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${tierColors[sponsor.tier] || "bg-slate-100 text-slate-600"}`}>
                                                {tiers[sponsor.tier] || sponsor.tier}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            {sponsor.website ? (
                                                <a
                                                    href={sponsor.website}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 text-sm text-emerald-600 hover:text-emerald-700 hover:underline focus:outline-none focus:ring-2 focus:ring-emerald-500/20 rounded transition-colors duration-200"
                                                >
                                                    Voir le site <ExternalLink className="h-3 w-3" />
                                                </a>
                                            ) : (
                                                <span className="text-slate-400">—</span>
                                            )}
                                        </td>
                                        <td className="p-4 text-right">
                                            <Link href={`/admin/sponsors/${sponsor.id}`}>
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
