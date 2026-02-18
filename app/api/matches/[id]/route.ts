import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { opponent, date, location, competition, isHome, scoreHome, scoreAway, status } = body;

        const match = await prisma.match.update({
            where: { id: params.id },
            data: {
                opponent,
                date: new Date(date),
                location,
                competition,
                isHome,
                scoreHome: scoreHome === "" ? null : parseInt(scoreHome),
                scoreAway: scoreAway === "" ? null : parseInt(scoreAway),
                status,
            },
        });

        return NextResponse.json(match);
    } catch (error) {
        return NextResponse.json({ error: "Error updating match" }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        await prisma.match.delete({
            where: { id: params.id },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: "Error deleting match" }, { status: 500 });
    }
}
