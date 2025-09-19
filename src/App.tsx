import { useEffect, useRef, useState } from 'react';
import { supportResponse } from './assets/variables';
import { useAuth } from 'oidc-react';
import Header from './components/header/Header';
import 'bootstrap/dist/css/bootstrap.min.css';
import {Lang} from './reuse/model/language';

export default function App() {
  const auth = useAuth();
  // Start with a supported, UPPER-CASE value:
  const [language, setLanguage] = useState<Lang>('FR');
  const elRef = useRef<HTMLElementTagNameMap['pss-amb-recommendation'] | null>(null);
  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    el.language = language;

    el.configName = 'dev';
    el.services = {
      getAccessToken: async () => {
        if (!auth.userData) {
          await auth.signIn({ state: window.location.pathname + window.location.search });
          return '';
        }
        if (auth.userData.expired) {
          try {
            await auth.userManager.signinSilent();
          } catch {
            await auth.signIn({ state: window.location.pathname + window.location.search });
            return '';
          }
        }
        return auth.userData?.access_token ?? '';
      },
      registerRefreshCallback: (callback: (newToken: string) => void) => {
        const offExpiring = auth.userManager.events.addAccessTokenExpiring(async () => {
          try {
            await auth.userManager.signinSilent();
            callback(auth.userData?.access_token ?? '');
          } catch {
            console.error('silent renew failed');
          }
        });
        return () => offExpiring?.();
      },
      cacheDataStorage: { get: {}, set: {}, remove: {} },
    };

    el.supportResponse = supportResponse;
  }, [language, auth, supportResponse]);

  if (auth.isLoading) return <p className="m-3">Loading auth…</p>;
  if (!auth.userData) return <p className="m-3">Signing you in…</p>;

  return (
      <div className="container mt-4">
        <Header
            language={language}
            setLanguage={(v: string) => setLanguage(v.toUpperCase() as Lang)}
        />
        <div className="border rounded p-3 mt-3">
          <pss-amb-recommendation ref={elRef} language={language} />
        </div>
      </div>
  );
}
