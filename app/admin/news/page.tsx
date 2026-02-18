import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Edit, Newspaper, Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function AdminNewsPage() {
    const news = await prisma.news.findMany({
        orderBy: { createdAt: "desc" },
    });

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-heading text-slate-900">Gestion des Actualités</h1>
                    <p className="text-slate-500 mt-1">{news.length} article{news.length !== 1 ? "s" : ""}</p>
                </div>
                <Link href="/admin/news/new">
                    <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200">
                        <Plus className="h-4 w-4" />
                        Nouvelle actualité
                    </Button>
                </Link>
            </div>

            <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b bg-slate-50">
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Article</th>
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                                <th className="p-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Statut</th>
                                <th className="p-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {news.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="p-12 text-center text-slate-400">
                                        <Newspaper className="h-10 w-10 mx-auto mb-3 text-slate-300" />
                                        <p className="font-medium">Aucune actualité enregistrée</p>
                                        <p className="text-sm mt-1">Commencez par publier un article.</p>
                                    </td>
                                </tr>
                            ) : (
                                news.map((item) => (
                                    <tr key={item.id} className="group hover:bg-slate-50/80 transition-colors duration-150">
                                        <td className="p-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-10 rounded-lg bg-slate-100 overflow-hidden relative border border-slate-200 group-hover:border-emerald-300 transition-colors duration-200 shrink-0">
                                                    {item.image ? (
                                                        <Image
                                                            src={item.image}
                                                            fill
                                                            className="object-cover"
                                                            alt={item.title}
                                                        />
                                                    ) : (
                                                        <div className="flex items-center justify-center h-full text-slate-300">
                                                            <Newspaper size={16} />
                                                        </div>
                                                    )}
                                                </div>
                                                <span className="font-semibold text-slate-900 line-clamp-1 max-w-md">{item.title}</span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-slate-500 text-sm">
                                            {new Date(item.createdAt).toLocaleDateString("fr-FR", {
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric",
                                            })}
                                        </td>
                                        <td className="p-4">
                                            {item.published ? (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                                                    <Eye className="h-3 w-3" /> Publié
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-500">
                                                    <EyeOff className="h-3 w-3" /> Brouillon
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-4 text-right">
                                            <Link href={`/admin/news/${item.id}`}>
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
