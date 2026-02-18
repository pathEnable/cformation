import { prisma } from "@/lib/prisma";
import { User, Shield } from "lucide-react";
import Image from "next/image";
import {
    Card,
    CardContent,
    CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

const positions: Record<string, string> = {
    GOALKEEPER: "Gardien",
    DEFENDER: "Défenseur",
    MIDFIELDER: "Milieu",
    FORWARD: "Attaquant",
    COACH: "Entraîneur",
};

export default async function TeamPage() {
    const players = await prisma.player.findMany({
        orderBy: { number: "asc" },
    });

    return (
        <div className="mx-auto max-w-6xl px-4 py-12">
            <div className="mb-10">
                <h1 className="font-heading text-3xl font-bold">Notre Équipe</h1>
                <p className="text-muted-foreground mt-1 max-w-2xl">
                    Découvrez les talents qui portent haut les couleurs du club cette
                    saison.
                </p>
            </div>

            {players.length === 0 ? (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16">
                        <Shield className="h-12 w-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-semibold mb-1">
                            Effectif en cours de constitution
                        </h3>
                        <p className="text-sm text-muted-foreground">
                            Les joueurs seront bientôt ajoutés.
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {players.map((player) => (
                        <Card key={player.id} className="overflow-hidden">
                            <div className="relative aspect-[3/4] bg-muted">
                                {player.photo ? (
                                    <Image
                                        src={player.photo}
                                        alt={`${player.firstName} ${player.lastName}`}
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <User className="h-16 w-16 text-muted-foreground/30" />
                                    </div>
                                )}
                                <div className="absolute top-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold shadow">
                                    {player.number}
                                </div>
                            </div>
                            <CardHeader className="text-center pb-4">
                                <h3 className="font-semibold text-lg">
                                    {player.firstName}{" "}
                                    <span className="uppercase">{player.lastName}</span>
                                </h3>
                                <Badge variant="secondary" className="mx-auto mt-1.5">
                                    {positions[player.position] || player.position}
                                </Badge>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
