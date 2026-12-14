
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    getAllEmployees,
    deleteEmployee
} from '../services/EmployeeService';

import type { Employee } from '../types/Employee';

const ListEmployeeComponent: React.FC = () => {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [errorMessage, setErrorMessage] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const response = await getAllEmployees();
                setEmployees(response.data);
            } catch (error) {
                console.error('Failed to fetch employees:', error);
                setErrorMessage('Failed to load employees.');
            }
        };

        fetchEmployees();
    }, []);

    const handleAddEmployee = () => {
        navigate('/add-employee');
    };

    const handleUpdate = (id: number) => {
        navigate(`/update-employee/${id}`);
    };

    const handleDelete = async (id: number) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this employee?'
        );

        if (!confirmed) return;

        try {
            await deleteEmployee(id);

            setEmployees((prev) =>
                prev.filter((employee) => employee.id !== id)
            );
        } catch (error) {
            console.error('Failed to delete employee:', error);
            setErrorMessage('Failed to delete employee.');
        }
    };

    return (
        <div className="container mt-3">
            <h3 className="text-primary">Employee List</h3>

            <button
                className="btn btn-primary mb-3"
                onClick={handleAddEmployee}
            >
                Add Employee
            </button>

            {errorMessage && (
                <div className="alert alert-danger">
                    {errorMessage}
                </div>
            )}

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
                    {employees.length === 0 ? (
                        <tr>
                            <td colSpan={7} className="text-center">
                                No employees found.
                            </td>
                        </tr>
                    ) : (
                        employees.map((employee) => (
                            <tr key={employee.id}>
                                <td>{employee.id}</td>
                                <td>{employee.fullName}</td>
                                <td>{employee.email}</td>
                                <td>{employee.phone}</td>
                                <td>{employee.department}</td>
                                <td>{employee.salary}</td>

                                <td>
                                    <button
                                        className="btn btn-primary me-2"
                                        onClick={() => handleUpdate(employee.id!)}
                                    >
                                        Update
                                    </button>

                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(employee.id!)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ListEmployeeComponent;
