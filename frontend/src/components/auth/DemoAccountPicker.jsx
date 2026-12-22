import { Sparkles } from "lucide-react";

const demoAccounts = [
    {
        label: "Prof. Sharma",
        role: "Professor",
        email: "sharma@example.com",
        password: "password123"
    },
    {
        label: "Prof. Singh",
        role: "Professor",
        email: "singh@example.com",
        password: "password123"
    },
    {
        label: "Arvind (Group Leader)",
        role: "Student",
        email: "arvind@example.com",
        password: "password123"
    },
    {
        label: "Rahul (Group Member)",
        role: "Student",
        email: "rahul@example.com",
        password: "password123"
    },
    {
        label: "Sneha (No CS301 Group)",
        role: "Student",
        email: "sneha@example.com",
        password: "password123"
    }
];

const DemoAccountPicker = ({ onSelect }) => {
    return (
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-slate-700">
                <Sparkles size={14} className="text-indigo-600" />
                Quick Fill Demo Accounts (Password: <code className="rounded bg-white px-1.5 py-0.5 text-indigo-700">password123</code>)
            </div>

            <div className="flex flex-wrap gap-2">
                {demoAccounts.map((account) => (
                    <button
                        key={account.email}
                        type="button"
                        onClick={() => onSelect(account)}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                    >
                        {account.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default DemoAccountPicker;
