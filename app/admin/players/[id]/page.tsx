import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import PlayerForm from "../player-form";

interface EditPlayerPageProps {
    params: {
        id: string;
    };
}

export default async function EditPlayerPage({ params }: EditPlayerPageProps) {
    const player = await prisma.player.findUnique({
        where: { id: params.id },
    });

    if (!player) {
        notFound();
    }

    return <PlayerForm player={player} />;
}
