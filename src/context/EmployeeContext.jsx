import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import toast from "react-hot-toast";
import {
  fetchEmployeesApi,
  createEmployeeApi,
  updateEmployeeApi,
  deleteEmployeeApi,
} from "../api/employeeApi";

const EmployeeContext = createContext();

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetchEmployeesApi();
      setEmployees(res.data);
    } catch (err) {
      setError(
        "Failed to load employees. Make sure JSON Server is running on port 5000.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  const addEmployee = async (data) => {
    const newEmpId = `EMP-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = { employeeId: newEmpId, ...data, email: data.email.trim() };
    const res = await createEmployeeApi(payload);
    setEmployees((prev) => [res.data, ...prev]);
    toast.success("Employee added successfully!");
  };


  const editEmployee = async (id, data) => {
    const payload = { id, ...data, email: data.email.trim() };
    const res = await updateEmployeeApi(id, payload);
    setEmployees((prev) => prev.map((emp) => (emp.id === id ? res.data : emp)));
    toast.success("Employee updated successfully!");
  };

  const removeEmployee = async (id) => {
    await deleteEmployeeApi(id);
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    toast.success("Employee deleted successfully!");
  };

  return (
    <EmployeeContext.Provider
      value={{
        employees,
        loading,
        error,
        reload: loadEmployees,
        addEmployee,
        editEmployee,
        removeEmployee,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

export const useEmployees = () => useContext(EmployeeContext);
