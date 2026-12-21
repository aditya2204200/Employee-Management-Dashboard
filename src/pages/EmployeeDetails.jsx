import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Building2,
  Briefcase,
  Calendar,
  BadgeCheck,
} from "lucide-react";
import { useEmployees } from "../context/EmployeeContext";

export default function EmployeeDetails() {
  const { id } = useParams();
  const { employees, loading } = useEmployees();

  if (loading)
    return (
      <div className="text-center py-20 text-slate-500">Loading details...</div>
    );

  const employee = employees.find((e) => e.id === id);

  if (!employee) {
    return (
      <div className="text-center py-20 space-y-4">
        <p className="text-slate-600">Employee not found.</p>
        <Link
          to="/employees"
          className="text-indigo-600 font-medium hover:underline"
        >
          Back to Employees
        </Link>
      </div>
    );
  }

  const fields = [
    { label: "Employee ID", value: employee.id, icon: BadgeCheck },
    { label: "Email Address", value: employee.email, icon: Mail },
    { label: "Department", value: employee.department, icon: Building2 },
    { label: "Designation", value: employee.designation, icon: Briefcase },
    { label: "Joining Date", value: employee.joiningDate, icon: Calendar },
  ];

  return (
    <div className="max-w-3xl space-y-6">
      <Link
        to="/employees"
        className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Employees
      </Link>

      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {employee.fullName}
            </h2>
            <p className="text-slate-500">{employee.designation}</p>
          </div>
          <span
            className={`inline-flex px-3 py-1 rounded-full text-sm font-medium w-fit ${
              employee.status === "Active"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {employee.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
          {fields.map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-start gap-3">
              <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-500">{label}</p>
                <p className="text-sm font-medium text-slate-900">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
