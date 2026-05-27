import User from "../models/user.js";

import Employee
from "../models/Employee.js";

import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";




// GENERATE JWT
const generateToken = (id) => {

  return jwt.sign(

    { id },

    process.env.JWT_SECRET,

    {
      expiresIn: "7d",
    }
  );
};









// ================= REGISTER ADMIN =================

export const register =
async (req, res) => {

  try {

    const {
      name,
      email,
      password,
    } = req.body;








    // VALIDATION
    if (
      !name ||
      !email ||
      !password
    ) {

      return res.status(400).json({
        message:
          "Please fill all fields",
      });
    }








    // EXISTING USER
    const existingUser =
      await User.findOne({
        email,
      });








    if (existingUser) {

      return res.status(400).json({
        message:
          "User already exists",
      });
    }








    // HASH PASSWORD
    const salt =
      await bcrypt.genSalt(10);








    const hashedPassword =
      await bcrypt.hash(
        password,
        salt
      );








    // CREATE ADMIN
    const user =
      await User.create({

        name,

        email,

        password:
          hashedPassword,

        role: "admin",

      });








    res.status(201).json({

      success: true,

      message:
        "Admin Registration Successful",

      token:
        generateToken(
          user._id
        ),

      user: {

        id: user._id,

        name: user.name,

        email: user.email,

        role: user.role,
      },
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });
  }
};









// ================= LOGIN =================

export const login =
async (req, res) => {

  try {

    const {
      email,
      password,
    } = req.body;








    // VALIDATION
    if (
      !email ||
      !password
    ) {

      return res.status(400).json({
        message:
          "Please fill all fields",
      });
    }








    // ================= ADMIN LOGIN =================

    const admin =
      await User.findOne({
        email,
      });








    if (admin) {

      const isMatch =
        await bcrypt.compare(
          password,
          admin.password
        );








      if (!isMatch) {

        return res.status(400).json({
          message:
            "Invalid Credentials",
        });
      }








      return res.status(200).json({

        success: true,

        message:
          "Admin Login Successful",

        token:
          generateToken(
            admin._id
          ),

        role: "admin",

        user: {

          id: admin._id,

          name: admin.name,

          email: admin.email,

          role: admin.role,
        },
      });
    }









    // ================= EMPLOYEE LOGIN =================

    const employee =
      await Employee.findOne({
        email,
      });








    if (!employee) {

      return res.status(400).json({
        message:
          "Invalid Credentials",
      });
    }








    // EMPLOYEE PASSWORD CHECK
    // (Plain password because employee password not hashed)

    if (
      password !==
      employee.password
    ) {

      return res.status(400).json({
        message:
          "Invalid Credentials",
      });
    }








    res.status(200).json({

      success: true,

      message:
        "Employee Login Successful",

      token:
        generateToken(
          employee._id
        ),

      role: "employee",

      user: {

        id: employee._id,

        name: employee.name,

        email: employee.email,

        employeeId:
          employee.employeeId,

        department:
          employee.department,

        designation:
          employee.designation,

        image:
          employee.image,

        role: "employee",
      },
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });
  }
};









// ================= CHANGE PASSWORD =================

export const changePassword =
async (req, res) => {

  try {

    const {
      userId,
      oldPassword,
      newPassword,
    } = req.body;








    const user =
      await User.findById(
        userId
      );








    if (!user) {

      return res.status(404).json({
        message:
          "User not found",
      });
    }








    const isMatch =
      await bcrypt.compare(
        oldPassword,
        user.password
      );








    if (!isMatch) {

      return res.status(400).json({
        message:
          "Old password incorrect",
      });
    }








    const salt =
      await bcrypt.genSalt(10);








    const hashedPassword =
      await bcrypt.hash(
        newPassword,
        salt
      );








    user.password =
      hashedPassword;








    await user.save();








    res.status(200).json({
      message:
        "Password Updated",
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });
  }
};