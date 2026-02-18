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
        const { title, content, excerpt, image, published } = body;

        const news = await prisma.news.create({
            data: {
                title,
                content,
                excerpt,
                image,
                published,
            },
        });

        return NextResponse.json(news);
    } catch (error) {
        return NextResponse.json({ error: "Error creating news" }, { status: 500 });
    }
}
