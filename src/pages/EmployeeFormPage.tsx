import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { FormEvent } from "react";

import type { Employee } from "../types/Employee";

import {
    createEmployee,
    getEmployeeById,
    updateEmployee
} from "../services/EmployeeService";

function EmployeeFormPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const isEditMode = Boolean(id);

    const [employee, setEmployee] = useState<Employee>({
        fullName: "",
        email: "",
        phone: "",
        department: "",
        salary: 0
    });

    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!id) return;

        const loadEmployee = async () => {
            try {
                const response = await getEmployeeById(Number(id));
                setEmployee(response.data);
            } catch {
                setError("Unable to load employee details.");
            }
        };

        loadEmployee();
    }, [id]);

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = event.target;

        setEmployee((previous) => ({
            ...previous,
            [name]: name === "salary" ? Number(value) : value
        }));
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");
        setSaving(true);

        try {
            if (isEditMode) {
                await updateEmployee(Number(id), employee);
            } else {
                await createEmployee(employee);
            }

            navigate("/");
        } catch (err: any) {
            const responseData = err.response?.data;

            if (typeof responseData === "string") {
                setError(responseData);
            } else if (responseData?.message) {
                setError(responseData.message);
            } else if (responseData && typeof responseData === "object") {
                setError(Object.values(responseData).join(", "));
            } else {
                setError("Unable to save employee. Please try again.");
            }
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="container mt-5">
            <div className="card shadow">
                <div className="card-header">
                    <h3 className="mb-0">
                        {isEditMode ? "Update Employee" : "Add Employee"}
                    </h3>
                </div>

                <div className="card-body">
                    {error && (
                        <div className="alert alert-danger">{error}</div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                className="form-control"
                                value={employee.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                value={employee.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Phone</label>
                            <input
                                type="text"
                                name="phone"
                                className="form-control"
                                value={employee.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Department</label>
                            <input
                                type="text"
                                name="department"
                                className="form-control"
                                value={employee.department}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Salary</label>
                            <input
                                type="number"
                                name="salary"
                                className="form-control"
                                value={employee.salary}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary me-2"
                            disabled={saving}
                        >
                            {saving ? "Saving..." : "Save"}
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => navigate("/")}
                        >
                            Cancel
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default EmployeeFormPage;