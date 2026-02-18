import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    console.log("Start seeding...");

    // 1. Create Admin User
    const password = await hash("admin123", 12);
    const admin = await prisma.user.upsert({
        where: { email: "admin@club.com" },
        update: {},
        create: {
            email: "admin@club.com",
            name: "Admin User",
            password,
            role: "ADMIN",
        },
    });
    console.log({ admin });

    // 2. Create Players
    const playersData = [
        { firstName: "Hugo", lastName: "Lloris", position: "GOALKEEPER", number: 1, nationality: "France" },
        { firstName: "Raphaël", lastName: "Varane", position: "DEFENDER", number: 4, nationality: "France" },
        { firstName: "Paul", lastName: "Pogba", position: "MIDFIELDER", number: 6, nationality: "France" },
        { firstName: "Kylian", lastName: "Mbappé", position: "FORWARD", number: 7, nationality: "France" },
        { firstName: "Zinedine", lastName: "Zidane", position: "COACH", number: 0, nationality: "France" },
    ];

    for (const p of playersData) {
        const existingPlayer = await prisma.player.findFirst({
            where: { number: p.number },
        });

        if (!existingPlayer) {
            const player = await prisma.player.create({
                data: p,
            });
            console.log(`Created player with id: ${player.id}`);
        } else {
            console.log(`Player with number ${p.number} already exists.`);
        }
    }

    // 3. Create Matches
    const matchesData = [
        {
            opponent: "FC Rival",
            date: new Date(new Date().setDate(new Date().getDate() + 7)), // 1 week from now
            location: "Stade Municipal",
            competition: "Ligue 1",
            isHome: true,
            status: "upcoming",
        },
        {
            opponent: "Olympique",
            date: new Date(new Date().setDate(new Date().getDate() - 7)), // 1 week ago
            location: "Stade Olympique",
            competition: "Ligue 1",
            isHome: false,
            scoreHome: 1,
            scoreAway: 2,
            status: "finished",
        },
    ];

    for (const m of matchesData) {
        await prisma.match.create({
            data: m,
        });
    }
    console.log("Matches seeded");

    // 4. Create News
    const newsData = [
        {
            title: "Bienvenue sur le nouveau site !",
            excerpt: "Découvrez toutes les fonctionnalités de notre nouvelle plateforme.",
            content: "Nous sommes ravis de vous présenter le nouveau site officiel du club. Vous y retrouverez toutes les actualités, les résultats des matchs, l'effectif complet et bien plus encore.",
            published: true,
            image: "https://images.unsplash.com/photo-1522778119026-d647f0565c6a?auto=format&fit=crop&q=80&w=1000",
        },
        {
            title: "Victoire éclatante ce week-end",
            excerpt: "L'équipe s'est imposée 2-1 face à nos rivaux historiques.",
            content: "Dans un match sous haute tension, nos joueurs ont su faire la différence grâce à un esprit d'équipe exemplaire...",
            published: true,
            image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&q=80&w=1000",
        },
    ];

    for (const n of newsData) {
        await prisma.news.create({
            data: n,
        });
    }
    console.log("News seeded");

    // 5. Create Sponsors
    const sponsorsData = [
        { name: "Equipment Pro", tier: "gold", website: "https://example.com" },
        { name: "City Bank", tier: "silver", website: "https://example.com" },
        { name: "Local Bakery", tier: "bronze", website: "https://example.com" },
    ];

    for (const s of sponsorsData) {
        await prisma.sponsor.create({
            data: s,
        });
    }
    console.log("Sponsors seeded");

    console.log("Seeding finished.");
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
