import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function NewsDetailPage({
    params,
}: {
    params: { id: string };
}) {
    const article = await prisma.news.findUnique({
        where: { id: params.id },
    });

    if (!article || !article.published) {
        notFound();
    }

    // Fetch other recent articles for sidebar
    const recentArticles = await prisma.news.findMany({
        where: {
            published: true,
            id: { not: article.id },
        },
        orderBy: { createdAt: "desc" },
        take: 3,
    });

    const readingTime = Math.max(1, Math.ceil(article.content.split(/\s+/).length / 200));

    return (
        <div className="mx-auto max-w-6xl px-4 py-12">
            {/* Back link */}
            <Link href="/news" className="inline-flex items-center gap-2 text-sm text-emerald-600 hover:text-emerald-700 mb-8 group transition-colors">
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                Retour aux actualités
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Main article */}
                <article className="lg:col-span-2">
                    {/* Featured image */}
                    {article.image && (
                        <div className="relative aspect-video rounded-2xl overflow-hidden mb-8 shadow-lg">
                            <Image
                                src={article.image}
                                alt={article.title}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    )}

                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-4 mb-6">
                        <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                            <Newspaper className="h-3 w-3 mr-1" /> Actualité
                        </Badge>
                        <div className="flex items-center gap-1.5 text-sm text-slate-500">
                            <Calendar className="h-3.5 w-3.5" />
                            {new Date(article.createdAt).toLocaleDateString("fr-FR", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                            })}
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-slate-500">
                            <Clock className="h-3.5 w-3.5" />
                            {readingTime} min de lecture
                        </div>
                    </div>

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-4 leading-tight">
                        {article.title}
                    </h1>

                    {/* Excerpt */}
                    {article.excerpt && (
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed border-l-4 border-emerald-500 pl-4 italic">
                            {article.excerpt}
                        </p>
                    )}

                    {/* Content */}
                    <div
                        className="prose prose-slate prose-lg max-w-none prose-headings:font-heading prose-a:text-emerald-600 prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                    />
                </article>

                {/* Sidebar */}
                <aside className="space-y-6">
                    <div className="sticky top-8">
                        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <Newspaper className="h-5 w-5 text-emerald-500" />
                            Autres articles
                        </h3>

                        {recentArticles.length === 0 ? (
                            <p className="text-sm text-slate-400">Aucun autre article disponible.</p>
                        ) : (
                            <div className="space-y-4">
                                {recentArticles.map((item) => (
                                    <Link key={item.id} href={`/news/${item.id}`}>
                                        <Card className="group hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer overflow-hidden mb-4">
                                            {item.image && (
                                                <div className="relative h-32 w-full">
                                                    <Image
                                                        src={item.image}
                                                        alt={item.title}
                                                        fill
                                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                    />
                                                </div>
                                            )}
                                            <CardContent className="p-4">
                                                <div className="text-xs text-slate-400 mb-1.5 flex items-center gap-1">
                                                    <Calendar className="h-3 w-3" />
                                                    {new Date(item.createdAt).toLocaleDateString("fr-FR", {
                                                        day: "numeric",
                                                        month: "short",
                                                    })}
                                                </div>
                                                <h4 className="text-sm font-semibold text-slate-900 group-hover:text-emerald-600 transition-colors line-clamp-2">
                                                    {item.title}
                                                </h4>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        )}

                        <Link href="/news" className="mt-4 block">
                            <Button variant="outline" size="sm" className="w-full gap-1.5 hover:border-emerald-300 hover:bg-emerald-50 transition-all duration-200">
                                Voir toutes les actus
                            </Button>
                        </Link>
                    </div>
                </aside>
            </div>
        </div>
    );
}
