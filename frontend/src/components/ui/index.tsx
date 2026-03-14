import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    loading?: boolean;
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}

const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    danger: 'btn-danger',
    ghost: 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-3 py-2 rounded-lg transition-all duration-150',
};

const sizeClasses = {
    sm: 'text-xs px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-base px-6 py-3',
};

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    loading = false,
    size = 'md',
    children,
    className = '',
    disabled,
    ...props
}) => {
    return (
        <button
            className={`${variantClasses[variant]} ${sizeClasses[size]} flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
            disabled={disabled || loading}
            {...props}
        >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {children}
        </button>
    );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', id, ...props }) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
        <div className="space-y-1.5">
            {label && <label htmlFor={inputId} className="label">{label}</label>}
            <input
                id={inputId}
                className={`input-field ${error ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''} ${className}`}
                {...props}
            />
            {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
    );
};

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    options: { value: string | number; label: string }[];
}

export const Select: React.FC<SelectProps> = ({ label, error, options, className = '', id, ...props }) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
        <div className="space-y-1.5">
            {label && <label htmlFor={selectId} className="label">{label}</label>}
            <select
                id={selectId}
                className={`input-field ${error ? 'border-red-400' : ''} ${className}`}
                {...props}
            >
                <option value="">Seleccione...</option>
                {options.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                ))}
            </select>
            {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
    );
};

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    size?: 'sm' | 'md' | 'lg';
}

export const Modal: React.FC<ModalProps> = ({ open, onClose, title, children, size = 'md' }) => {
    if (!open) return null;
    const sizeW = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' };
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
            <div className={`relative bg-white rounded-2xl shadow-2xl w-full ${sizeW[size]} animate-slide-up max-h-[90vh] overflow-y-auto`}>
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 w-8 h-8 flex items-center justify-center rounded-full transition-all"
                    >
                        ✕
                    </button>
                </div>
                <div className="p-6">{children}</div>
            </div>
        </div>
    );
};

interface BadgeProps {
    status: string;
}
export const Badge: React.FC<BadgeProps> = ({ status }) => {
    const s = status?.toLowerCase();
    if (s === 'activo' || s === 'active') return <span className="badge-active">Activo</span>;
    if (s === 'inactivo' || s === 'inactive') return <span className="badge-inactive">Inactivo</span>;
    return <span className="badge-warning">{status}</span>;
};

export const Spinner: React.FC<{ className?: string }> = ({ className = '' }) => (
    <div className={`flex items-center justify-center py-12 ${className}`}>
        <Loader2 className="w-8 h-8 animate-spin text-sena-green" />
    </div>
);

export const EmptyState: React.FC<{ message?: string; icon?: React.ReactNode }> = ({
    message = 'No hay datos disponibles',
    icon,
}) => (
    <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        {icon && <div className="mb-3">{icon}</div>}
        <p className="text-sm">{message}</p>
    </div>
);

interface AlertProps {
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    onClose?: () => void;
}
export const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
    const styles = {
        success: 'bg-green-50 border-green-200 text-green-700',
        error: 'bg-red-50 border-red-200 text-red-700',
        warning: 'bg-yellow-50 border-yellow-200 text-yellow-700',
        info: 'bg-blue-50 border-blue-200 text-blue-700',
    };
    return (
        <div className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-sm animate-fade-in ${styles[type]}`}>
            <span className="flex-1">{message}</span>
            {onClose && (
                <button onClick={onClose} className="opacity-70 hover:opacity-100 transition-opacity">✕</button>
            )}
        </div>
    );
};
