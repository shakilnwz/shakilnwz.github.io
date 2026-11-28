import { z } from 'zod';

const EnvSchema = z.object({
    NEXT_PUBLIC_SITE_URL: z
        .string()
        .url()
        .default('https://shakilnwz.pages.dev'),
});

type AppEnv = Readonly<z.infer<typeof EnvSchema>>;

function parseEnv(raw: Record<string, string | undefined>): AppEnv {
    const parsed = EnvSchema.safeParse({
        NEXT_PUBLIC_SITE_URL: raw.NEXT_PUBLIC_SITE_URL || undefined,
    });

    if (!parsed.success) {
        throw new Error(
            `Invalid environment configuration: ${parsed.error.message}`
        );
    }

    return Object.freeze(parsed.data);
}

export const env = parseEnv({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});
