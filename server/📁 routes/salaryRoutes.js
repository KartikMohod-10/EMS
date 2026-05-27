import express from "express";

import {
  addSalary,
  getSalaries,
} from "../controllers/salaryController.js";

const router = express.Router();



// ADD
router.post(
  "/add",
  addSalary
);



// GET
router.get(
  "/all",
  getSalaries
);

export default router;