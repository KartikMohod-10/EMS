import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

import Layout from "../components/Layout";

import toast from "react-hot-toast";

const Leaves = () => {

  const [leaves, setLeaves] =
    useState([]);








  const [search, setSearch] =
    useState("");








  // FETCH
  const fetchLeaves =
    async () => {

      const { data } =
        await axios.get(
          "http://localhost:5000/api/leaves/all"
        );

      setLeaves(data);
    };








  useEffect(() => {

    fetchLeaves();

  }, []);









  // STATUS
  const updateStatus =
    async (id, status) => {

      try {

        await axios.put(
          `http://localhost:5000/api/leaves/status/${id}`,
          { status }
        );








        toast.success(
          `Leave ${status}`
        );








        fetchLeaves();

      } catch (error) {

        console.log(error);
      }
    };









  const filteredLeaves =
    leaves.filter((item) =>
      item.employeeId
        .toLowerCase()
        .includes(search.toLowerCase())
    );









  return (
    <Layout>

      <div className="bg-white rounded-xl shadow-lg p-6">

        {/* TOP */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">

          <h1 className="text-3xl font-bold">
            Manage Leaves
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
            className="border p-3 rounded-lg"
          />

        </div>









        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[1000px]">

            <thead className="bg-gray-100">

              <tr>

                <th className="p-4">
                  Emp ID
                </th>

                <th className="p-4">
                  Name
                </th>

                <th className="p-4">
                  Leave Type
                </th>

                <th className="p-4">
                  Department
                </th>

                <th className="p-4">
                  Days
                </th>

                <th className="p-4">
                  Status
                </th>

                <th className="p-4">
                  Action
                </th>

              </tr>

            </thead>










            <tbody>

              {
                filteredLeaves.map((item) => (

                  <tr
                    key={item._id}
                    className="border-t text-center"
                  >

                    <td className="p-4">
                      {item.employeeId}
                    </td>

                    <td className="p-4">
                      {item.name}
                    </td>

                    <td className="p-4">
                      {item.leaveType}
                    </td>

                    <td className="p-4">
                      {item.department}
                    </td>

                    <td className="p-4">
                      {item.days}
                    </td>

                    <td className="p-4 font-bold">
                      {item.status}
                    </td>


                    <td className="p-4">

                      <div className="flex justify-center gap-2">

                        <button
                          onClick={() =>
                            updateStatus(
                              item._id,
                              "Approved"
                            )
                          }
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
                        >
                          Approve
                        </button>








                        <button
                          onClick={() =>
                            updateStatus(
                              item._id,
                              "Rejected"
                            )
                          }
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                        >
                          Reject
                        </button>

                      </div>

                    </td>

                  </tr>
                ))
              }

            </tbody>

          </table>

        </div>

      </div>

    </Layout>
  );
};

export default Leaves;