import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Employee } from "../types/Employee";
import {
    getAllEmployees,
    deleteEmployee
} from "../services/EmployeeService";

function EmployeeListPage() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadEmployees = async () => {
        try {
            setLoading(true);
            const response = await getAllEmployees();
            setEmployees(response.data);
            setError("");
        } catch {
            setError("Unable to load employees. Please check the backend.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadEmployees();
    }, []);

    const handleDelete = async (id: number) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmed) return;

        try {
            await deleteEmployee(id);
            await loadEmployees();
        } catch {
            setError("Unable to delete employee.");
        }
    };

    if (loading) {
        return <div className="container mt-4">Loading employees...</div>;
    }

    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Employee Management</h2>

                <Link to="/add-employee" className="btn btn-primary">
                    Add Employee
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger">{error}</div>
            )}

            {employees.length === 0 ? (
                <div className="alert alert-info">
                    No employees found. Add your first employee.
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Full Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Department</th>
                                <th>Salary</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {employees.map((employee) => (
                                <tr key={employee.id}>
                                    <td>{employee.id}</td>
                                    <td>{employee.fullName}</td>
                                    <td>{employee.email}</td>
                                    <td>{employee.phone}</td>
                                    <td>{employee.department}</td>
                                    <td>{employee.salary}</td>
                                    <td>
                                        <div className="d-flex gap-2">
                                            <Link
                                                to={`/update-employee/${employee.id}`}
                                                className="btn btn-warning btn-sm"
                                            >
                                                Edit
                                            </Link>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    employee.id !== undefined &&
                                                    handleDelete(employee.id)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default EmployeeListPage;