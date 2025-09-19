export type Env = 'dev' | 'test';

const DOMAINS: Record<Env, string[]> = {
    dev: ['localhost:5173', 'localhost:3000', 'localhost:4200'],
    test:  ['seclogaas-departementzorg.test.ext.vascloud.be']
};

const VARS = {
    dev: {
        apiUrl: 'http://localhost:8080',
        appUrl: 'http://localhost:5173',
        requireHttps: false,
        openIDConfig: {
            issuer: 'http://vasiam.test.paas.vasdc.be/auth/realms/PSS',
            clientId: 'pss_web_educational',
            resource: 'pss_web_educational',
        },
    },
    test: {
        apiUrl: 'http://pss-backend-v4.test.paas.vasdc.be',
        appUrl: 'http://localhost:8080',
        requireHttps: true,
        openIDConfig: {
            issuer: 'http://vasiam.test.paas.vasdc.be/auth/realms/PSS',
            clientId: 'pss_web_educational',
            resource: 'pss_web_educational',
        },
    }
} as const;

export function getConfig() {
    const host = window.location.host;
    const env = (Object.entries(DOMAINS) as [Env, string[]][])
        .find(([, list]) => list.includes(host))?.[0] ?? 'dev';
    return { env, ...(VARS as any)[env] };
}
