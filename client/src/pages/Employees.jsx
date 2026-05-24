import {
  useEffect,
  useState,
} from "react";

import Layout from "../components/Layout";

import axios from "axios";

import {
  FaEye,
  FaEdit,
  FaMoneyBill,
  FaTrash,
  FaPlus,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Employees = () => {

  const [employees, setEmployees] =
    useState([]);

  const [search, setSearch] =
    useState("");


  // GET EMPLOYEES
  const fetchEmployees =
    async () => {

      try {

        const { data } =
          await axios.get(
            "http://localhost:5000/api/employees/all"
          );

        setEmployees(data);

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {

    fetchEmployees();

  }, []);


  // DELETE EMPLOYEE
  const deleteHandler =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Delete Employee?"
        );

      if (!confirmDelete) return;


      try {

        await axios.delete(
          `http://localhost:5000/api/employees/delete/${id}`
        );

        fetchEmployees();

      } catch (error) {

        console.log(error);
      }
    };


  // SEARCH
  const filteredEmployees =
    employees.filter((employee) =>
      employee.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <Layout>

      {/* TOP */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">

        <h1 className="text-2xl md:text-4xl font-bold">
          Manage Employees
        </h1>

        <Link to="/add">

          <button className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-3 rounded-lg flex items-center gap-2 cursor-pointer">
            <FaPlus />

            Add New Employee

          </button>

        </Link>

      </div>


      {/* SEARCH */}
      <div className="mb-6">

        <input
          type="text"
          placeholder="Search Employee"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full md:w-[350px] border border-gray-300 p-3 rounded-lg outline-none focus:border-teal-600"
        />

      </div>


      {/* TABLE */}
      <div className="bg-white shadow-lg rounded-xl overflow-x-auto">

        <table className="w-full min-w-[900px]">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">
                S No
              </th>

              <th className="p-4 text-left">
                Image
              </th>

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                DOB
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
              filteredEmployees.length > 0 ? (

                filteredEmployees.map(
                  (employee, index) => (

                    <tr
                      key={employee._id}
                      className="border-t"
                    >

                      <td className="p-4">
                        {index + 1}
                      </td>








                      <td className="p-4">

                        <img
                          src={employee.image}
                          alt=""
                          className="w-12 h-12 rounded-full object-cover"
                        />

                      </td>








                      <td className="p-4">
                        {employee.name}
                      </td>








                      <td className="p-4">
                        {employee.dob}
                      </td>








                      <td className="p-4">
                        {employee.department}
                      </td>








                      <td className="p-4">

                        <div className="flex flex-wrap gap-2">

                          <Link
                            to={`/view-employee/${employee._id}`}
                          >

                            <button className="bg-blue-500 text-white px-3 py-2 rounded cursor-pointer">

                              View

                            </button>

                          </Link>










                          <Link
                            to={`/edit-employee/${employee._id}`}
                          >

                            <button className="bg-green-500 text-white px-3 py-2 rounded cursor-pointer">

                              Edit

                            </button>

                          </Link>










                          <Link
                            to={`/employee-salary/${employee._id}`}
                          >

                            <button className="bg-yellow-500 text-white px-3 py-2 rounded cursor-pointer">

                              Salary

                            </button>

                          </Link>










                          <Link
                            to={`/employee-leave/${employee._id}`}
                          >

                            <button className="bg-red-500 text-white px-3 py-2 rounded cursor-pointer">

                              Leave

                            </button>

                          </Link>

                        </div>

                      </td>

                    </tr>
                  )
                )

              ) : (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center p-6 text-gray-500"
                  >
                    No Employees Found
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

export default Employees;