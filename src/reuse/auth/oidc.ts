import type { AuthProviderProps } from 'oidc-react';
import { getConfig } from '../../env.conf';

export function buildOidcConfig(): AuthProviderProps {
    const config = getConfig();
    return {
        authority: config.openIDConfig.issuer,
        clientId: config.openIDConfig.clientId,
        redirectUri: `${config.appUrl}/auth/callback`,
        silentRedirectUri: `${config.appUrl}/auth/silent-renew`,   // ← add this
        postLogoutRedirectUri: `${config.appUrl}/`,
        scope: 'openid profile email offline_access',
        responseType: 'code',
        automaticSilentRenew: true,

        // you want to land on the base URL after sign-in
        onBeforeSignIn: () => '/',                                   // optional, safe default
        onSignIn: () => { window.history.replaceState(null, '', '/'); },

        extraQueryParams: config.openIDConfig.resource
            ? { resource: config.openIDConfig.resource }
            : undefined,
    };
}
