import {
  useEffect,
  useState,
} from "react";

import Layout from "../components/Layout";

import axios from "axios";

import toast from "react-hot-toast";

const Departments = () => {

  const [departments, setDepartments] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [department, setDepartment] =
    useState("");

  const [editId, setEditId] =
    useState(null);








  // FETCH
  const fetchDepartments =
    async () => {

      try {

        const { data } =
          await axios.get(
            "http://localhost:5000/api/departments/all"
          );

        setDepartments(data);

      } catch (error) {

        console.log(error);
      }
    };








  useEffect(() => {

    fetchDepartments();

  }, []);









  // ADD / UPDATE
  const submitHandler =
    async (e) => {

      e.preventDefault();








      if (!department) {

        return toast.error(
          "Please enter department"
        );
      }








      try {

        if (editId) {

          await axios.put(
            `http://localhost:5000/api/departments/update/${editId}`,
            {
              department,
            }
          );








          toast.success(
            "Department Updated"
          );








          setEditId(null);

        } else {

          await axios.post(
            "http://localhost:5000/api/departments/add",
            {
              department,
            }
          );








          toast.success(
            "Department Added"
          );
        }








        setDepartment("");

        fetchDepartments();

      } catch (error) {

        toast.error(
          error.response?.data?.message
        );
      }
    };









  // DELETE
  const deleteHandler =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Delete Department?"
        );

      if (!confirmDelete) return;








      try {

        await axios.delete(
          `http://localhost:5000/api/departments/delete/${id}`
        );








        toast.success(
          "Department Deleted"
        );








        fetchDepartments();

      } catch (error) {

        console.log(error);
      }
    };









  // EDIT
  const editHandler =
    (dept) => {

      setDepartment(
        dept.department
      );

      setEditId(dept._id);
    };









  // SEARCH
  const filteredDepartments =
    departments.filter((dept) =>
      dept.department
        .toLowerCase()
        .includes(search.toLowerCase())
    );









  return (
    <Layout>

      {/* TOP */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">

        <h1 className="text-2xl md:text-4xl font-bold">
          Manage Departments
        </h1>

      </div>









      {/* FORM */}
      <form
        onSubmit={submitHandler}
        className="flex flex-col md:flex-row gap-4 mb-6"
      >

        <input
          type="text"
          placeholder="Enter Department"
          value={department}
          onChange={(e) =>
            setDepartment(
              e.target.value
            )
          }
          className="border p-3 rounded-lg w-full md:w-[300px]"
        />








        <button
          className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-3 rounded-lg cursor-pointer"
        >

          {
            editId
              ? "Update Department"
              : "Add New Department"
          }

        </button>

      </form>









      {/* SEARCH */}
      <div className="mb-6">

        <input
          type="text"
          placeholder="Search By Department"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="border p-3 rounded-lg w-full md:w-[300px]"
        />

      </div>









      {/* TABLE */}
      <div className="bg-white rounded-xl shadow-lg overflow-x-auto">

        <table className="w-full min-w-[700px]">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">
                S No
              </th>

              <th className="p-4 text-left">
                Department
              </th>

              <th className="p-4 text-center">
                Action
              </th>

            </tr>

          </thead>










          <tbody>

            {
              filteredDepartments.length > 0 ? (

                filteredDepartments.map(
                  (dept, index) => (

                    <tr
                      key={dept._id}
                      className="border-t"
                    >

                      <td className="p-4">
                        {index + 1}
                      </td>








                      <td className="p-4">
                        {dept.department}
                      </td>








                      <td className="p-4">

                        <div className="flex justify-center gap-3">

                          {/* EDIT */}
                          <button
                            onClick={() =>
                              editHandler(dept)
                            }
                            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded cursor-pointer"
                          >
                            Edit
                          </button>










                          {/* DELETE */}
                          <button
                            onClick={() =>
                              deleteHandler(
                                dept._id
                              )
                            }
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded cursor-pointer"
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>
                  )
                )

              ) : (

                <tr>

                  <td
                    colSpan="3"
                    className="text-center p-6 text-gray-500"
                  >
                    No Departments Found
                  </td>

                </tr>
              )
            }

          </tbody>

        </table>

      </div>

    </Layout>
  );
};

export default Departments;