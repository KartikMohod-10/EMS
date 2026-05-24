import {
  useEffect,
  useState,
} from "react";

import Layout from "../components/Layout";

import axios from "axios";

import toast from "react-hot-toast";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

const EditEmployee = () => {

  const { id } = useParams();

  const navigate = useNavigate();








  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      employeeId: "",
      dob: "",
      gender: "",
      maritalStatus: "",
      designation: "",
      department: "",
      salary: "",
      password: "",
      image: "",
    });








  const [image, setImage] =
    useState("");









  // IMAGE TO BASE64
  const convertToBase64 =
    (file) => {

      return new Promise(
        (resolve, reject) => {

          const fileReader =
            new FileReader();

          fileReader.readAsDataURL(file);

          fileReader.onload =
            () => {

              resolve(
                fileReader.result
              );
            };

          fileReader.onerror =
            (error) => {

              reject(error);
            };
        }
      );
    };









  // HANDLE IMAGE
  const handleImage =
    async (e) => {

      const file =
        e.target.files[0];

      if (!file) return;

      const base64 =
        await convertToBase64(file);

      setImage(base64);
    };









  // FETCH EMPLOYEE
  const fetchEmployee =
    async () => {

      try {

        const { data } =
          await axios.get(
            `http://localhost:5000/api/employees/${id}`
          );

        setFormData(data);

        setImage(data.image);

      } catch (error) {

        console.log(error);
      }
    };








  useEffect(() => {

    fetchEmployee();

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









  // UPDATE EMPLOYEE
  const handleSubmit =
    async (e) => {

      e.preventDefault();








      try {

        await axios.put(
          `http://localhost:5000/api/employees/update/${id}`,
          {
            ...formData,
            image,
          }
        );








        toast.success(
          "Employee Updated Successfully"
        );








        navigate("/employees");

      } catch (error) {

        toast.error(
          error.response?.data?.message ||
          "Something went wrong"
        );
      }
    };












  return (
    <Layout>

      <div className="bg-white rounded-xl shadow-lg p-6">

        {/* TOP */}
        <div className="flex justify-between items-center mb-8">

          <h1 className="text-3xl font-bold">
            Edit Employee
          </h1>








          {/* BACK BUTTON */}
          <button
            onClick={() =>
              navigate("/employees")
            }
            className="bg-gray-700 hover:bg-gray-800 text-white px-5 py-2 rounded-lg cursor-pointer"
          >
            Back
          </button>

        </div>









        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >

          {/* NAME */}
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />








          {/* EMAIL */}
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />








          {/* EMPLOYEE ID */}
          <input
            type="text"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />








          {/* DOB */}
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />








          {/* GENDER */}
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >

            <option value="">
              Select Gender
            </option>

            <option value="Male">
              Male
            </option>

            <option value="Female">
              Female
            </option>

          </select>








          {/* STATUS */}
          <select
            name="maritalStatus"
            value={formData.maritalStatus}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >

            <option value="">
              Select Status
            </option>

            <option value="Single">
              Single
            </option>

            <option value="Married">
              Married
            </option>

          </select>








          {/* DESIGNATION */}
          <input
            type="text"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />








          {/* DEPARTMENT */}
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />








          {/* SALARY */}
          <input
            type="number"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />








          {/* PASSWORD */}
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />









          {/* IMAGE */}
          <div className="md:col-span-2">

            <label className="font-semibold">
              Upload New Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="border w-full p-3 rounded-lg mt-2"
            />

          </div>










          {/* IMAGE PREVIEW */}
          <div className="md:col-span-2">

            <img
              src={image}
              alt=""
              className="w-40 h-40 rounded-xl object-cover border"
            />

          </div>










          {/* BUTTON */}
          <button
            className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg md:w-[250px]"
          >
            Update Employee
          </button>

        </form>

      </div>

    </Layout>
  );
};

export default EditEmployee;