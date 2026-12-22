import toast from "react-hot-toast";

import { useAssignments } from "../../context/AssignmentContext";
import Modal from "../common/Modal";
import ConfirmModal from "../common/ConfirmModal";
import AssignmentForm from "./AssignmentForm";
import SubmissionTracker from "./SubmissionTracker";

const AssignmentModals = ({
    isFormOpen,
    editingAssignment,
    deletingAssignment,
    trackingAssignment,
    onCloseForm,
    onCloseDelete,
    onCloseTracker
}) => {
    const {
        createAssignment,
        updateAssignment,
        deleteAssignment
    } = useAssignments();

    const handleFormSubmit = (formData) => {
        if (editingAssignment) {
            const updated = updateAssignment(editingAssignment.id, formData);
            if (updated) {
                toast.success("Assignment updated successfully");
                onCloseForm();
            } else {
                toast.error("Unable to update assignment");
            }
            return;
        }

        const created = createAssignment(formData);
        if (created) {
            toast.success("Assignment created successfully");
            onCloseForm();
        } else {
            toast.error("Unable to create assignment");
        }
    };

    const handleConfirmDelete = () => {
        if (!deletingAssignment) return;

        const deleted = deleteAssignment(deletingAssignment.id);
        if (deleted) {
            toast.success("Assignment deleted successfully");
            onCloseDelete();
        } else {
            toast.error("Unable to delete assignment");
        }
    };

    return (
        <>
            {/* Create / Edit Modal */}
            <Modal
                isOpen={isFormOpen}
                onClose={onCloseForm}
                title={editingAssignment ? "Edit Assignment" : "Create New Assignment"}
                subtitle={
                    editingAssignment
                        ? "Update details, deadline, or assigned students."
                        : "Fill in the details and allocate students to this assignment."
                }
                size="lg"
            >
                <AssignmentForm
                    key={editingAssignment?.id || "new"}
                    initialData={editingAssignment}
                    onSubmit={handleFormSubmit}
                    onCancel={onCloseForm}
                />
            </Modal>

            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={Boolean(deletingAssignment)}
                onClose={onCloseDelete}
                onConfirm={handleConfirmDelete}
                variant="danger"
                title="Delete Assignment"
                confirmText="Delete Assignment"
                cancelText="Cancel"
                message={
                    deletingAssignment
                        ? `Are you sure you want to delete "${deletingAssignment.title}"? All associated student submission records will also be permanently removed.`
                        : ""
                }
            />

            {/* Student Submission Tracker Modal */}
            <Modal
                isOpen={Boolean(trackingAssignment)}
                onClose={onCloseTracker}
                title={trackingAssignment ? `Submissions: ${trackingAssignment.title}` : "Submissions"}
                subtitle="Track individual student submission statuses and timestamps."
                size="lg"
            >
                <SubmissionTracker assignment={trackingAssignment} />
            </Modal>
        </>
    );
};

export default AssignmentModals;
