import axios from 'axios';
import {getConfig} from '../../env.conf';

export function createApi(accessToken?: string) {
    const api = axios.create({ baseURL: getConfig().apiUrl });
    api.interceptors.request.use((cfg) => {
        if (accessToken) cfg.headers.Authorization = `Bearer ${accessToken}`;
        return cfg;
    });
    return api;
}
