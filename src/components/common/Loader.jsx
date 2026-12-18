import { Loader2 } from "lucide-react";

const Loader = ({ label = "Loading...", fullPage = false }) => {
    return (
        <div
            role="status"
            aria-live="polite"
            className={`flex flex-col items-center justify-center gap-3 text-slate-500 ${
                fullPage ? "min-h-[60vh]" : "py-10"
            }`}
        >
            <Loader2 size={28} className="animate-spin text-indigo-600" />
            <p className="text-sm font-medium">{label}</p>
        </div>
    );
};

export default Loader;
