import toast from "react-hot-toast";

import { useAssignments } from "../../context/AssignmentContext";
import ConfirmModal from "../common/ConfirmModal";

const SubmissionConfirmModal = ({ assignment, onClose }) => {
    const { submitAssignment } = useAssignments();

    const handleConfirm = () => {
        if (!assignment) return;

        const submitted = submitAssignment(assignment.id);
        if (submitted) {
            toast.success(`"${assignment.title}" marked as submitted!`);
            onClose();
        } else {
            toast.error("This assignment has already been submitted.");
            onClose();
        }
    };

    return (
        <ConfirmModal
            isOpen={Boolean(assignment)}
            onClose={onClose}
            onConfirm={handleConfirm}
            variant="success"
            title="Confirm Assignment Submission"
            confirmText="Confirm Submission"
            cancelText="Not Yet"
        >
            {assignment && (
                <div className="space-y-2">
                    <p>
                        Are you sure you want to confirm submission for{" "}
                        <span className="font-semibold text-slate-900">
                            {assignment.title}
                        </span>
                        ?
                    </p>
                    <p className="text-xs text-slate-500">
                        Please verify that you have uploaded your completed file to the
                        provided Google Drive link before confirming. This action cannot
                        be undone.
                    </p>
                </div>
            )}
        </ConfirmModal>
    );
};

export default SubmissionConfirmModal;
