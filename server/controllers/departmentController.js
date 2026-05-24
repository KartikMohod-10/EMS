import Department from "../models/Department.js";



// ADD
export const addDepartment =
async (req, res) => {

  try {

    const department =
      await Department.create(req.body);

    res.status(201).json(
      department
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};








// GET ALL
export const getDepartments =
async (req, res) => {

  try {

    const departments =
      await Department.find();

    res.status(200).json(
      departments
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};








// UPDATE
export const updateDepartment =
async (req, res) => {

  try {

    const department =
      await Department.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.status(200).json(
      department
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};








// DELETE
export const deleteDepartment =
async (req, res) => {

  try {

    await Department.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message:
        "Department Deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};