import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
    AlertCircle,
    ArrowRight,
    Eye,
    EyeOff,
    GraduationCap
} from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import RoleSelector from "../components/auth/RoleSelector";
import LoginIllustration from "../components/auth/LoginIllustrator";
import DemoAccountPicker from "../components/auth/DemoAccountPicker";
import {
    validateLoginForm,
    validateRegisterForm
} from "../utils/validators";

const CURRENT_YEAR = new Date().getFullYear();

const initialLoginState = { email: "", password: "" };
const initialRegisterState = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student"
};

const Login = () => {
    const [mode, setMode] = useState("login");
    const [loginData, setLoginData] = useState(initialLoginState);
    const [registerData, setRegisterData] = useState(initialRegisterState);
    const [errors, setErrors] = useState({});
    const [formError, setFormError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const { user, isAuthenticated, login, register } = useAuth();
    const navigate = useNavigate();

    if (isAuthenticated && user) {
        return <Navigate to={`/${user.role}`} replace />;
    }

    const switchMode = (nextMode) => {
        setMode(nextMode);
        setErrors({});
        setFormError("");
        setShowPassword(false);
    };

    const clearFieldError = (field) => {
        if (formError) setFormError("");
        if (errors[field]) {
            setErrors((prev) => {
                const updated = { ...prev };
                delete updated[field];
                return updated;
            });
        }
    };

    const handleLoginSubmit = (event) => {
        event.preventDefault();
        setFormError("");

        const validation = validateLoginForm(loginData);
        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        const result = login(loginData.email, loginData.password);
        if (!result.success) {
            setFormError(result.error);
            toast.error(result.error);
            return;
        }

        toast.success(`Welcome back, ${result.user.name}!`);
        navigate(`/${result.user.role}`, { replace: true });
    };

    const handleRegisterSubmit = (event) => {
        event.preventDefault();
        setFormError("");

        const validation = validateRegisterForm(registerData);
        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        const result = register(registerData);
        if (!result.success) {
            setFormError(result.error);
            toast.error(result.error);
            return;
        }

        toast.success(`Account created! Welcome, ${result.user.name}!`);
        navigate(`/${result.user.role}`, { replace: true });
    };

    const handleDemoFill = (account) => {
        setMode("login");
        setErrors({});
        setFormError("");
        setLoginData({
            email: account.email,
            password: account.password
        });
    };

    return (
        <main className="flex min-h-screen bg-white">
            <LoginIllustration />

            <div className="flex w-full items-center justify-center px-6 py-10 sm:px-12 lg:w-1/2">
                <div className="w-full max-w-md">
                    {/* Mobile logo */}
                    <div className="mb-8 flex items-center gap-3 lg:hidden">
                        <div className="rounded-xl bg-indigo-600 p-2.5 text-white">
                            <GraduationCap size={24} />
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-slate-900">
                            Assignly
                        </span>
                    </div>

                    {/* Heading */}
                    <div className="mb-6">
                        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                            Assignly Portal
                        </span>

                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                            {mode === "login" ? "Sign in to your account" : "Create your account"}
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            {mode === "login"
                                ? "Access your courses, assignments, and submission tracker."
                                : "Register as a Student or Professor to get started."}
                        </p>
                    </div>

                    {/* Mode Switcher */}
                    <div
                        role="tablist"
                        aria-label="Authentication mode"
                        className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1"
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={mode === "login"}
                            onClick={() => switchMode("login")}
                            className={`rounded-lg py-2 text-sm font-semibold transition-all ${
                                mode === "login"
                                    ? "bg-white text-indigo-600 shadow-xs"
                                    : "text-slate-600 hover:text-slate-900"
                            }`}
                        >
                            Sign In
                        </button>

                        <button
                            type="button"
                            role="tab"
                            aria-selected={mode === "register"}
                            onClick={() => switchMode("register")}
                            className={`rounded-lg py-2 text-sm font-semibold transition-all ${
                                mode === "register"
                                    ? "bg-white text-indigo-600 shadow-xs"
                                    : "text-slate-600 hover:text-slate-900"
                            }`}
                        >
                            Register
                        </button>
                    </div>

                    {/* Form-level error alert */}
                    {formError && (
                        <div
                            role="alert"
                            className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                            <AlertCircle size={18} className="mt-0.5 shrink-0" />
                            <span>{formError}</span>
                        </div>
                    )}

                    {mode === "login" ? (
                        <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
                            <Input
                                type="email"
                                label="Email Address"
                                placeholder="you@example.com"
                                autoComplete="email"
                                value={loginData.email}
                                onChange={(e) => {
                                    setLoginData((prev) => ({ ...prev, email: e.target.value }));
                                    clearFieldError("email");
                                }}
                                error={errors.email}
                                required
                            />

                            <div className="relative">
                                <Input
                                    type={showPassword ? "text" : "password"}
                                    label="Password"
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    value={loginData.password}
                                    onChange={(e) => {
                                        setLoginData((prev) => ({ ...prev, password: e.target.value }));
                                        clearFieldError("password");
                                    }}
                                    error={errors.password}
                                    className="pr-10"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute right-3 top-9 rounded-md p-1 text-slate-400 hover:text-slate-600"
                                >
                                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                </button>
                            </div>

                            <Button type="submit" size="lg" fullWidth>
                                Sign In to Dashboard
                                <ArrowRight size={18} />
                            </Button>

                            <DemoAccountPicker onSelect={handleDemoFill} />
                        </form>
                    ) : (
                        <form onSubmit={handleRegisterSubmit} noValidate className="space-y-4">
                            <RoleSelector
                                label="Register as"
                                role={registerData.role}
                                onRoleChange={(nextRole) => {
                                    setRegisterData((prev) => ({ ...prev, role: nextRole }));
                                    clearFieldError("role");
                                }}
                            />

                            <Input
                                type="text"
                                label="Full Name"
                                placeholder="e.g., Ananya Sharma"
                                autoComplete="name"
                                value={registerData.name}
                                onChange={(e) => {
                                    setRegisterData((prev) => ({ ...prev, name: e.target.value }));
                                    clearFieldError("name");
                                }}
                                error={errors.name}
                                required
                            />

                            <Input
                                type="email"
                                label="Email Address"
                                placeholder="you@example.com"
                                autoComplete="email"
                                value={registerData.email}
                                onChange={(e) => {
                                    setRegisterData((prev) => ({ ...prev, email: e.target.value }));
                                    clearFieldError("email");
                                }}
                                error={errors.email}
                                required
                            />

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="relative">
                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        label="Password"
                                        placeholder="Min. 6 chars"
                                        autoComplete="new-password"
                                        value={registerData.password}
                                        onChange={(e) => {
                                            setRegisterData((prev) => ({
                                                ...prev,
                                                password: e.target.value
                                            }));
                                            clearFieldError("password");
                                        }}
                                        error={errors.password}
                                        className="pr-10"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                        className="absolute right-3 top-9 rounded-md p-1 text-slate-400 hover:text-slate-600"
                                    >
                                        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                    </button>
                                </div>

                                <Input
                                    type={showPassword ? "text" : "password"}
                                    label="Confirm Password"
                                    placeholder="Re-enter password"
                                    autoComplete="new-password"
                                    value={registerData.confirmPassword}
                                    onChange={(e) => {
                                        setRegisterData((prev) => ({
                                            ...prev,
                                            confirmPassword: e.target.value
                                        }));
                                        clearFieldError("confirmPassword");
                                    }}
                                    error={errors.confirmPassword}
                                    required
                                />
                            </div>

                            <Button type="submit" size="lg" fullWidth>
                                Create Account
                                <ArrowRight size={18} />
                            </Button>
                        </form>
                    )}

                    {/* Footer */}
                    <p className="mt-8 text-center text-xs text-slate-400">
                        &copy; {CURRENT_YEAR} Assignly. Simulated JWT authentication stored locally.
                    </p>
                </div>
            </div>
        </main>
    );
};

export default Login;
