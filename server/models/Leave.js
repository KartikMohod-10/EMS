import mongoose from "mongoose";

const leaveSchema =
  new mongoose.Schema({

    employeeId: {
      type: String,
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    department: {
      type: String,
      required: true,
    },

    leaveType: {
      type: String,
      required: true,
    },

    fromDate: {
      type: String,
      required: true,
    },

    toDate: {
      type: String,
      required: true,
    },

    days: {
      type: Number,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Approved",
        "Rejected",
      ],
      default: "Pending",
    },

  }, {
    timestamps: true,
  });

const Leave =
  mongoose.model(
    "Leave",
    leaveSchema
  );

export default Leave;