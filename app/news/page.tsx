import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight, Newspaper } from "lucide-react";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { stripHtml } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
    const news = await prisma.news.findMany({
        where: { published: true },
        orderBy: { createdAt: "desc" },
    });

    return (
        <div className="mx-auto max-w-6xl px-4 py-12">
            <div className="mb-10">
                <h1 className="font-heading text-3xl font-bold">Actualités</h1>
                <p className="text-muted-foreground mt-1">
                    Toutes les dernières informations du club.
                </p>
            </div>

            {news.length === 0 ? (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16">
                        <Newspaper className="h-12 w-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-semibold mb-1">Aucune actualité pour le moment</h3>
                        <p className="text-sm text-muted-foreground">
                            Revenez bientôt pour les dernières nouvelles.
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {news.map((item) => (
                        <Link key={item.id} href={`/news/${item.id}`}>
                            <Card className="group overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full">
                                <div className="relative aspect-video bg-slate-100">
                                    {item.image ? (
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <Newspaper className="h-12 w-12 text-slate-300" />
                                        </div>
                                    )}
                                    <div className="absolute top-2 right-2">
                                        <Badge className="bg-emerald-600 hover:bg-emerald-600">News</Badge>
                                    </div>
                                </div>
                                <CardHeader>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <Calendar className="h-3.5 w-3.5" />
                                        {new Date(item.createdAt).toLocaleDateString("fr-FR", {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric",
                                        })}
                                    </div>
                                    <CardTitle className="text-base line-clamp-2 group-hover:text-emerald-600 transition-colors">{item.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground line-clamp-3">
                                        {item.excerpt || stripHtml(item.content).substring(0, 120) + "..."}
                                    </p>
                                </CardContent>
                                <CardFooter>
                                    <span className="text-sm font-medium text-emerald-600 group-hover:gap-2 inline-flex items-center gap-1 transition-all">
                                        Lire l&apos;article <ArrowRight className="h-3.5 w-3.5" />
                                    </span>
                                </CardFooter>
                            </Card>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
