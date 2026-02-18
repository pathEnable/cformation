"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, ArrowLeft, Trash2 } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface PlayerFormProps {
    player?: any;
    isNew?: boolean;
}

export default function PlayerForm({ player, isNew = false }: PlayerFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        firstName: player?.firstName || "",
        lastName: player?.lastName || "",
        position: player?.position || "MIDFIELDER",
        number: player?.number || "",
        photo: player?.photo || "",
        bio: player?.bio || "",
        nationality: player?.nationality || "",
        age: player?.age || "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const url = isNew ? "/api/players" : `/api/players/${player.id}`;
            const method = isNew ? "POST" : "PUT";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error("Erreur lors de l'enregistrement");

            router.push("/admin/players");
            router.refresh();
        } catch (err) {
            setError("Une erreur est survenue");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm("Êtes-vous sûr de vouloir supprimer ce joueur ?")) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/players/${player.id}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error("Erreur lors de la suppression");
            router.push("/admin/players");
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
                    <Link href="/admin/players">
                        <Button variant="ghost" size="icon" className="text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200">
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                    </Link>
                    <h1 className="text-3xl font-bold font-heading text-slate-900">
                        {isNew ? "Nouveau Joueur" : "Modifier le Joueur"}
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
                            {/* Basic Info */}
                            <div className="space-y-5">
                                <h3 className="text-base font-semibold text-slate-900 border-b border-slate-100 pb-3">Informations</h3>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-slate-600">Prénom</Label>
                                        <Input
                                            type="text"
                                            required
                                            className={inputClassName}
                                            value={formData.firstName}
                                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-slate-600">Nom</Label>
                                        <Input
                                            type="text"
                                            required
                                            className={inputClassName}
                                            value={formData.lastName}
                                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-slate-600">Poste</Label>
                                        <select
                                            className={selectClassName}
                                            value={formData.position}
                                            onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                                        >
                                            <option value="GOALKEEPER">Gardien</option>
                                            <option value="DEFENDER">Défenseur</option>
                                            <option value="MIDFIELDER">Milieu</option>
                                            <option value="FORWARD">Attaquant</option>
                                            <option value="COACH">Entraîneur</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-slate-600">Numéro</Label>
                                        <Input
                                            type="number"
                                            required
                                            className={inputClassName}
                                            value={formData.number}
                                            onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label className="text-slate-600">Nationalité</Label>
                                        <Input
                                            type="text"
                                            className={inputClassName}
                                            value={formData.nationality}
                                            onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-slate-600">Âge</Label>
                                        <Input
                                            type="number"
                                            className={inputClassName}
                                            value={formData.age}
                                            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Media & Bio */}
                            <div className="space-y-5">
                                <h3 className="text-base font-semibold text-slate-900 border-b border-slate-100 pb-3">Détails</h3>

                                <div className="space-y-2">
                                    <Label className="text-slate-600">Photo URL</Label>
                                    <Input
                                        type="url"
                                        className={inputClassName}
                                        placeholder="https://..."
                                        value={formData.photo}
                                        onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                                    />
                                    {formData.photo && (
                                        <div className="mt-2 relative h-32 w-32 rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
                                            <img src={formData.photo} alt="Preview" className="h-full w-full object-cover" />
                                        </div>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-slate-600">Biographie</Label>
                                    <textarea
                                        className="w-full min-h-[120px] resize-y rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none hover:border-slate-300 transition-all duration-200"
                                        value={formData.bio}
                                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                    />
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
