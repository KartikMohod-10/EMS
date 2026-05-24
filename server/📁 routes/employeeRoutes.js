import express from "express";

import {
  addEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} from "../controllers/employeeController.js";

const router = express.Router();



// ADD
router.post(
  "/add",
  addEmployee
);



// GET ALL
router.get(
  "/all",
  getEmployees
);



// GET SINGLE
router.get(
  "/:id",
  getEmployeeById
);



// UPDATE
router.put(
  "/update/:id",
  updateEmployee
);



// DELETE
router.delete(
  "/delete/:id",
  deleteEmployee
);

export default router;