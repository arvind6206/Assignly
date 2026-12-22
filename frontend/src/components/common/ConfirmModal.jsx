import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import Modal from "./Modal";
import Button from "./Button";

const variantConfig = {
    danger: {
        icon: AlertTriangle,
        iconBg: "bg-red-100 text-red-600",
        buttonVariant: "danger"
    },
    warning: {
        icon: AlertTriangle,
        iconBg: "bg-amber-100 text-amber-600",
        buttonVariant: "primary"
    },
    success: {
        icon: CheckCircle2,
        iconBg: "bg-green-100 text-green-600",
        buttonVariant: "success"
    },
    primary: {
        icon: Info,
        iconBg: "bg-indigo-100 text-indigo-600",
        buttonVariant: "primary"
    }
};

const ConfirmModal = ({
    isOpen,
    onClose,
    onConfirm,
    title = "Are you sure?",
    message,
    confirmText = "Confirm",
    cancelText = "Cancel",
    variant = "primary",
    loading = false,
    children
}) => {
    const config = variantConfig[variant] || variantConfig.primary;
    const Icon = config.icon;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
            <div className="flex flex-col gap-4">
                <div className="flex items-start gap-4">
                    <div className={`shrink-0 rounded-xl p-3 ${config.iconBg}`}>
                        <Icon size={22} />
                    </div>

                    <div className="text-sm leading-relaxed text-slate-600">
                        {message && <p>{message}</p>}
                        {children}
                    </div>
                </div>

                <div className="mt-2 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
                    <Button
                        variant="outline"
                        onClick={onClose}
                        disabled={loading}
                    >
                        {cancelText}
                    </Button>

                    <Button
                        variant={config.buttonVariant}
                        onClick={onConfirm}
                        loading={loading}
                    >
                        {confirmText}
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default ConfirmModal;
