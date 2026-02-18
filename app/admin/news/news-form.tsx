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
import RichTextEditor from "@/components/rich-text-editor";

interface NewsFormProps {
    news?: any;
    isNew?: boolean;
}

export default function NewsForm({ news, isNew = false }: NewsFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        title: news?.title || "",
        content: news?.content || "",
        excerpt: news?.excerpt || "",
        image: news?.image || "",
        published: news?.published ?? false,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const url = isNew ? "/api/news" : `/api/news/${news.id}`;
            const method = isNew ? "POST" : "PUT";

            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error("Erreur lors de l'enregistrement");

            router.push("/admin/news");
            router.refresh();
        } catch (err) {
            setError("Une erreur est survenue");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm("Êtes-vous sûr de vouloir supprimer cet article ?")) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/news/${news.id}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error("Erreur lors de la suppression");
            router.push("/admin/news");
            router.refresh();
        } catch (err) {
            setError("Erreur lors de la suppression");
            setLoading(false);
        }
    };

    const inputClassName = "h-10 border-slate-200 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 hover:border-slate-300 transition-all duration-200";

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <Link href="/admin/news">
                        <Button variant="ghost" size="icon" className="text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200">
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                    </Link>
                    <h1 className="text-3xl font-bold font-heading text-slate-900">
                        {isNew ? "Nouvelle Actualité" : "Modifier l'Actualité"}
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

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-5">
                                <div className="space-y-2">
                                    <Label className="text-slate-600">Titre</Label>
                                    <Input
                                        type="text"
                                        required
                                        className={`${inputClassName} text-lg font-bold`}
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-slate-600">Extrait (optionnel)</Label>
                                    <textarea
                                        className="w-full min-h-[80px] resize-y rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none hover:border-slate-300 transition-all duration-200"
                                        value={formData.excerpt}
                                        onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                                        placeholder="Bref résumé de l'article..."
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-slate-600">Contenu</Label>
                                    <RichTextEditor
                                        content={formData.content}
                                        onChange={(html) => setFormData({ ...formData, content: html })}
                                        placeholder="Contenu de l'article..."
                                    />
                                </div>
                            </div>

                            <div className="space-y-5">
                                <div className="space-y-2">
                                    <Label className="text-slate-600">Statut</Label>
                                    <div className="flex items-center gap-3 p-4 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors duration-200">
                                        <label className="flex items-center gap-3 cursor-pointer w-full">
                                            <input
                                                type="checkbox"
                                                className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500/20 cursor-pointer"
                                                checked={formData.published}
                                                onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                                            />
                                            <span className="font-medium text-slate-700 text-sm">Publier l&apos;article</span>
                                        </label>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-slate-600">Image URL</Label>
                                    <Input
                                        type="url"
                                        className={inputClassName}
                                        placeholder="https://..."
                                        value={formData.image}
                                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                    />
                                    {formData.image && (
                                        <div className="mt-2 relative aspect-video rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
                                            <img src={formData.image} alt="Preview" className="h-full w-full object-cover" />
                                        </div>
                                    )}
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
