* Employee Management & Analytics Dashboard

A full-stack MERN (MongoDB, Express, React, Node.js) dashboard for managing employee records, monitoring workforce metrics, and performing search, filtering, sorting, and pagination with JWT authentication and Role-Based Access Control (RBAC).

* Live Deployment
- Frontend (Vercel): https://employee-management-dashboard-sepia.vercel.app/

---

* Key Features
- Authentication & RBAC: Secure Sign Up and Sign In using JWT and `bcrypt` password hashing. New users default to the `user` role (view-only), while `admin` users can add, edit, and delete employee records.
- Full CRUD Operations: Create, view, update, and delete employees with automatic sequential IDs (`EMP-1001`, `EMP-1002`, etc.) using an atomic MongoDB counter.
- Workforce Analytics: Interactive charts for department distribution and employment status.
- Data Controls: Real-time search, filtering, sorting, and pagination.

---

** Tech Stack & Dependencies

* Frontend
- React.js (Vite): Fast development environment with functional components and hooks.
- Tailwind CSS: Utility-first styling for a clean, responsive layout across desktop, tablet, and mobile.
- React Router DOM: Client-side routing (`/`, `/employees`, `/employees/:id`, `/login`).
- Context API: Global state management for authentication (`AuthContext`) and employee data.
- Axios: Promise-based HTTP client for REST API communication.
- Recharts: Responsive charts for workforce analytics.


* Backend
- Node.js & Express.js: RESTful API server.
- MongoDB Atlas & Mongoose: Cloud database and schema modeling.
- JSON Web Token (JWT) & bcryptjs: Secure authentication and password hashing.
- CORS & dotenv: Cross-origin request handling and environment variable management.

---

** Project Structure

```
Employee-Management-Dashboard/
├── server/
│   ├── models/
│   │   └── User.js           # Mongoose User schema (name, email, password, role)
│   ├── server.js             # Express server, MongoDB connection, Auth & Employee API routes
│   ├── package.json          # Backend dependencies
│   └── .env                  # Backend environment variables (not committed)
├── src/
│   ├── api/
│   │   └── employeeApi.js    # Centralized Axios API calls
│   ├── components/           # Reusable UI components (Modals, Tables, Charts, Sidebar)
│   ├── context/
│   │   └── AuthContext.jsx   # Global authentication & RBAC state
│   ├── pages/
│   │   └── Login.jsx         # Sign In / Create Account page
│   ├── App.jsx               # Main routes and layout
│   └── main.jsx              # Application entry point
├── index.html
├── package.json              # Frontend dependencies
└── vercel.json               # SPA rewrite rules for Vercel deployment
