import { GraduationCap, Presentation, CheckCircle2 } from "lucide-react";

const roles = [
    {
        id: "student",
        title: "Student",
        description: "Join courses, groups & submit",
        icon: GraduationCap
    },
    {
        id: "admin",
        title: "Professor",
        description: "Manage courses & track work",
        icon: Presentation
    }
];

const RoleSelector = ({ role, onRoleChange, label = "Select Role" }) => {
    return (
        <div>
            <span className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </span>

            <div className="grid grid-cols-2 gap-3">
                {roles.map((item) => {
                    const Icon = item.icon;
                    const isSelected = role === item.id;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => onRoleChange(item.id)}
                            className={`relative flex flex-col items-start rounded-xl border-2 p-3.5 text-left transition-all duration-150 ${
                                isSelected
                                    ? "border-indigo-600 bg-indigo-50/70"
                                    : "border-slate-200 bg-white hover:border-indigo-300"
                            }`}
                        >
                            {isSelected && (
                                <CheckCircle2
                                    size={17}
                                    className="absolute right-3 top-3 text-indigo-600"
                                />
                            )}

                            <div
                                className={`mb-2.5 rounded-lg p-2 ${
                                    isSelected
                                        ? "bg-indigo-100 text-indigo-600"
                                        : "bg-slate-100 text-slate-500"
                                }`}
                            >
                                <Icon size={20} />
                            </div>

                            <span className="text-sm font-semibold text-slate-900">
                                {item.title}
                            </span>

                            <span className="mt-0.5 text-xs text-slate-500">
                                {item.description}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default RoleSelector;
