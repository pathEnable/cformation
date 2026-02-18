import { prisma } from "@/lib/prisma";
import { Calendar, MapPin, Trophy, Clock, AlertCircle } from "lucide-react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function MatchesPage() {
    const matches = await prisma.match.findMany({
        orderBy: { date: "desc" },
    });

    const upcoming = matches.filter((m) => new Date(m.date) >= new Date());
    const past = matches.filter((m) => new Date(m.date) < new Date());

    return (
        <div className="mx-auto max-w-6xl px-4 py-12">
            <div className="mb-10">
                <h1 className="font-heading text-3xl font-bold">Matchs</h1>
                <p className="text-muted-foreground mt-1">
                    Calendrier et résultats de la saison.
                </p>
            </div>

            {matches.length === 0 ? (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16">
                        <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-semibold mb-1">Aucun match programmé</h3>
                        <p className="text-sm text-muted-foreground">
                            Le calendrier sera bientôt disponible.
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-10">
                    {/* Upcoming */}
                    {upcoming.length > 0 && (
                        <div>
                            <h2 className="font-heading text-xl font-semibold mb-4 flex items-center gap-2">
                                <Clock className="h-5 w-5 text-primary" />
                                À venir
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {upcoming.map((match) => (
                                    <Card key={match.id}>
                                        <CardHeader className="pb-2">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                    <Calendar className="h-3.5 w-3.5" />
                                                    {new Date(match.date).toLocaleDateString("fr-FR", {
                                                        day: "numeric",
                                                        month: "long",
                                                        year: "numeric",
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    })}
                                                </div>
                                                <Badge variant="outline">À venir</Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <CardTitle className="text-lg mb-2">
                                                {match.isHome ? "FC Club" : match.opponent}{" "}
                                                <span className="text-muted-foreground font-normal">vs</span>{" "}
                                                {match.isHome ? match.opponent : "FC Club"}
                                            </CardTitle>
                                            {match.location && (
                                                <p className="text-sm text-muted-foreground flex items-center gap-1">
                                                    <MapPin className="h-3.5 w-3.5" />
                                                    {match.location}
                                                </p>
                                            )}
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Past */}
                    {past.length > 0 && (
                        <div>
                            <h2 className="font-heading text-xl font-semibold mb-4 flex items-center gap-2">
                                <Trophy className="h-5 w-5 text-primary" />
                                Résultats
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {past.map((match) => (
                                    <Card key={match.id}>
                                        <CardHeader className="pb-2">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                    <Calendar className="h-3.5 w-3.5" />
                                                    {new Date(match.date).toLocaleDateString("fr-FR", {
                                                        day: "numeric",
                                                        month: "long",
                                                        year: "numeric",
                                                    })}
                                                </div>
                                                {match.scoreHome !== null && match.scoreAway !== null && (
                                                    <Badge>
                                                        {match.scoreHome} - {match.scoreAway}
                                                    </Badge>
                                                )}
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <CardTitle className="text-lg mb-2">
                                                {match.isHome ? "FC Club" : match.opponent}{" "}
                                                <span className="text-muted-foreground font-normal">vs</span>{" "}
                                                {match.isHome ? match.opponent : "FC Club"}
                                            </CardTitle>
                                            {match.location && (
                                                <p className="text-sm text-muted-foreground flex items-center gap-1">
                                                    <MapPin className="h-3.5 w-3.5" />
                                                    {match.location}
                                                </p>
                                            )}
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
