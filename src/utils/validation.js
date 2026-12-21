export const DEPARTMENTS = [
  "Engineering",
  "Human Resources",
  "Marketing",
  "Sales",
  "Design",
  "Finance",
];

export function validateEmployee(form, existingEmployees, editingId = null) {
  const errors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!form.fullName.trim()) errors.fullName = "Full name is required.";
  if (!form.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!emailRegex.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  } else {
    const duplicate = existingEmployees.some(
      (emp) =>
        emp.email.toLowerCase() === form.email.trim().toLowerCase() &&
        emp.id !== editingId,
    );
    if (duplicate) errors.email = "An employee with this email already exists.";
  }

  if (!form.department) errors.department = "Department is required.";
  if (!form.designation.trim()) errors.designation = "Designation is required.";
  if (!form.joiningDate) errors.joiningDate = "Joining date is required.";
  if (!form.status) errors.status = "Status is required.";

  return errors;
}
