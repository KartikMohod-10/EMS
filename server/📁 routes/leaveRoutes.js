import express from "express";

import {
  applyLeave,
  getLeaves,
  updateLeaveStatus,
} from "../controllers/leaveController.js";

const router = express.Router();



// APPLY
router.post(
  "/apply",
  applyLeave
);



// GET
router.get(
  "/all",
  getLeaves
);



// UPDATE STATUS
router.put(
  "/status/:id",
  updateLeaveStatus
);

export default router;