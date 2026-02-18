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
        const { name, logo, website, tier } = body;

        const sponsor = await prisma.sponsor.create({
            data: {
                name,
                logo,
                website,
                tier,
            },
        });

        return NextResponse.json(sponsor);
    } catch (error) {
        return NextResponse.json({ error: "Error creating sponsor" }, { status: 500 });
    }
}
