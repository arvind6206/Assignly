import toast from "react-hot-toast";

import { useAssignments } from "../../context/AssignmentContext";
import Modal from "../common/Modal";
import ConfirmModal from "../common/ConfirmModal";
import AssignmentForm from "./AssignmentForm";
import SubmissionTracker from "./SubmissionTracker";

const AssignmentModals = ({
    courseId,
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
                title={editingAssignment ? "Edit Assignment" : "Create Assignment"}
                subtitle={
                    editingAssignment
                        ? "Update details, deadline, OneDrive link, or submission type."
                        : "Set the deadline, OneDrive link, and Individual or Group mode."
                }
                size="lg"
            >
                <AssignmentForm
                    key={editingAssignment?.id || `new-${courseId || "any"}`}
                    initialData={editingAssignment}
                    courseId={courseId}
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
                        ? `Are you sure you want to delete "${deletingAssignment.title}"? All associated submission records will be removed.`
                        : ""
                }
            />

            {/* Drill-down Submission Tracker Modal */}
            <Modal
                isOpen={Boolean(trackingAssignment)}
                onClose={onCloseTracker}
                title={
                    trackingAssignment
                        ? `Submission Tracking: ${trackingAssignment.title}`
                        : "Submission Tracking"
                }
                subtitle={
                    trackingAssignment?.submissionType === "group"
                        ? "Drill-down of group acknowledgements, leaders, and members."
                        : "Drill-down of individual student acknowledgements and pending status."
                }
                size="lg"
            >
                <SubmissionTracker assignment={trackingAssignment} />
            </Modal>
        </>
    );
};

export default AssignmentModals;
