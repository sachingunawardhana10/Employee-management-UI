import axios from "axios";
import type { Employee } from "../types/Employee";

const API_URL = "http://localhost:8081/api/employees";

export const getAllEmployees = () => {
    return axios.get<Employee[]>(API_URL);
};

export const getEmployeeById = (id: number) => {
    return axios.get<Employee>(`${API_URL}/${id}`);
};

export const createEmployee = (employee: Employee) => {
    return axios.post<Employee>(API_URL, employee);
};

export const updateEmployee = (id: number, employee: Employee) => {
    return axios.put<Employee>(`${API_URL}/${id}`, employee);
};

export const deleteEmployee = (id: number) => {
    return axios.delete(`${API_URL}/${id}`);
};