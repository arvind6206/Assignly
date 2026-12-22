import { Loader2 } from "lucide-react";

const variantStyles = {
    primary:
        "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-600/20 focus-visible:outline-indigo-600 disabled:bg-indigo-300 disabled:shadow-none",
    secondary:
        "bg-slate-100 text-slate-800 hover:bg-slate-200 focus-visible:outline-slate-500 disabled:bg-slate-100 disabled:text-slate-400",
    outline:
        "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 focus-visible:outline-indigo-600 disabled:text-slate-400 disabled:bg-slate-50",
    danger:
        "bg-red-600 text-white hover:bg-red-700 shadow-sm shadow-red-600/20 focus-visible:outline-red-600 disabled:bg-red-300 disabled:shadow-none",
    success:
        "bg-green-600 text-white hover:bg-green-700 shadow-sm shadow-green-600/20 focus-visible:outline-green-600 disabled:bg-green-300 disabled:shadow-none",
    ghost:
        "bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-slate-500 disabled:text-slate-400"
};

const sizeStyles = {
    sm: "px-3 py-2 text-xs rounded-lg gap-1.5",
    md: "px-4 py-2.5 text-sm rounded-xl gap-2",
    lg: "px-5 py-3.5 text-sm rounded-xl gap-2"
};

const Button = ({
    children,
    type = "button",
    variant = "primary",
    size = "md",
    fullWidth = false,
    loading = false,
    disabled = false,
    className = "",
    ...props
}) => {
    const isDisabled = disabled || loading;

    return (
        <button
            type={type}
            disabled={isDisabled}
            className={`inline-flex items-center justify-center font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                variantStyles[variant] || variantStyles.primary
            } ${sizeStyles[size] || sizeStyles.md} ${
                fullWidth ? "w-full" : ""
            } ${className}`}
            {...props}
        >
            {loading && <Loader2 size={16} className="animate-spin shrink-0" />}
            {children}
        </button>
    );
};

export default Button;
