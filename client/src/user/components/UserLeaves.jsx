import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import toast from "react-hot-toast";

import UserLayout
from "../components/UserLayout";

const UserLeaves = () => {

  // USER
  const user =
    JSON.parse(
      localStorage.getItem("user")
    );








  // STATES
  const [leaves, setLeaves] =
    useState([]);








  const [formData, setFormData] =
    useState({

      leaveType: "",

      fromDate: "",

      toDate: "",

      description: "",
    });









  // FETCH LEAVES
  const fetchLeaves =
    async () => {

      try {

        const { data } =
          await axios.get(
            "http://localhost:5000/api/leaves/all"
          );








        // ONLY CURRENT USER LEAVES
        const filteredLeaves =
          data.filter(
            (item) =>
              item.employeeId ===
              user?.user?.employeeId
          );








        setLeaves(
          filteredLeaves
        );

      } catch (error) {

        console.log(error);
      }
    };









  // LOAD
  useEffect(() => {

    fetchLeaves();

  }, []);









  // HANDLE CHANGE
  const handleChange =
    (e) => {

      setFormData({

        ...formData,

        [e.target.name]:
          e.target.value,
      });
    };









  // HANDLE SUBMIT
  const handleSubmit =
    async (e) => {

      e.preventDefault();








      // VALIDATION
      if (!formData.leaveType) {

        return toast.error(
          "Please select leave type"
        );
      }








      if (!formData.fromDate) {

        return toast.error(
          "Please select from date"
        );
      }








      if (!formData.toDate) {

        return toast.error(
          "Please select to date"
        );
      }








      if (!formData.description) {

        return toast.error(
          "Please enter description"
        );
      }








      // DATE VALIDATION
      const from =
        new Date(
          formData.fromDate
        );

      const to =
        new Date(
          formData.toDate
        );








      if (to < from) {

        return toast.error(
          "To date cannot be before From date"
        );
      }








      // DESCRIPTION VALIDATION
      if (
        formData.description.length < 5
      ) {

        return toast.error(
          "Description must be at least 5 characters"
        );
      }








      // DAYS CALCULATION
      const diffTime =
        Math.abs(to - from);








      const days =
        Math.ceil(
          diffTime /
          (
            1000 *
            60 *
            60 *
            24
          )
        ) + 1;








      try {

        await axios.post(
          "http://localhost:5000/api/leaves/apply",
          {

            employeeId:
              user?.user?.employeeId,

            name:
              user?.user?.name,

            department:
              user?.user?.department,

            leaveType:
              formData.leaveType,

            fromDate:
              formData.fromDate,

            toDate:
              formData.toDate,

            days,

            description:
              formData.description,
          }
        );








        toast.success(
          "Leave Applied Successfully"
        );








        // REFRESH TABLE
        fetchLeaves();








        // RESET FORM
        setFormData({

          leaveType: "",

          fromDate: "",

          toDate: "",

          description: "",
        });

      } catch (error) {

        toast.error(
          error.response?.data?.message ||
          "Something went wrong"
        );
      }
    };









  return (
    <UserLayout>

      {/* APPLY FORM */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

        <h1 className="text-2xl md:text-3xl font-bold mb-6">

          Apply Leave

        </h1>








        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >

          {/* LEAVE TYPE */}
          <div>

            <label className="font-semibold block mb-2">
              Leave Type
            </label>

            <select
              required
              name="leaveType"
              value={
                formData.leaveType
              }
              onChange={handleChange}
              className="border p-3 rounded-lg w-full"
            >

              <option value="">
                Select Leave Type
              </option>

              <option>
                Sick Leave
              </option>

              <option>
                Casual Leave
              </option>

              <option>
                Annual Leave
              </option>

            </select>

          </div>









          {/* FROM DATE */}
          <div>

            <label className="font-semibold block mb-2">
              From Date
            </label>

            <input
              required
              type="date"
              name="fromDate"
              value={
                formData.fromDate
              }
              onChange={handleChange}
              className="border p-3 rounded-lg w-full"
            />

          </div>









          {/* TO DATE */}
          <div>

            <label className="font-semibold block mb-2">
              To Date
            </label>

            <input
              required
              type="date"
              name="toDate"
              value={
                formData.toDate
              }
              onChange={handleChange}
              className="border p-3 rounded-lg w-full"
            />

          </div>









          {/* DESCRIPTION */}
          <div>

            <label className="font-semibold block mb-2">
              Description
            </label>

            <textarea
              required
              name="description"
              placeholder="Enter Leave Description"
              value={
                formData.description
              }
              onChange={handleChange}
              className="border p-3 rounded-lg w-full h-[120px]"
            />

          </div>









          {/* BUTTON */}
          <button
            className="bg-teal-600 hover:bg-teal-700 text-white p-3 rounded-lg md:w-[250px] h-[50px] mt-7"
          >
            Apply Leave
          </button>

        </form>

      </div>









      {/* LEAVE HISTORY */}
      <div className="bg-white rounded-xl shadow-lg p-6">

        <h1 className="text-2xl md:text-3xl font-bold mb-6">

          My Leaves

        </h1>








        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px]">

            <thead className="bg-gray-100">

              <tr>

                <th className="p-4">
                  Leave Type
                </th>

                <th className="p-4">
                  From
                </th>

                <th className="p-4">
                  To
                </th>

                <th className="p-4">
                  Days
                </th>

                <th className="p-4">
                  Description
                </th>

                <th className="p-4">
                  Status
                </th>

              </tr>

            </thead>










            <tbody>

              {
                leaves.length > 0 ? (

                  leaves.map((item) => (

                    <tr
                      key={item._id}
                      className="border-t text-center"
                    >

                      <td className="p-4">
                        {item.leaveType}
                      </td>








                      <td className="p-4">
                        {item.fromDate}
                      </td>








                      <td className="p-4">
                        {item.toDate}
                      </td>








                      <td className="p-4">
                        {item.days}
                      </td>








                      <td className="p-4">
                        {item.description}
                      </td>








                      <td
                        className={`p-4 font-bold

                          ${
                            item.status === "Approved"

                              ? "text-green-600"

                              : item.status === "Rejected"

                              ? "text-red-600"

                              : "text-yellow-600"
                          }
                        `}
                      >

                        {item.status}

                      </td>

                    </tr>
                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="6"
                      className="p-6 text-center text-gray-500"
                    >

                      No Leave History Found

                    </td>

                  </tr>
                )
              }

            </tbody>

          </table>

        </div>

      </div>

    </UserLayout>
  );
};

export default UserLeaves;