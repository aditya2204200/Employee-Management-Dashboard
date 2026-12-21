import axios from "axios";


const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API_URL = `${BASE_URL}/api/employees`;


export const fetchEmployeesApi = () => axios.get(API_URL);
export const fetchEmployeeByIdApi = (id) => axios.get(`${API_URL}/${id}`);

export const createEmployeeApi = async (data) => {
  
  const { data: employees } = await axios.get(API_URL);

  let maxNum = 1000; 
  employees.forEach((emp) => {
    const match = String(emp.id || "").match(/^EMP-(\d+)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (num > maxNum) maxNum = num;
    }
  });

  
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
