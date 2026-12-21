# Employee Management & Analytics Dashboard

A responsive React.js dashboard for managing employee records, monitoring workforce metrics, and performing search, filtering, sorting, and pagination with a persistent mock REST API.

## Tech Stack & Why Each Library Was Used
- **React.js (Vite):** Fast development environment with functional components and hooks.
- **Tailwind CSS:** Utility-first styling for a clean, consistent, and responsive layout across desktop, tablet, and mobile.
- **React Router DOM:** Client-side routing between Dashboard (`/`), Employees (`/employees`), and Employee Details (`/employees/:id`).
- **Context API:** Lightweight global state management for employee records, loading states, and error handling.
- **Axios:** Clean promise-based HTTP client for REST API calls.
- **Recharts:** Responsive, declarative charts for department distribution and employment status.
- **JSON Server:** Mock REST API persisting data to `db.json` across refreshes.
- **Lucide React:** Consistent, lightweight icons.
- **React Hot Toast:** Non-intrusive toast notifications for add, edit, and delete feedback.

## How to Run Locally

1. Install dependencies:
   ```bash
   npm install
