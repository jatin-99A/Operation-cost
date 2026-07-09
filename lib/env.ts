function requireEnv(key: string) {
    const value = process.env[key];
    if (!value) {
        throw new Error(`Missing environment variable: ${key}`);
    }
    return value;
}

const env = {
    DATABASE_URL: requireEnv('DATABASE_URL'),
    COMPANY_PHONE_NUMBER: requireEnv('COMPANY_PHONE_NUMBER'),
    COMPANY_MAIL: requireEnv('COMPANY_MAIL'),
} as const;

export default env;