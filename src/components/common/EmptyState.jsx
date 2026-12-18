import { FolderOpen } from "lucide-react";

const EmptyState = ({
    icon: Icon = FolderOpen,
    title = "Nothing here yet",
    description,
    action
}) => {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <div className="mb-4 rounded-2xl bg-slate-100 p-4 text-slate-500">
                <Icon size={28} />
            </div>

            <h3 className="text-base font-semibold text-slate-900">{title}</h3>

            {description && (
                <p className="mt-1.5 max-w-md text-sm text-slate-500">
                    {description}
                </p>
            )}

            {action && <div className="mt-5">{action}</div>}
        </div>
    );
};

export default EmptyState;
