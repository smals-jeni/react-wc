import { useEffect } from 'react';
import { useAuth } from 'oidc-react';

export default function SilentRenew() {
    const { userManager } = useAuth();
    useEffect(() => { userManager.signinSilentCallback(); }, [userManager]);
    return <span />;
}
