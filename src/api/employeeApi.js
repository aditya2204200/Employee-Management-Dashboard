import axios from "axios";


const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API_URL = `${BASE_URL}/api/employees`;


export const fetchEmployeesApi = () => axios.get(API_URL);
export const fetchEmployeeByIdApi = (id) => axios.get(`${API_URL}/${id}`);

export const createEmployeeApi = async (data) => {
  // 1. Existing employees se sabse bada EMP number nikaalein
  const { data: employees } = await axios.get(API_URL);

  let maxNum = 1000; // Default start: pehla employee EMP-1001 banega
  employees.forEach((emp) => {
    const match = String(emp.id || "").match(/^EMP-(\d+)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (num > maxNum) maxNum = num;
    }
  });

  // 2. Agla serial ID attach karein (e.g. EMP-1006)
  const newEmployee = {
    ...data,
    id: `EMP-${maxNum + 1}`,
  };

  return axios.post(API_URL, newEmployee);
};

export const updateEmployeeApi = (id, data) =>
  axios.put(`${API_URL}/${id}`, data);
export const deleteEmployeeApi = (id) => axios.delete(`${API_URL}/${id}`);

export const fetchUsersByEmailApi = (email) =>
  axios.get(`http://localhost:5000/users?email=${encodeURIComponent(email)}`);
