import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { stripHtml } from "@/lib/utils";
import {
  Trophy,
  ArrowRight,
  Newspaper,
  MapPin,
  Target,
  Calendar,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import HeroSection from "@/components/hero-section";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const recentNews = await prisma.news.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    take: 3,
  });
  return (
    <div className="flex flex-col" style={{ backgroundColor: '#f0fdf4' }}>
      {/* ── Hero ── */}
      <HeroSection />

      {/* ── Stats ── */}
      <section style={{ backgroundColor: '#d1fae5' }}>
        <div className="mx-auto grid max-w-4xl grid-cols-2 md:grid-cols-4 divide-x text-center">
          {[
            { label: "Joueurs", value: "25+", icon: Users },
            { label: "Matchs joués", value: "38", icon: Calendar },
            { label: "Buts marqués", value: "64", icon: Target },
            { label: "Trophées", value: "12", icon: Trophy },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 py-8 px-4">
              <stat.icon className="h-5 w-5 text-primary mb-1" />
              <span className="text-2xl font-bold font-heading">{stat.value}</span>
              <span className="text-xs text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Prochains Matchs ── */}
      <section className="w-full py-16" style={{ backgroundColor: '#f0fdf4' }}>
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-heading text-2xl font-bold">Prochains Matchs</h2>
              <p className="text-muted-foreground text-sm mt-1">
                Ne manquez aucune rencontre cette saison.
              </p>
            </div>
            <Link href="/matches">
              <Button variant="outline" size="sm" className="gap-1.5">
                Voir tout <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                home: "FC Club",
                away: "AS Rivaux",
                date: "15 Fév 2026 — 15h00",
                lieu: "Stade Municipal",
              },
              {
                home: "Olympique Ville",
                away: "FC Club",
                date: "22 Fév 2026 — 18h00",
                lieu: "Stade Olympique",
              },
              {
                home: "FC Club",
                away: "SC Étoile",
                date: "1 Mar 2026 — 15h00",
                lieu: "Stade Municipal",
              },
            ].map((match, i) => (
              <Card key={i}>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs">
                    <Calendar className="h-3.5 w-3.5" />
                    {match.date}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-semibold font-heading">
                    {match.home}{" "}
                    <span className="text-muted-foreground font-normal">vs</span>{" "}
                    {match.away}
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {match.lieu}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Actualités ── */}
      <section className="w-full py-16" style={{ backgroundColor: '#d1fae5' }}>
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-heading text-2xl font-bold">Dernières Actualités</h2>
              <p className="text-muted-foreground text-sm mt-1">
                Restez informé de la vie du club.
              </p>
            </div>
            <Link href="/news">
              <Button variant="outline" size="sm" className="gap-1.5">
                Voir tout <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          {recentNews.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Newspaper className="h-12 w-12 text-muted-foreground/40 mb-4" />
                <h3 className="text-lg font-semibold mb-1">Aucune actualité pour le moment</h3>
                <p className="text-sm text-muted-foreground">
                  Revenez bientôt pour les dernières nouvelles du club.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentNews.map((article) => (
                <Link key={article.id} href={`/news/${article.id}`}>
                  <Card className="group overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full">
                    <div className="relative aspect-video bg-slate-100">
                      {article.image ? (
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Newspaper className="h-12 w-12 text-slate-300" />
                        </div>
                      )}
                    </div>
                    <CardHeader>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(article.createdAt).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </div>
                      <CardTitle className="text-base group-hover:text-emerald-600 transition-colors line-clamp-2">
                        {article.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {article.excerpt || stripHtml(article.content).substring(0, 120) + "..."}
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
      </section>

      {/* ── CTA ── */}
      <section className="w-full py-16 text-center" style={{ backgroundColor: '#f0fdf4' }}>
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-heading text-2xl font-bold mb-3">
            Rejoignez le FC Club
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-6">
            Inscrivez-vous pour recevoir les dernières actualités, résultats et
            événements du club.
          </p>
          <div className="flex justify-center gap-3">
            <Link href="/register">
              <Button size="lg" className="gap-2">
                S&apos;inscrire <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="gap-2">
                Nous contacter
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
