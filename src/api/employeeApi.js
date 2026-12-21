import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API_URL = `${BASE_URL}/api/employees`;

export const fetchEmployeesApi = () => axios.get(API_URL);
export const fetchEmployeeByIdApi = (id) => axios.get(`${API_URL}/${id}`);
export const createEmployeeApi = (data) => axios.post(API_URL, data);
export const updateEmployeeApi = (id, data) =>
  axios.put(`${API_URL}/${id}`, data);
export const deleteEmployeeApi = (id) => axios.delete(`${API_URL}/${id}`);

export const fetchUsersByEmailApi = (email) =>
  axios.get(`${BASE_URL}/users?email=${encodeURIComponent(email)}`);
