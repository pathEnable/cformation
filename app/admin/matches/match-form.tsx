"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, ArrowLeft, Trash2 } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface MatchFormProps {
    match?: any;
    isNew?: boolean;
}

export default function MatchForm({ match, isNew = false }: MatchFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const formatDate = (date: Date) => {
        return new Date(date).toISOString().slice(0, 16);
    };

    const [formData, setFormData] = useState({
        opponent: match?.opponent || "",
        date: match?.date ? formatDate(match.date) : "",
        location: match?.location || "",
        competition: match?.competition || "Ligue 1",
        isHome: match?.isHome ?? true,
        scoreHome: match?.scoreHome ?? "",
        scoreAway: match?.scoreAway ?? "",
        status: match?.status || "upcoming",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const url = isNew ? "/api/matches" : `/api/matches/${match.id}`;
            const method = isNew ? "POST" : "PUT";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error("Erreur lors de l'enregistrement");

            router.push("/admin/matches");
            router.refresh();
        } catch (err) {
            setError("Une erreur est survenue");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm("Êtes-vous sûr de vouloir supprimer ce match ?")) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/matches/${match.id}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error("Erreur lors de la suppression");
            router.push("/admin/matches");
            router.refresh();
        } catch (err) {
            setError("Erreur lors de la suppression");
            setLoading(false);
        }
    };

    const inputClassName = "h-10 border-slate-200 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 hover:border-slate-300 transition-all duration-200";
    const selectClassName = "h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none hover:border-slate-300 transition-all duration-200";

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <Link href="/admin/matches">
                        <Button variant="ghost" size="icon" className="text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200">
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                    </Link>
                    <h1 className="text-3xl font-bold font-heading text-slate-900">
                        {isNew ? "Nouveau Match" : "Modifier le Match"}
                    </h1>
                </div>
                {!isNew && (
                    <Button
                        onClick={handleDelete}
                        variant="destructive"
                        className="gap-2 hover:bg-red-700 focus:ring-2 focus:ring-red-500/20 transition-all duration-200"
                        type="button"
                    >
                        <Trash2 className="h-4 w-4" />
                        Supprimer
                    </Button>
                )}
            </div>

            <Card className="max-w-4xl mx-auto">
                <form onSubmit={handleSubmit}>
                    <CardContent className="p-6">
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg mb-6 text-sm">
                                {error}
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-5">
                                <h3 className="text-base font-semibold text-slate-900 border-b border-slate-100 pb-3">Informations Principales</h3>

                                <div className="space-y-2">
                                    <Label className="text-slate-600">Adversaire</Label>
                                    <Input
                                        type="text"
                                        required
                                        className={inputClassName}
                                        value={formData.opponent}
                                        onChange={(e) => setFormData({ ...formData, opponent: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-slate-600">Date et Heure</Label>
                                        <Input
                                            type="datetime-local"
                                            required
                                            className={inputClassName}
                                            value={formData.date}
                                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-slate-600">Compétition</Label>
                                        <Input
                                            type="text"
                                            className={inputClassName}
                                            value={formData.competition}
                                            onChange={(e) => setFormData({ ...formData, competition: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-slate-600">Lieu</Label>
                                        <Input
                                            type="text"
                                            required
                                            className={inputClassName}
                                            value={formData.location}
                                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-slate-600">Lieu du match</Label>
                                        <select
                                            className={selectClassName}
                                            value={formData.isHome ? "true" : "false"}
                                            onChange={(e) => setFormData({ ...formData, isHome: e.target.value === "true" })}
                                        >
                                            <option value="true">Domicile</option>
                                            <option value="false">Extérieur</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-5">
                                <h3 className="text-base font-semibold text-slate-900 border-b border-slate-100 pb-3">Résultat &amp; Statut</h3>

                                <div className="space-y-2">
                                    <Label className="text-slate-600">Statut</Label>
                                    <select
                                        className={selectClassName}
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    >
                                        <option value="upcoming">À venir</option>
                                        <option value="live">En cours</option>
                                        <option value="finished">Terminé</option>
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-slate-600">Score Domicile</Label>
                                        <Input
                                            type="number"
                                            className={inputClassName}
                                            placeholder="—"
                                            value={formData.scoreHome}
                                            onChange={(e) => setFormData({ ...formData, scoreHome: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-slate-600">Score Extérieur</Label>
                                        <Input
                                            type="number"
                                            className={inputClassName}
                                            placeholder="—"
                                            value={formData.scoreAway}
                                            onChange={(e) => setFormData({ ...formData, scoreAway: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Separator className="my-6" />

                        <div className="flex justify-end">
                            <Button
                                type="submit"
                                disabled={loading}
                                className="gap-2 bg-emerald-600 hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-50 transition-all duration-200"
                            >
                                <Save className="h-4 w-4" />
                                {loading ? "Enregistrement..." : "Enregistrer"}
                            </Button>
                        </div>
                    </CardContent>
                </form>
            </Card>
        </div>
    );
}
