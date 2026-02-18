import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { opponent, date, location, competition, isHome, scoreHome, scoreAway, status } = body;

        const match = await prisma.match.create({
            data: {
                opponent,
                date: new Date(date),
                location,
                competition,
                isHome,
                scoreHome: scoreHome ? parseInt(scoreHome) : null,
                scoreAway: scoreAway ? parseInt(scoreAway) : null,
                status,
            },
        });

        return NextResponse.json(match);
    } catch (error) {
        return NextResponse.json({ error: "Error creating match" }, { status: 500 });
    }
}
