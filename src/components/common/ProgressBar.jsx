const barColors = {
    indigo: "bg-indigo-600",
    green: "bg-green-600",
    amber: "bg-amber-500",
    red: "bg-red-600"
};

const getAutoBarColor = (percentage) => {
    if (percentage === 100) return barColors.green;
    if (percentage >= 50) return barColors.indigo;
    if (percentage > 0) return barColors.amber;
    return "bg-slate-300";
};

const ProgressBar = ({
    value = 0,
    label,
    showPercentage = true,
    size = "md",
    color = "indigo"
}) => {
    const clamped = Math.min(100, Math.max(0, Math.round(Number(value) || 0)));
    const heightClass = size === "sm" ? "h-2" : "h-2.5";
    const fillClass =
        color === "auto"
            ? getAutoBarColor(clamped)
            : barColors[color] || barColors.indigo;

    return (
        <div className="w-full">
            {(label || showPercentage) && (
                <div className="mb-1.5 flex items-center justify-between text-xs font-medium">
                    {label ? (
                        <span className="text-slate-600">{label}</span>
                    ) : (
                        <span />
                    )}
                    {showPercentage && (
                        <span className="font-semibold text-slate-700">
                            {clamped}%
                        </span>
                    )}
                </div>
            )}

            <div
                role="progressbar"
                aria-valuenow={clamped}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={label || "Completion progress"}
                className={`w-full overflow-hidden rounded-full bg-slate-100 ${heightClass}`}
            >
                <div
                    className={`${heightClass} rounded-full transition-all duration-300 ${fillClass}`}
                    style={{ width: `${clamped}%` }}
                />
            </div>
        </div>
    );
};

export default ProgressBar;
