import { defineConfig } from '@prisma/config';

export default defineConfig({
    datasource: {
        url: process.env.DATABASE_URL,
    },
});
// Note: Assurez-vous que DATABASE_URL est définie dans votre environnement ou votre fichier .env
