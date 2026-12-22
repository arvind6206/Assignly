import { GraduationCap, Presentation, CheckCircle2 } from "lucide-react";

const roles = [
    {
        id: "student",
        title: "Student",
        description: "Learn & submit",
        icon: GraduationCap
    },
    {
        id: "admin",
        title: "Professor",
        description: "Manage & track",
        icon: Presentation
    }
];

const RoleSelector = ({ role, onRoleChange }) => {
    return (
        <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
                I am a
            </label>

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
                            className={`relative flex flex-col items-start
                                rounded-xl border-2 p-4 text-left
                                transition-all duration-200
                                ${
                                    isSelected
                                        ? "border-indigo-600 bg-indigo-50"
                                        : "border-slate-200 bg-white hover:border-indigo-300"
                                }`}
                        >
                            {isSelected && (
                                <CheckCircle2
                                    size={18}
                                    className="absolute right-3 top-3 text-indigo-600"
                                />
                            )}

                            <div className={`rounded-lg p-2.5 mb-3 ${
                                isSelected
                                    ? "bg-indigo-100 text-indigo-600"
                                    : "bg-slate-100 text-slate-500"
                            }`}>
                                <Icon size={24} />
                            </div>

                            <span className="font-semibold text-slate-900">
                                {item.title}
                            </span>

                            <span className="mt-1 text-xs text-slate-500">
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