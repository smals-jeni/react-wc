import { useEffect } from 'react';
import { useAuth } from 'oidc-react';

export default function Callback() {
    const { signInCallback } = useAuth();
    useEffect(() => { signInCallback(); }, [signInCallback]);
    return <p className="m-3">Finalising sign-in…</p>;
}
