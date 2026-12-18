import { Check } from "lucide-react";
import { getInitials } from "../../utils/helpers";

const StudentSelector = ({
    students,
    selectedIds = [],
    onChange,
    error
}) => {
    const allSelected =
        students.length > 0 && selectedIds.length === students.length;

    const handleToggleAll = () => {
        if (allSelected) {
            onChange([]);
        } else {
            onChange(students.map((student) => student.id));
        }
    };

    const handleToggleStudent = (studentId) => {
        if (selectedIds.includes(studentId)) {
            onChange(selectedIds.filter((id) => id !== studentId));
        } else {
            onChange([...selectedIds, studentId]);
        }
    };

    return (
        <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-700">
                    Assign to Students{" "}
                    <span className="text-red-600" aria-hidden="true">
                        *
                    </span>
                </span>

                <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-slate-500">
                        {selectedIds.length} of {students.length} selected
                    </span>

                    <button
                        type="button"
                        onClick={handleToggleAll}
                        className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-600 transition-colors hover:bg-indigo-100 focus-visible:outline-2 focus-visible:outline-indigo-600"
                    >
                        {allSelected ? "Clear All" : "Assign to All Students"}
                    </button>
                </div>
            </div>

            <div
                className={`max-h-56 space-y-2 overflow-y-auto rounded-xl border p-3 ${
                    error
                        ? "border-red-500 bg-red-50/30"
                        : "border-slate-200 bg-slate-50/60"
                }`}
            >
                {students.length === 0 ? (
                    <p className="py-4 text-center text-sm text-slate-500">
                        No students available.
                    </p>
                ) : (
                    students.map((student) => {
                        const isSelected = selectedIds.includes(student.id);

                        return (
                            <label
                                key={student.id}
                                className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-2.5 transition-all ${
                                    isSelected
                                        ? "border-indigo-300 bg-indigo-50/70"
                                        : "border-slate-200 bg-white hover:border-slate-300"
                                }`}
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    <div
                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                                            isSelected
                                                ? "bg-indigo-600 text-white"
                                                : "bg-slate-100 text-slate-600"
                                        }`}
                                    >
                                        {getInitials(student.name)}
                                    </div>

                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold text-slate-800">
                                            {student.name}
                                        </p>
                                        <p className="truncate text-xs text-slate-500">
                                            {student.email}
                                        </p>
                                    </div>
                                </div>

                                <input
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={() => handleToggleStudent(student.id)}
                                    className="sr-only"
                                />

                                <span
                                    aria-hidden="true"
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                        isSelected
                                            ? "border-indigo-600 bg-indigo-600 text-white"
                                            : "border-slate-300 bg-white"
                                    }`}
                                >
                                    {isSelected && <Check size={13} strokeWidth={3} />}
                                </span>
                            </label>
                        );
                    })
                )}
            </div>

            {error && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
};

export default StudentSelector;
