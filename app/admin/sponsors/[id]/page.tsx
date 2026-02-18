import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import SponsorForm from "../sponsor-form";

interface EditSponsorPageProps {
    params: {
        id: string;
    };
}

export default async function EditSponsorPage({ params }: EditSponsorPageProps) {
    const sponsor = await prisma.sponsor.findUnique({
        where: { id: params.id },
    });

    if (!sponsor) {
        notFound();
    }

    return <SponsorForm sponsor={sponsor} />;
}
