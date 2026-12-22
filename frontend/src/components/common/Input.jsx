import { useId } from "react";

const Input = ({
    label,
    error,
    helperText,
    as = "input",
    required = false,
    id,
    className = "",
    ...props
}) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    const Component = as === "textarea" ? "textarea" : "input";

    const describedBy = error
        ? errorId
        : helperText
          ? helperId
          : undefined;

    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={inputId}
                    className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                    {label}
                    {required && (
                        <span className="ml-1 text-red-600" aria-hidden="true">
                            *
                        </span>
                    )}
                </label>
            )}

            <Component
                id={inputId}
                aria-invalid={Boolean(error)}
                aria-describedby={describedBy}
                required={required}
                className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all ${
                    error
                        ? "border-red-500 focus:border-red-600 focus:ring-4 focus:ring-red-100"
                        : "border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100"
                } ${as === "textarea" ? "resize-y min-h-24" : ""} ${className}`}
                {...props}
            />

            {error ? (
                <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                    {error}
                </p>
            ) : helperText ? (
                <p id={helperId} className="mt-1.5 text-xs text-slate-500">
                    {helperText}
                </p>
            ) : null}
        </div>
    );
};

export default Input;
