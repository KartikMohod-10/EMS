import {
  useEffect,
  useState,
} from "react";

import Layout from "../components/Layout";

import axios from "axios";

import {
  useParams,
  useNavigate,
} from "react-router-dom";



const ViewEmployee = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] =
    useState(null);

  const fetchEmployee =
    async () => {

      const { data } =
        await axios.get(
          `http://localhost:5000/api/employees/${id}`
        );

      setEmployee(data);
    };


  useEffect(() => {

    fetchEmployee();

  }, []);


  return (
    <Layout>

      {
        employee && (

          <div className="bg-white rounded-xl shadow-lg p-6 max-w-4xl mx-auto">

            <div className="flex justify-between items-center mb-8">

              <h1 className="text-3xl font-bold">
                Employee Details
              </h1>



              <button
                onClick={() =>
                  navigate("/employees")
                }
                className="bg-gray-700 hover:bg-gray-800 text-white px-5 py-2 rounded-lg cursor-pointer"
              >
                Back
              </button>

            </div>








            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

              {/* IMAGE */}
              <div className="flex justify-center">

                <img
                  src={employee.image}
                  alt=""
                  className="w-72 h-72 rounded-full object-cover border"
                />

              </div>









              {/* DETAILS */}
              <div className="space-y-4 text-lg">

                <p>
                  <strong>Name:</strong>
                  {" "}
                  {employee.name}
                </p>








                <p>
                  <strong>Employee ID:</strong>
                  {" "}
                  {employee.employeeId}
                </p>








                <p>
                  <strong>Date of Birth:</strong>
                  {" "}
                  {employee.dob}
                </p>








                <p>
                  <strong>Gender:</strong>
                  {" "}
                  {employee.gender}
                </p>








                <p>
                  <strong>Department:</strong>
                  {" "}
                  {employee.department}
                </p>








                <p>
                  <strong>Marital Status:</strong>
                  {" "}
                  {employee.maritalStatus}
                </p>

              </div>

            </div>

          </div>
        )
      }

    </Layout>
  );
};

export default ViewEmployee;