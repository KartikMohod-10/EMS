import mongoose from "mongoose";

const salarySchema =
  new mongoose.Schema({

    employeeId: {
      type: String,
      required: true,
    },

    employeeName: {
      type: String,
      required: true,
    },

    department: {
      type: String,
      required: true,
    },

    basicSalary: {
      type: Number,
      required: true,
    },

    allowances: {
      type: Number,
      required: true,
    },

    deductions: {
      type: Number,
      required: true,
    },

    total: {
      type: Number,
      required: true,
    },

    payDate: {
      type: String,
      required: true,
    },

  }, {
    timestamps: true,
  });

const Salary =
  mongoose.model(
    "Salary",
    salarySchema
  );

export default Salary;