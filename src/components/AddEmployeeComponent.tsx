
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import {
    createEmployee,
    getEmployeeById,
    updateEmployee
} from '../services/EmployeeService';

import type { Employee } from '../types/Employee';

const AddEmployeeComponent: React.FC = () => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [department, setDepartment] = useState('');
    const [salary, setSalary] = useState('');

    const [errorMessage, setErrorMessage] = useState('');

    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    useEffect(() => {
        if (id) {
            const fetchEmployee = async () => {
                try {
                    const response = await getEmployeeById(Number(id));
                    const employee = response.data;

                    setFullName(employee.fullName);
                    setEmail(employee.email);
                    setPhone(employee.phone);
                    setDepartment(employee.department);
                    setSalary(String(employee.salary));
                } catch (error) {
                    console.error('Failed to fetch employee:', error);
                    setErrorMessage('Failed to load employee details.');
                }
            };

            fetchEmployee();
        }
    }, [id]);

    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();
        setErrorMessage('');

        const employee: Employee = {
            fullName,
            email,
            phone,
            department,
            salary: Number(salary)
        };

        try {
            if (id) {
                await updateEmployee(Number(id), employee);
            } else {
                await createEmployee(employee);
            }

            navigate('/');
        } catch (error) {
            console.error('Failed to save employee:', error);
            setErrorMessage(
                'An error occurred while saving the employee. Please check the details.'
            );
        }
    };

    return (
        <div className="container mt-3">
            <h3 className="text-primary text-center">
                {id ? 'Update Employee' : 'Add Employee'}
            </h3>

            {errorMessage && (
                <div className="alert alert-danger">
                    {errorMessage}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="card p-3 shadow"
            >
                <div className="form-group mb-3">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                        type="text"
                        id="fullName"
                        className="form-control"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group mb-3">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group mb-3">
                    <label htmlFor="phone">Phone</label>
                    <input
                        type="tel"
                        id="phone"
                        className="form-control"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group mb-3">
                    <label htmlFor="department">Department</label>
                    <input
                        type="text"
                        id="department"
                        className="form-control"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group mb-3">
                    <label htmlFor="salary">Salary</label>
                    <input
                        type="number"
                        id="salary"
                        className="form-control"
                        value={salary}
                        onChange={(e) => setSalary(e.target.value)}
                        min="0"
                        step="0.01"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                >
                    {id ? 'Update Employee' : 'Add Employee'}
                </button>
            </form>
        </div>
    );
};

export default AddEmployeeComponent;
