import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Users, UserCheck, UserX, Building2, ArrowRight } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useEmployees } from "../context/EmployeeContext";
import StatCard from "../components/StatCard";

const STATUS_COLORS = ["#10b981", "#f43f5e"];

function getInitials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function Dashboard() {
  const { employees, loading, error, reload } = useEmployees();

  const stats = useMemo(() => {
    const active = employees.filter((e) => e.status === "Active").length;
    const inactive = employees.length - active;
    const activeRate = employees.length
      ? Math.round((active / employees.length) * 100)
      : 0;

    const deptMap = {};
    employees.forEach((e) => {
      deptMap[e.department] = (deptMap[e.department] || 0) + 1;
    });

    const deptData = Object.entries(deptMap).map(([name, count]) => ({
      name,
      count,
    }));

    const statusData = [
      { name: "Active", value: active },
      { name: "Inactive", value: inactive },
    ];

    const recentJoiners = [...employees]
      .sort((a, b) => new Date(b.joiningDate) - new Date(a.joiningDate))
      .slice(0, 5);

    return {
      total: employees.length,
      active,
      inactive,
      activeRate,
      deptData,
      statusData,
      recentJoiners,
    };
  }, [employees]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-slate-500">
        Loading dashboard analytics...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center border border-red-200 bg-red-50 rounded-2xl">
        <p className="font-medium text-red-700">{error}</p>
        <button
          onClick={reload}
          className="px-4 py-2 mt-3 text-sm text-white bg-red-600 rounded-lg"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 p-6 text-white shadow-lg sm:flex-row sm:items-center bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 rounded-2xl shadow-indigo-500/20">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            Dashboard Overview
          </h2>
          <p className="mt-1 text-sm text-indigo-100">
            Track workforce metrics, department distribution, and recent hires
            at a glance.
          </p>
        </div>
        <Link
          to="/employees"
          className="inline-flex items-center gap-2 bg-white text-indigo-700 font-semibold text-sm px-4 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors w-fit shadow-sm"
        >
          Manage Employees <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Employees"
          value={stats.total}
          subtitle="Across all departments"
          icon={Users}
          colorClass="bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100"
        />
        <StatCard
          title="Active"
          value={stats.active}
          badge={`${stats.activeRate}%`}
          subtitle="Currently working"
          icon={UserCheck}
          colorClass="bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100"
        />
        <StatCard
          title="Inactive"
          value={stats.inactive}
          badge={`${100 - stats.activeRate}%`}
          subtitle="On leave / exited"
          icon={UserX}
          colorClass="bg-rose-50 text-rose-600 ring-1 ring-rose-100"
        />
        <StatCard
          title="Departments"
          value={stats.deptData.length}
          subtitle="Active business units"
          icon={Building2}
          colorClass="bg-amber-50 text-amber-600 ring-1 ring-amber-100"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="p-6 bg-white border shadow-sm lg:col-span-2 rounded-2xl border-slate-200/80">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-slate-900">
                Employees by Department
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Headcount distribution
              </p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.deptData} barSize={40}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#4338ca" />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#f1f5f9"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "#f8fafc" }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 4px 12px rgba(15,23,42,0.08)",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  dataKey="count"
                  fill="url(#barGradient)"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col p-6 bg-white border shadow-sm rounded-2xl border-slate-200/80">
          <div>
            <h3 className="font-semibold text-slate-900">Employment Status</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Active vs inactive split
            </p>
          </div>
          <div className="relative flex-1 h-72">
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-7">
              <span className="text-3xl font-bold text-slate-900">
                {stats.activeRate}%
              </span>
              <span className="text-xs text-slate-500">Active Rate</span>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.statusData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={62}
                  outerRadius={90}
                  paddingAngle={4}
                  strokeWidth={0}
                >
                  {stats.statusData.map((_, i) => (
                    <Cell key={i} fill={STATUS_COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    fontSize: "12px",
                  }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Joiners */}
      <div className="overflow-hidden bg-white border shadow-sm rounded-2xl border-slate-200/80">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h3 className="font-semibold text-slate-900">Recent Joiners</h3>
            <p className="text-xs text-slate-500">
              Latest additions to your team
            </p>
          </div>
          <Link
            to="/employees"
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View all →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="text-xs uppercase bg-slate-50/70 text-slate-500">
              <tr>
                <th className="px-6 py-3 font-semibold">Employee</th>
                <th className="px-6 py-3 font-semibold">Department</th>
                <th className="px-6 py-3 font-semibold">Joining Date</th>
                <th className="px-6 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stats.recentJoiners.map((emp) => (
                <tr
                  key={emp.id}
                  className="transition-colors hover:bg-slate-50/80"
                >
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full w-9 h-9">
                        {getInitials(emp.fullName)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">
                          {emp.fullName}
                        </p>
                        <p className="text-xs text-slate-500">
                          {emp.designation}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3.5 text-slate-600">
                    {emp.department}
                  </td>
                  <td className="px-6 py-3.5 text-slate-600">
                    {emp.joiningDate}
                  </td>
                  <td className="px-6 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        emp.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/60"
                          : "bg-rose-50 text-rose-700 ring-1 ring-rose-200/60"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          emp.status === "Active"
                            ? "bg-emerald-500"
                            : "bg-rose-500"
                        }`}
                      />
                      {emp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
