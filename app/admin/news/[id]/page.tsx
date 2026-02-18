import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import NewsForm from "../news-form";

interface EditNewsPageProps {
    params: {
        id: string;
    };
}

export default async function EditNewsPage({ params }: EditNewsPageProps) {
    const news = await prisma.news.findUnique({
        where: { id: params.id },
    });

    if (!news) {
        notFound();
    }

    return <NewsForm news={news} />;
}
