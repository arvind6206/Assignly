const colorMap = {
    indigo: "bg-indigo-50 text-indigo-600",
    green: "bg-green-50 text-green-600",
    amber: "bg-amber-50 text-amber-600",
    red: "bg-red-50 text-red-600",
    slate: "bg-slate-100 text-slate-600"
};

const StatCard = ({ title, value, subtitle, icon: Icon, color = "indigo" }) => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition-all duration-150 hover:border-slate-300 hover:shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-500">{title}</p>
                    <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        {value}
                    </p>
                    {subtitle && (
                        <p className="mt-1.5 text-xs text-slate-500">{subtitle}</p>
                    )}
                </div>

                {Icon && (
                    <div
                        className={`shrink-0 rounded-xl p-3 ${
                            colorMap[color] || colorMap.indigo
                        }`}
                    >
                        <Icon size={22} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default StatCard;
