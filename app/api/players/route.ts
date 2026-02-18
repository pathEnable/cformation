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
        const { firstName, lastName, position, number, photo, bio, nationality, age } = body;

        const player = await prisma.player.create({
            data: {
                firstName,
                lastName,
                position,
                number: parseInt(number),
                photo,
                bio,
                nationality,
                age: parseInt(age) || null,
            },
        });

        return NextResponse.json(player);
    } catch (error) {
        return NextResponse.json({ error: "Error creating player" }, { status: 500 });
    }
}
