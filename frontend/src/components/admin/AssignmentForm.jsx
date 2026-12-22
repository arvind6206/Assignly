import { useState } from "react";
import { UserCheck, Users } from "lucide-react";
import toast from "react-hot-toast";

import { useAssignments } from "../../context/AssignmentContext";
import Input from "../common/Input";
import Button from "../common/Button";
import { validateAssignmentForm } from "../../utils/validators";
import { getCurrentDateTimeLocal } from "../../utils/helpers";

const submissionTypes = [
    {
        id: "individual",
        title: "Individual",
        description: "Each student acknowledges their own submission.",
        icon: UserCheck
    },
    {
        id: "group",
        title: "Group",
        description: "Only the group leader acknowledges for the whole team.",
        icon: Users
    }
];

const AssignmentForm = ({
    initialData = null,
    courseId,
    onSubmit,
    onCancel
}) => {
    const isEdit = Boolean(initialData);
    const { courses } = useAssignments();

    const [formData, setFormData] = useState({
        courseId: initialData?.courseId || courseId || courses[0]?.id || "",
        title: initialData?.title || "",
        description: initialData?.description || "",
        deadline: initialData?.deadline || "",
        oneDriveLink: initialData?.oneDriveLink || "",
        submissionType: initialData?.submissionType || "individual"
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
            originalDeadline: initialData?.deadline || ""
        });

        if (!formData.courseId) {
            validation.errors.courseId = "Please select a course.";
            validation.isValid = false;
        }

        if (!validation.isValid) {
            setErrors(validation.errors);
            toast.error("Please fix the highlighted form fields");
            return;
        }

        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {!courseId && !isEdit && (
                <div>
                    <label
                        htmlFor="assignment-course"
                        className="mb-1.5 block text-sm font-semibold text-slate-700"
                    >
                        Course <span className="text-red-600">*</span>
                    </label>
                    <select
                        id="assignment-course"
                        value={formData.courseId}
                        onChange={(e) => handleChange("courseId", e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100"
                    >
                        {courses.map((course) => (
                            <option key={course.id} value={course.id}>
                                {course.code} — {course.title}
                            </option>
                        ))}
                    </select>
                    {errors.courseId && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                            {errors.courseId}
                        </p>
                    )}
                </div>
            )}

            <Input
                label="Assignment Title"
                placeholder="e.g., Distributed Cache Lab"
                value={formData.title}
                onChange={(e) => handleChange("title", e.target.value)}
                error={errors.title}
                required
            />

            <Input
                as="textarea"
                rows={3}
                label="Description"
                placeholder="Provide clear instructions, grading criteria, and file format requirements..."
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                error={errors.description}
                required
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                    type="datetime-local"
                    label="Deadline (Date & Time)"
                    min={isEdit ? undefined : getCurrentDateTimeLocal()}
                    value={formData.deadline}
                    onChange={(e) => handleChange("deadline", e.target.value)}
                    error={errors.deadline}
                    required
                />

                <Input
                    type="url"
                    label="OneDrive Link"
                    placeholder="https://onedrive.live.com/..."
                    value={formData.oneDriveLink}
                    onChange={(e) => handleChange("oneDriveLink", e.target.value)}
                    error={errors.oneDriveLink}
                    helperText="Supports onedrive.live.com, 1drv.ms, or SharePoint links"
                    required
                />
            </div>

            <div>
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Submission Type <span className="text-red-600">*</span>
                </span>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {submissionTypes.map((type) => {
                        const Icon = type.icon;
                        const isSelected = formData.submissionType === type.id;

                        return (
                            <button
                                key={type.id}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => handleChange("submissionType", type.id)}
                                className={`flex items-start gap-3 rounded-xl border-2 p-3.5 text-left transition-all ${
                                    isSelected
                                        ? "border-indigo-600 bg-indigo-50/70"
                                        : "border-slate-200 bg-white hover:border-indigo-300"
                                }`}
                            >
                                <div
                                    className={`mt-0.5 rounded-lg p-2 ${
                                        isSelected
                                            ? "bg-indigo-100 text-indigo-600"
                                            : "bg-slate-100 text-slate-500"
                                    }`}
                                >
                                    <Icon size={18} />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">
                                        {type.title}
                                    </p>
                                    <p className="mt-0.5 text-xs text-slate-500">
                                        {type.description}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {isEdit && initialData?.submissionType !== formData.submissionType && (
                    <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                        Changing submission type between Individual and Group will reset existing
                        submission records for this assignment.
                    </p>
                )}

                {errors.submissionType && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.submissionType}
                    </p>
                )}
            </div>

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
