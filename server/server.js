require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("./models/User");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// SIGN UP (Naya user hamesha "user" role ke saath banega)
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({ message: "Email already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: "user", // Security: self-signup se admin nahi ban sakta
    });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error during registration." });
  }
});

// SIGN IN
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error during login." });
  }
});

// --- Employee & Counter Models ---
const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 1000 },
});
const Counter =
  mongoose.models.Counter || mongoose.model("Counter", counterSchema);

const employeeSchema = new mongoose.Schema(
  {
    id: { type: String, unique: true },
  },
  { timestamps: true, strict: false },
);
const Employee =
  mongoose.models.Employee || mongoose.model("Employee", employeeSchema);

// GET all employees
app.get("/api/employees", async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (err) {
    console.error("Fetch employees error:", err);
    res.status(500).json({ message: "Failed to fetch employees." });
  }
});

// GET single employee by id (EMP-XXXX or _id)
app.get("/api/employees/:id", async (req, res) => {
  try {
    const emp =
      (await Employee.findOne({ id: req.params.id })) ||
      (await Employee.findById(req.params.id).catch(() => null));
    if (!emp) return res.status(404).json({ message: "Employee not found." });
    res.json(emp);
  } catch (err) {
    console.error("Fetch single employee error:", err);
    res.status(500).json({ message: "Error fetching employee." });
  }
});

// POST create employee (with atomic EMP-XXXX ID)
app.post("/api/employees", async (req, res) => {
  try {
    const counter = await Counter.findByIdAndUpdate(
      "employeeId",
      { $inc: { seq: 1 } },
      { new: true, upsert: true, setDefaultsOnInsert: true },
    );
    const empId = `EMP-${counter.seq}`;
    const employee = await Employee.create({ ...req.body, id: empId });
    res.status(201).json(employee);
  } catch (err) {
    console.error("Create employee error:", err);
    res.status(500).json({ message: "Failed to create employee." });
  }
});

// PUT update employee
app.put("/api/employees/:id", async (req, res) => {
  try {
    const updated =
      (await Employee.findOneAndUpdate({ id: req.params.id }, req.body, {
        new: true,
      })) ||
      (await Employee.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      }).catch(() => null));
    if (!updated)
      return res.status(404).json({ message: "Employee not found." });
    res.json(updated);
  } catch (err) {
    console.error("Update employee error:", err);
    res.status(500).json({ message: "Failed to update employee." });
  }
});

// DELETE employee
app.delete("/api/employees/:id", async (req, res) => {
  try {
    const deleted =
      (await Employee.findOneAndDelete({ id: req.params.id })) ||
      (await Employee.findByIdAndDelete(req.params.id).catch(() => null));
    if (!deleted)
      return res.status(404).json({ message: "Employee not found." });
    res.json({ message: "Employee deleted." });
  } catch (err) {
    console.error("Delete employee error:", err);
    res.status(500).json({ message: "Failed to delete employee." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);
