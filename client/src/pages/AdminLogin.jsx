import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { loginSchema } from '@/lib/validators';
import { useLogin } from '@/api/queries';

export default function AdminLogin() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [apiError, setApiError] = useState('');
    const login = useLogin();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError('');

        const result = loginSchema.safeParse(form);
        if (!result.success) {
            const fieldErrors = {};
            result.error.errors.forEach((err) => {
                fieldErrors[err.path[0]] = err.message;
            });
            setErrors(fieldErrors);
            return;
        }

        try {
            const data = await login.mutateAsync(form);
            localStorage.setItem('portfolio_token', data.token);
            navigate('/admin');
        } catch (err) {
            setApiError(err.response?.data?.message || 'Login failed.');
        }
    };

    const inputClasses =
        'w-full rounded-lg border border-border bg-surface-raised px-4 py-3 font-mono text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors';

    return (
        <div className="flex min-h-screen items-center justify-center px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-sm"
            >
                <div className="mb-8 text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                        <Lock size={24} />
                    </div>
                    <h1 className="font-serif text-3xl text-text-primary">Admin Login</h1>
                    <p className="mt-2 font-mono text-xs text-text-muted">
                        Sign in to manage your portfolio content.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <input
                            id="admin-email"
                            name="email"
                            type="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={handleChange}
                            className={inputClasses}
                        />
                        {errors.email && (
                            <p className="mt-1 font-mono text-xs text-error">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <input
                            id="admin-password"
                            name="password"
                            type="password"
                            placeholder="Password"
                            value={form.password}
                            onChange={handleChange}
                            className={inputClasses}
                        />
                        {errors.password && (
                            <p className="mt-1 font-mono text-xs text-error">{errors.password}</p>
                        )}
                    </div>

                    {apiError && (
                        <div className="rounded-lg border border-error/30 bg-error/10 px-4 py-2 font-mono text-xs text-error">
                            {apiError}
                        </div>
                    )}

                    <button
                        id="admin-login-btn"
                        type="submit"
                        disabled={login.isPending}
                        className="w-full rounded-lg accent-gradient py-3 font-mono text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:opacity-60"
                    >
                        {login.isPending ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}
