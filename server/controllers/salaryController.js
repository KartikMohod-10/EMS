import Salary from "../models/Salary.js";



// ADD SALARY
export const addSalary =
async (req, res) => {

  try {

    const salary =
      await Salary.create(req.body);

    res.status(201).json(
      salary
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};








// GET ALL
export const getSalaries =
async (req, res) => {

  try {

    const salaries =
      await Salary.find();

    res.status(200).json(
      salaries
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};