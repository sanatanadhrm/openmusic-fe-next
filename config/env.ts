import { z } from 'zod';

const Schemas = z.object({
    API_URL: z.string().min(1, "API_URL tidak boleh kosong"),
});

const createEnv = () => {
    const envVars = {
        API_URL: process.env.NEXT_PUBLIC_API_URL,
    };

    let parsedEnv = Schemas.safeParse(envVars);
    if (!parsedEnv.success) {
        let formattedErrors = parsedEnv.error.issues
            .map((e) => `- ${e.path.join('.')}: ${e.message}`).join('\n');

        throw new Error(`Invalid env provided. The following variables are missing or invalid:\n${formattedErrors}`);
    }
    return parsedEnv.data;
}

export const env = createEnv();

export const getStorageUrl = (path: string): string => {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    const base = env.API_URL.replace(/\/api\/?$/, '');
    return `${base}/${path}`;
};