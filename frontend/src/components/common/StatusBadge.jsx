import { CheckCircle2, Clock, AlertCircle } from "lucide-react";

const statusStyles = {
    submitted: {
        label: "Submitted",
        classes: "border-green-200 bg-green-50 text-green-700",
        icon: CheckCircle2
    },
    pending: {
        label: "Pending",
        classes: "border-amber-200 bg-amber-50 text-amber-700",
        icon: Clock
    },
    overdue: {
        label: "Overdue",
        classes: "border-red-200 bg-red-50 text-red-700",
        icon: AlertCircle
    }
};

const StatusBadge = ({ status = "pending" }) => {
    const normalized = String(status).toLowerCase();
    const config = statusStyles[normalized] || statusStyles.pending;
    const Icon = config.icon;

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${config.classes}`}
        >
            <Icon size={13} className="shrink-0" />
            {config.label}
        </span>
    );
};

export default StatusBadge;
