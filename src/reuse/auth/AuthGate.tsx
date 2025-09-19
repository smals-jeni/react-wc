import { PropsWithChildren, useEffect, useRef } from 'react';
import { useAuth } from 'oidc-react';

export default function AuthGate({ children }: PropsWithChildren) {
    const auth = useAuth();
    const loginStarted = useRef(false);

    useEffect(() => {
        if (auth.isLoading) return;
        if (auth.userData && !auth.userData.expired) return;
        if (loginStarted.current) return;

        (async () => {
            loginStarted.current = true;
            try {
                await auth.userManager.signinSilent();
            } catch {
                await auth.signIn({ state: '/' });       // one interactive hop
            } finally {
                loginStarted.current = false;
            }
        })();
    }, [auth.isLoading, auth.userData, auth]);

    if (auth.isLoading || !auth.userData) return <p className="m-3">Signing you in…</p>;
    return <>{children}</>;
}
