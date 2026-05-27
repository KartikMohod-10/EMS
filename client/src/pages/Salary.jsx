import {
  useEffect,
  useState,
} from "react";

import Layout from "../components/Layout";

import axios from "axios";

import toast from "react-hot-toast";

const Salary = () => {

  const [employees, setEmployees] =
    useState([]);

  const [salaryData, setSalaryData] =
    useState([]);

  const [search, setSearch] =
    useState("");








  const [formData, setFormData] =
    useState({
      department: "",
      employeeId: "",
      employeeName: "",
      basicSalary: "",
      allowances: "",
      deductions: "",
      payDate: "",
    });









  // FETCH EMPLOYEES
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









  // FETCH SALARY
  const fetchSalary =
    async () => {

      try {

        const { data } =
          await axios.get(
            "http://localhost:5000/api/salary/all"
          );

        setSalaryData(data);

      } catch (error) {

        console.log(error);
      }
    };








  useEffect(() => {

    fetchEmployees();

    fetchSalary();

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









  // HANDLE EMPLOYEE
  const handleEmployee =
    (e) => {

      const employee =
        employees.find(
          (emp) =>
            emp.employeeId ===
            e.target.value
        );








      setFormData({
        ...formData,

        employeeId:
          employee.employeeId,

        employeeName:
          employee.name,

        department:
          employee.department,
      });
    };









  // SUBMIT
  const handleSubmit =
    async (e) => {

      e.preventDefault();








      // VALIDATION
      if (!formData.employeeId) {

        return toast.error(
          "Please select employee"
        );
      }








      if (!formData.basicSalary) {

        return toast.error(
          "Please enter basic salary"
        );
      }








      if (
        Number(formData.basicSalary) <= 0
      ) {

        return toast.error(
          "Salary must be greater than 0"
        );
      }








      if (!formData.allowances) {

        return toast.error(
          "Please enter allowances"
        );
      }








      if (!formData.deductions) {

        return toast.error(
          "Please enter deductions"
        );
      }








      if (!formData.payDate) {

        return toast.error(
          "Please select pay date"
        );
      }








      // TOTAL
      const total =
        Number(
          formData.basicSalary
        ) +
        Number(
          formData.allowances
        ) -
        Number(
          formData.deductions
        );








      try {

        await axios.post(
          "http://localhost:5000/api/salary/add",
          {
            ...formData,
            total,
          }
        );








        toast.success(
          "Salary Added Successfully"
        );








        // REFRESH
        fetchSalary();








        // RESET FORM
        setFormData({
          department: "",
          employeeId: "",
          employeeName: "",
          basicSalary: "",
          allowances: "",
          deductions: "",
          payDate: "",
        });

      } catch (error) {

        toast.error(
          error.response?.data?.message ||
          "Something went wrong"
        );
      }
    };









  // SEARCH
  const filteredSalary =
    salaryData.filter((item) =>
      item.employeeId
        .toLowerCase()
        .includes(search.toLowerCase())
    );









  return (
    <Layout>

      {/* ADD SALARY */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

        <h1 className="text-3xl font-bold mb-6">
          Add New Salary
        </h1>








        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >

          {/* DEPARTMENT */}
          <div>

            <label className="font-semibold">
              Department
            </label>

            <input
              type="text"
              value={formData.department}
              readOnly
              placeholder="Department"
              className="border p-3 rounded-lg w-full mt-2 bg-gray-100"
            />

          </div>









          {/* EMPLOYEE */}
          <div>

            <label className="font-semibold">
              Employee
            </label>

            <select
              value={formData.employeeId}
              onChange={handleEmployee}
              className="border p-3 rounded-lg w-full mt-2"
            >

              <option value="">
                Select Employee
              </option>

              {
                employees.map((emp) => (

                  <option
                    key={emp._id}
                    value={
                      emp.employeeId
                    }
                  >
                    {emp.name}
                  </option>
                ))
              }

            </select>

          </div>









          {/* BASIC */}
          <div>

            <label className="font-semibold">
              Basic Salary
            </label>

            <input
              type="number"
              name="basicSalary"
              value={formData.basicSalary}
              placeholder="Insert Salary"
              onChange={handleChange}
              className="border p-3 rounded-lg w-full mt-2"
            />

          </div>









          {/* ALLOWANCE */}
          <div>

            <label className="font-semibold">
              Allowances
            </label>

            <input
              type="number"
              name="allowances"
              value={formData.allowances}
              placeholder="Monthly Allowances"
              onChange={handleChange}
              className="border p-3 rounded-lg w-full mt-2"
            />

          </div>









          {/* DEDUCTIONS */}
          <div>

            <label className="font-semibold">
              Deductions
            </label>

            <input
              type="number"
              name="deductions"
              value={formData.deductions}
              placeholder="Monthly Deductions"
              onChange={handleChange}
              className="border p-3 rounded-lg w-full mt-2"
            />

          </div>









          {/* DATE */}
          <div>

            <label className="font-semibold">
              Pay Date
            </label>

            <input
              type="date"
              name="payDate"
              value={formData.payDate}
              onChange={handleChange}
              className="border p-3 rounded-lg w-full mt-2"
            />

          </div>










          {/* BUTTON */}
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg md:w-[250px]"
          >
            Add Salary
          </button>

        </form>

      </div>









      {/* SALARY HISTORY */}
      <div className="bg-white rounded-xl shadow-lg p-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">

          <h1 className="text-3xl font-bold">
            Salary History
          </h1>








          <input
            type="text"
            placeholder="Search By Emp ID"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="border p-3 rounded-lg w-full md:w-[300px]"
          />

        </div>









        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px]">

            <thead className="bg-gray-100">

              <tr>

                <th className="p-4">
                  SNO
                </th>

                <th className="p-4">
                  EMP ID
                </th>

                <th className="p-4">
                  SALARY
                </th>

                <th className="p-4">
                  ALLOWANCE
                </th>

                <th className="p-4">
                  DEDUCTION
                </th>

                <th className="p-4">
                  TOTAL
                </th>

                <th className="p-4">
                  PAY DATE
                </th>

              </tr>

            </thead>










            <tbody>

              {
                filteredSalary.length > 0 ? (

                  filteredSalary.map(
                    (
                      item,
                      index
                    ) => (

                      <tr
                        key={item._id}
                        className="border-t text-center"
                      >

                        <td className="p-4">
                          {index + 1}
                        </td>

                        <td className="p-4">
                          {item.employeeId}
                        </td>

                        <td className="p-4">
                          ₹
                          {item.basicSalary}
                        </td>

                        <td className="p-4">
                          ₹
                          {item.allowances}
                        </td>

                        <td className="p-4">
                          ₹
                          {item.deductions}
                        </td>

                        <td className="p-4 font-bold text-green-600">
                          ₹
                          {item.total}
                        </td>

                        <td className="p-4">
                          {item.payDate}
                        </td>

                      </tr>
                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan="7"
                      className="p-6 text-center text-gray-500"
                    >
                      No Salary Data Found
                    </td>

                  </tr>
                )
              }

            </tbody>

          </table>

        </div>

      </div>

    </Layout>
  );
};

export default Salary;