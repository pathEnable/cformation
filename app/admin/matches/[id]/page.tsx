import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import MatchForm from "../match-form";

interface EditMatchPageProps {
    params: {
        id: string;
    };
}

export default async function EditMatchPage({ params }: EditMatchPageProps) {
    const match = await prisma.match.findUnique({
        where: { id: params.id },
    });

    if (!match) {
        notFound();
    }

    return <MatchForm match={match} />;
}
