import Employee from "../models/Employee.js";



// ADD EMPLOYEE
export const addEmployee =
async (req, res) => {

  try {

    const employee =
      await Employee.create(req.body);

    res.status(201).json(employee);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};









// GET ALL EMPLOYEES
export const getEmployees =
async (req, res) => {

  try {

    const employees =
      await Employee.find();

    res.status(200).json(
      employees
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};









// GET SINGLE EMPLOYEE
export const getEmployeeById =
async (req, res) => {

  try {

    const employee =
      await Employee.findById(
        req.params.id
      );








    if (!employee) {

      return res.status(404).json({
        message:
          "Employee Not Found",
      });
    }








    res.status(200).json(
      employee
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};









// UPDATE EMPLOYEE
export const updateEmployee =
async (req, res) => {

  try {

    const employee =
      await Employee.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );








    res.status(200).json(
      employee
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};









// DELETE EMPLOYEE
export const deleteEmployee =
async (req, res) => {

  try {

    await Employee.findByIdAndDelete(
      req.params.id
    );








    res.status(200).json({
      message:
        "Employee Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};