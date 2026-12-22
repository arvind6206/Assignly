import { useState } from "react";
import toast from "react-hot-toast";

import users from "../../data/user.json";
import Input from "../common/Input";
import Button from "../common/Button";
import StudentSelector from "./StudentSelector";
import { validateAssignmentForm } from "../../utils/validators";
import { getTodayDateString } from "../../utils/helpers";

const students = users.filter((user) => user.role === "student");

const AssignmentForm = ({ initialData = null, onSubmit, onCancel }) => {
    const isEdit = Boolean(initialData);

    const [formData, setFormData] = useState({
        title: initialData?.title || "",
        description: initialData?.description || "",
        dueDate: initialData?.dueDate || "",
        driveLink: initialData?.driveLink || "",
        assignedTo: initialData?.assignedTo || []
    });

    const [errors, setErrors] = useState({});

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));

        if (errors[field]) {
            setErrors((prev) => {
                const updated = { ...prev };
                delete updated[field];
                return updated;
            });
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const validation = validateAssignmentForm(formData, {
            isEdit,
            originalDueDate: initialData?.dueDate || ""
        });

        if (!validation.isValid) {
            setErrors(validation.errors);
            toast.error("Please check the highlighted form fields");
            return;
        }

        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Input
                label="Assignment Title"
                placeholder="e.g., Data Structures Lab 1"
                value={formData.title}
                onChange={(e) => handleChange("title", e.target.value)}
                error={errors.title}
                required
            />

            <Input
                as="textarea"
                rows={3}
                label="Description"
                placeholder="Describe the assignment instructions and deliverables..."
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                error={errors.description}
                required
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                    type="date"
                    label="Due Date"
                    min={isEdit ? undefined : getTodayDateString()}
                    value={formData.dueDate}
                    onChange={(e) => handleChange("dueDate", e.target.value)}
                    error={errors.dueDate}
                    required
                />

                <Input
                    type="url"
                    label="Google Drive Submission Link"
                    placeholder="https://drive.google.com/..."
                    value={formData.driveLink}
                    onChange={(e) => handleChange("driveLink", e.target.value)}
                    error={errors.driveLink}
                    required
                />
            </div>

            <StudentSelector
                students={students}
                selectedIds={formData.assignedTo}
                onChange={(ids) => handleChange("assignedTo", ids)}
                error={errors.assignedTo}
            />

            <div className="flex flex-col-reverse gap-2.5 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                <Button variant="outline" onClick={onCancel}>
                    Cancel
                </Button>

                <Button type="submit">
                    {isEdit ? "Save Changes" : "Create Assignment"}
                </Button>
            </div>
        </form>
    );
};

export default AssignmentForm;
