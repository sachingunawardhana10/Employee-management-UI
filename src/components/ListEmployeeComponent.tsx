import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  getEmployees,
  deleteEmployee
} from '../services/EmployeeService';

interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

const ListEmployeeComponent: React.FC = () => {

  const [employees, setEmployees] = useState<Employee[]>([]);

  const navigate = useNavigate();

  useEffect(() => {

    const fetchEmployees = async () => {
      try {
        const data = await getEmployees();
        setEmployees(data);
      } catch (error) {
        console.error('Failed to fetch employees:', error);
      }
    };

    fetchEmployees();

  }, []);

  const handleAddEmployee = () => {
    navigate('/add-employee');
  };

  const handleUpdate = (id: string) => {
    navigate(`/update-employee/${id}`);
  };

  const handleDelete = async (id: string) => {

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

      <table className="table table-bordered table-striped">

        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {employees.map((employee) => (

            <tr key={employee.id}>

              <td>{employee.id}</td>
              <td>{employee.firstName}</td>
              <td>{employee.lastName}</td>
              <td>{employee.email}</td>

              <td>
                <button
                  className="btn btn-primary me-2"
                  onClick={() => handleUpdate(employee.id)}
                >
                  Update
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(employee.id)}
                >
                  Delete
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default ListEmployeeComponent;