import express from "express";

import {
  addDepartment,
  getDepartments,
  updateDepartment,
  deleteDepartment,
} from "../controllers/departmentController.js";

const router = express.Router();



// ADD
router.post(
  "/add",
  addDepartment
);



// GET
router.get(
  "/all",
  getDepartments
);



// UPDATE
router.put(
  "/update/:id",
  updateDepartment
);



// DELETE
router.delete(
  "/delete/:id",
  deleteDepartment
);

export default router;