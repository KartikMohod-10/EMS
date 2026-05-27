import Leave from "../models/Leave.js";



// APPLY LEAVE
export const applyLeave =
async (req, res) => {

  try {

    const leave =
      await Leave.create(
        req.body
      );

    res.status(201).json(
      leave
    );

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });
  }
};








// GET ALL
export const getLeaves =
async (req, res) => {

  try {

    const leaves =
      await Leave.find();

    res.status(200).json(
      leaves
    );

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });
  }
};








// UPDATE STATUS
export const updateLeaveStatus =
async (req, res) => {

  try {

    const leave =
      await Leave.findByIdAndUpdate(

        req.params.id,

        {
          status:
            req.body.status,
        },

        {
          new: true,
        }
      );



    res.status(200).json(
      leave
    );

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });
  }
};