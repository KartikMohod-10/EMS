import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "../server/📁 routes/authRoutes.js";
import employeeRoutes
from "../server/📁 routes/employeeRoutes.js";
import departmentRoutes
from "../server/📁 routes/departmentRoutes.js";
import salaryRoutes
from "../server/📁 routes/salaryRoutes.js";
import leaveRoutes from "../server/📁 routes/leaveRoutes.js";

dotenv.config();


// Database Connection
connectDB();

const app = express();



// Middleware
app.use(cors());

app.use(express.json());

app.use(
  "/uploads",
  express.static("uploads")
);

app.use(
  "/api/departments",
  departmentRoutes
);

// Routes
app.use("/api/auth", authRoutes);
app.use(
  "/api/employees",
  employeeRoutes
);

app.use(
  "/api/salary",
  salaryRoutes
);

app.use(
  "/api/leaves",
  leaveRoutes
);

// Test Route
app.get("/", (req, res) => {
  res.send("EMS API Running...");
});



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});