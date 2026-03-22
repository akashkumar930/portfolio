import axios from 'axios';

function resolveApiBaseUrl() {
    const raw = import.meta.env.VITE_API_URL?.trim();
    if (!raw) {
        if (import.meta.env.PROD) {
            console.warn(
                '[API] Missing VITE_API_URL in production. Falling back to relative /api. Set VITE_API_URL in your frontend deployment environment variables.'
            );
        }
        return '/api';
    }

    const normalized = raw.replace(/\/+$/, '');
    return normalized.endsWith('/api') ? normalized : `${normalized}/api`;
}

const API = axios.create({
    baseURL: resolveApiBaseUrl(),
    headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request if available
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('portfolio_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Global response error handler
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('portfolio_token');
        }
        return Promise.reject(error);
    }
);

export default API;
