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

interface SponsorFormProps {
    sponsor?: any;
    isNew?: boolean;
}

export default function SponsorForm({ sponsor, isNew = false }: SponsorFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        name: sponsor?.name || "",
        logo: sponsor?.logo || "",
        website: sponsor?.website || "",
        tier: sponsor?.tier || "bronze",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const url = isNew ? "/api/sponsors" : `/api/sponsors/${sponsor.id}`;
            const method = isNew ? "POST" : "PUT";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error("Erreur lors de l'enregistrement");

            router.push("/admin/sponsors");
            router.refresh();
        } catch (err) {
            setError("Une erreur est survenue");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm("Êtes-vous sûr de vouloir supprimer ce sponsor ?")) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/sponsors/${sponsor.id}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error("Erreur lors de la suppression");
            router.push("/admin/sponsors");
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
                    <Link href="/admin/sponsors">
                        <Button variant="ghost" size="icon" className="text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200">
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                    </Link>
                    <h1 className="text-3xl font-bold font-heading text-slate-900">
                        {isNew ? "Nouveau Sponsor" : "Modifier le Sponsor"}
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

            <Card className="max-w-2xl mx-auto">
                <form onSubmit={handleSubmit}>
                    <CardContent className="p-6">
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg mb-6 text-sm">
                                {error}
                            </div>
                        )}

                        <div className="space-y-5">
                            <div className="space-y-2">
                                <Label className="text-slate-600">Nom du Sponsor</Label>
                                <Input
                                    type="text"
                                    required
                                    className={inputClassName}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-slate-600">Niveau de Partenariat</Label>
                                <select
                                    className={selectClassName}
                                    value={formData.tier}
                                    onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                                >
                                    <option value="gold">Or (Gold)</option>
                                    <option value="silver">Argent (Silver)</option>
                                    <option value="bronze">Bronze (Bronze)</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-slate-600">Site Web</Label>
                                <Input
                                    type="url"
                                    className={inputClassName}
                                    placeholder="https://..."
                                    value={formData.website}
                                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-slate-600">Logo URL</Label>
                                <Input
                                    type="url"
                                    className={inputClassName}
                                    placeholder="https://..."
                                    value={formData.logo}
                                    onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                                />
                                {formData.logo && (
                                    <div className="mt-2 relative h-32 w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center p-4">
                                        <img src={formData.logo} alt="Preview" className="max-h-full max-w-full object-contain" />
                                    </div>
                                )}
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
