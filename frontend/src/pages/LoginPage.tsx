import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Clock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button, Alert } from '../components/ui';

const LoginPage: React.FC = () => {
    const { login, isAuthenticated } = useAuth();
    const [form, setForm] = useState({ username: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    if (isAuthenticated) return <Navigate to="/" replace />;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.username.trim() || !form.password.trim()) {
            setError('Por favor completa todos los campos');
            return;
        }
        setLoading(true);
        setError('');
        const result = await login(form.username, form.password);
        if (!result.success) {
            setError(result.message || 'Credenciales incorrectas');
        }
        setLoading(false);
    };

    const fillDemo = (role: string) => {
        const creds: Record<string, { username: string; password: string }> = {
            admin: { username: 'admin', password: 'admin123' },
            coordinador: { username: 'coordinador', password: 'admin123' },
            instructor: { username: 'instructor1', password: 'admin123' },
            aprendiz: { username: 'aprendiz1', password: 'admin123' },
        };
        setForm(creds[role]);
    };

    return (
        <div className="min-h-screen flex">
            {/* Left panel */}
            <div className="hidden lg:flex w-2/5 bg-gradient-to-br from-sena-green to-sena-green-dark text-white flex-col justify-between p-12">
                <div>
                    <div className="flex items-center gap-3 mb-10">
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                            <Clock className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold leading-tight">ChronoGest</h1>
                            <p className="text-sm text-white/80">Sistema SENA</p>
                        </div>
                    </div>
                    <h2 className="text-3xl font-bold mb-4 leading-snug">
                        Gestión inteligente de horarios académicos
                    </h2>
                    <p className="text-white/80 text-lg leading-relaxed">
                        Organiza y controla los horarios de instructores y aprendices del Centro de Formación Yamboro, Pitalito.
                    </p>
                </div>

                <div className="space-y-4">
                    {[
                        { icon: '📅', text: 'Horarios por curso y ambiente' },
                        { icon: '👨‍🏫', text: 'Asignación de instructores' },
                        { icon: '🎓', text: 'Vista personalizada por rol' },
                    ].map((f) => (
                        <div key={f.text} className="flex items-center gap-3 text-white/90">
                            <span className="text-xl">{f.icon}</span>
                            <span className="text-sm font-medium">{f.text}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right panel */}
            <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
                <div className="w-full max-w-md">
                    {/* Mobile logo */}
                    <div className="flex items-center gap-3 mb-8 lg:hidden">
                        <div className="w-10 h-10 bg-sena-green rounded-xl flex items-center justify-center">
                            <Clock className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-xl font-bold text-gray-900">ChronoGest SENA</h1>
                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-1">Bienvenido</h2>
                        <p className="text-gray-500 text-sm mb-8">Inicia sesión para continuar</p>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="label" htmlFor="username">Usuario</label>
                                <input
                                    id="username"
                                    type="text"
                                    className="input-field"
                                    placeholder="Ingresa tu usuario"
                                    value={form.username}
                                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                                    autoComplete="username"
                                />
                            </div>

                            <div>
                                <label className="label" htmlFor="password">Contraseña</label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        className="input-field pr-10"
                                        placeholder="••••••••"
                                        value={form.password}
                                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                                        autoComplete="current-password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>

                            {error && <Alert type="error" message={error} onClose={() => setError('')} />}

                            <Button
                                type="submit"
                                loading={loading}
                                className="w-full py-3"
                                size="lg"
                            >
                                Iniciar sesión
                            </Button>
                        </form>

                        {/* Demo credentials */}
                        <div className="mt-6 pt-6 border-t border-gray-100">
                            <p className="text-xs text-gray-500 mb-3 text-center font-medium uppercase tracking-wide">Cuentas de prueba</p>
                            <div className="grid grid-cols-3 gap-2">
                                {['admin', 'coordinador', 'instructor', 'aprendiz'].map((role) => (
                                    <button
                                        key={role}
                                        type="button"
                                        onClick={() => fillDemo(role)}
                                        className="text-[11px] py-1.5 px-1 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-sena-green text-gray-600 hover:text-sena-green transition-all capitalize font-medium"
                                    >
                                        {role}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <p className="text-center text-xs text-gray-400 mt-6">
                        ADSO 3063290 — Centro Yamboro, Pitalito · Huila
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
