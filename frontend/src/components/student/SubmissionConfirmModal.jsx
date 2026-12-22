import toast from "react-hot-toast";

import { useAssignments } from "../../context/AssignmentContext";
import ConfirmModal from "../common/ConfirmModal";

const SubmissionConfirmModal = ({ assignment, group, onClose }) => {
    const { submitAssignment } = useAssignments();

    const isGroup = assignment?.submissionType === "group";

    const handleConfirm = () => {
        if (!assignment) return;

        const result = submitAssignment(assignment.id);
        if (result.success) {
            toast.success(
                isGroup
                    ? `Group submission acknowledged for "${assignment.title}"!`
                    : `"${assignment.title}" acknowledged as submitted!`
            );
            onClose();
        } else {
            toast.error(result.error || "Unable to acknowledge submission.");
            onClose();
        }
    };

    return (
        <ConfirmModal
            isOpen={Boolean(assignment)}
            onClose={onClose}
            onConfirm={handleConfirm}
            variant="success"
            title={
                isGroup
                    ? "Confirm Group Submission"
                    : "Confirm Assignment Submission"
            }
            confirmText="Confirm Submission"
            cancelText="Cancel"
        >
            {assignment && (
                <div className="space-y-2">
                    <p>
                        {isGroup ? (
                            <>
                                As leader of{" "}
                                <span className="font-semibold text-slate-900">
                                    {group?.name || "your group"}
                                </span>
                                , confirm submission for{" "}
                                <span className="font-semibold text-slate-900">
                                    {assignment.title}
                                </span>
                                ?
                            </>
                        ) : (
                            <>
                                Are you sure you want to confirm submission for{" "}
                                <span className="font-semibold text-slate-900">
                                    {assignment.title}
                                </span>
                                ?
                            </>
                        )}
                    </p>
                    <p className="text-xs text-slate-500">
                        Please ensure the completed work has been uploaded to the OneDrive
                        submission link.{" "}
                        {isGroup
                            ? "All members of your group will see your acknowledgement timestamp."
                            : "Your submission timestamp will be recorded immediately."}
                    </p>
                </div>
            )}
        </ConfirmModal>
    );
};

export default SubmissionConfirmModal;
