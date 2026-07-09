import { defineConfig } from 'drizzle-kit';
import env from './lib/env';

export default defineConfig({
    out: './drizzle',
    schema: './server/db/schemas/index.ts',
    dialect: 'postgresql',
    dbCredentials: {
        url: env.DATABASE_URL,
    },
});
