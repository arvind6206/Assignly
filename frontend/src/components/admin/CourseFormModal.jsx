import { useState } from "react";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { useAssignments } from "../../context/AssignmentContext";
import Modal from "../common/Modal";
import Input from "../common/Input";
import Button from "../common/Button";
import { validateCourseForm } from "../../utils/validators";

const colorOptions = [
    { id: "indigo", label: "Indigo", swatch: "bg-indigo-600" },
    { id: "violet", label: "Violet", swatch: "bg-violet-600" },
    { id: "emerald", label: "Emerald", swatch: "bg-emerald-600" },
    { id: "amber", label: "Amber", swatch: "bg-amber-600" }
];

const CourseFormModal = ({ isOpen, onClose }) => {
    const { users } = useAuth();
    const { createCourse } = useAssignments();

    const allStudents = users.filter((u) => u.role === "student");

    const [formData, setFormData] = useState({
        code: "",
        title: "",
        semester: "Fall 2026",
        description: "",
        color: "indigo",
        enrollAllStudents: true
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

        const validation = validateCourseForm(formData);
        if (!validation.isValid) {
            setErrors(validation.errors);
            toast.error("Please fix the highlighted fields");
            return;
        }

        const created = createCourse({
            ...formData,
            enrolledStudents: formData.enrollAllStudents
                ? allStudents.map((s) => s.id)
                : []
        });

        if (created) {
            toast.success(`Course ${created.code} created!`);
            setFormData({
                code: "",
                title: "",
                semester: "Fall 2026",
                description: "",
                color: "indigo",
                enrollAllStudents: true
            });
            setErrors({});
            onClose();
        } else {
            toast.error("Unable to create course");
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Create New Course"
            subtitle="Add a course to organize assignments and student groups."
            size="md"
        >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Input
                        label="Course Code"
                        placeholder="e.g., CS420"
                        value={formData.code}
                        onChange={(e) => handleChange("code", e.target.value)}
                        error={errors.code}
                        required
                    />

                    <Input
                        label="Semester"
                        placeholder="e.g., Fall 2026"
                        value={formData.semester}
                        onChange={(e) => handleChange("semester", e.target.value)}
                        error={errors.semester}
                        required
                    />
                </div>

                <Input
                    label="Course Title"
                    placeholder="e.g., Distributed Systems"
                    value={formData.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    error={errors.title}
                    required
                />

                <Input
                    as="textarea"
                    rows={3}
                    label="Course Description"
                    placeholder="Briefly describe the course topics and learning outcomes..."
                    value={formData.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    error={errors.description}
                    required
                />

                <div>
                    <span className="mb-2 block text-sm font-semibold text-slate-700">
                        Card Theme
                    </span>
                    <div className="flex flex-wrap gap-2">
                        {colorOptions.map((option) => (
                            <button
                                key={option.id}
                                type="button"
                                onClick={() => handleChange("color", option.id)}
                                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                                    formData.color === option.id
                                        ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                }`}
                            >
                                <span className={`h-3 w-3 rounded-full ${option.swatch}`} />
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700">
                    <input
                        type="checkbox"
                        checked={formData.enrollAllStudents}
                        onChange={(e) =>
                            handleChange("enrollAllStudents", e.target.checked)
                        }
                        className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span>
                        Enroll all current students ({allStudents.length}) automatically
                    </span>
                </label>

                <div className="flex flex-col-reverse gap-2.5 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit">Create Course</Button>
                </div>
            </form>
        </Modal>
    );
};

export default CourseFormModal;
