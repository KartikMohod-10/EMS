import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import UserLayout
from "../components/UserLayout";

const UserSalary = () => {

  const [salary, setSalary] =
    useState([]);








  // USER
  const storedUser =
    localStorage.getItem("user");

  const user =
    storedUser
      ? JSON.parse(storedUser)
      : null;









  // FETCH SALARY
  const fetchSalary =
    async () => {

      try {

        const { data } =
          await axios.get(
            "http://localhost:5000/api/salary/all"
          );








        // ONLY CURRENT USER SALARY
        const filteredSalary =
          data.filter(
            (item) =>
              item.employeeId ===
              user?.user?.employeeId
          );








        setSalary(
          filteredSalary
        );

      } catch (error) {

        console.log(error);
      }
    };








  useEffect(() => {

    fetchSalary();

  }, []);









  return (
    <UserLayout>

      <div className="bg-white rounded-xl shadow-lg p-6">

        <h1 className="text-3xl font-bold mb-6">
          My Salary History
        </h1>








        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px]">

            <thead className="bg-gray-100">

              <tr>

                <th className="p-4">
                  Salary
                </th>

                <th className="p-4">
                  Allowance
                </th>

                <th className="p-4">
                  Deduction
                </th>

                <th className="p-4">
                  Total
                </th>

                <th className="p-4">
                  Pay Date
                </th>

              </tr>

            </thead>










            <tbody>

              {
                salary.length > 0 ? (

                  salary.map((item) => (

                    <tr
                      key={item._id}
                      className="border-t text-center"
                    >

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
                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="5"
                      className="p-6 text-center text-gray-500"
                    >
                      No Salary History Found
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

export default UserSalary;