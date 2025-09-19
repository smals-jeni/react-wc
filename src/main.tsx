import 'zone.js';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { AuthProvider } from 'oidc-react';
import {buildOidcConfig} from './reuse/auth/oidc';

import '@smals/nihdi-pss-web-components/pss-amb-recommendation';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './index.css';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <AuthProvider {...buildOidcConfig()}>
            <App />
        </AuthProvider>
    </React.StrictMode>
);