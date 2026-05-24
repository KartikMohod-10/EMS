import { useState } from "react";

import Layout from "../components/Layout";

import axios from "axios";

import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";

const AddEmployee = () => {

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









  // HANDLE CHANGE
  const handleChange =
    (e) => {

      setFormData({
        ...formData,
        [e.target.name]:
          e.target.value,
      });
    };










  // VALIDATION
  const validateForm = () => {

    if (!formData.name)
      return toast.error(
        "Please enter employee name"
      );

    if (!formData.email)
      return toast.error(
        "Please enter employee email"
      );

    if (!formData.employeeId)
      return toast.error(
        "Please enter employee ID"
      );

    if (!formData.dob)
      return toast.error(
        "Please select date of birth"
      );

    if (!formData.gender)
      return toast.error(
        "Please select gender"
      );

    if (!formData.maritalStatus)
      return toast.error(
        "Please select marital status"
      );

    if (!formData.designation)
      return toast.error(
        "Please enter designation"
      );

    if (!formData.department)
      return toast.error(
        "Please enter department"
      );

    if (!formData.salary)
      return toast.error(
        "Please enter salary"
      );

    if (!formData.password)
      return toast.error(
        "Please enter password"
      );

    if (!image)
      return toast.error(
        "Please upload employee image"
      );

    return true;
  };









  // SUBMIT
  const handleSubmit =
    async (e) => {

      e.preventDefault();

      const isValid =
        validateForm();

      if (!isValid) return;








      try {

        await axios.post(
          "http://localhost:5000/api/employees/add",
          {
            ...formData,
            image,
          }
        );








        toast.success(
          "Employee Added Successfully"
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

        <h1 className="text-3xl font-bold mb-8">
          Add New Employee
        </h1>








        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >

          {/* NAME */}
          <div>

            <label className="font-semibold">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter employee full name"
              value={formData.name}
              onChange={handleChange}
              className="border w-full p-3 rounded-lg mt-2"
            />

          </div>









          {/* EMAIL */}
          <div>

            <label className="font-semibold">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="example@gmail.com"
              value={formData.email}
              onChange={handleChange}
              className="border w-full p-3 rounded-lg mt-2"
            />

          </div>









          {/* EMPLOYEE ID */}
          <div>

            <label className="font-semibold">
              Employee ID
            </label>

            <input
              type="text"
              name="employeeId"
              placeholder="EMP101"
              value={formData.employeeId}
              onChange={handleChange}
              className="border w-full p-3 rounded-lg mt-2"
            />

          </div>









          {/* DOB */}
          <div>

            <label className="font-semibold">
              Date of Birth
            </label>

            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              className="border w-full p-3 rounded-lg mt-2"
            />

          </div>









          {/* GENDER */}
          <div>

            <label className="font-semibold">
              Gender
            </label>

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="border w-full p-3 rounded-lg mt-2"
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

          </div>









          {/* MARITAL STATUS */}
          <div>

            <label className="font-semibold">
              Marital Status
            </label>

            <select
              name="maritalStatus"
              value={formData.maritalStatus}
              onChange={handleChange}
              className="border w-full p-3 rounded-lg mt-2"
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

          </div>









          {/* DESIGNATION */}
          <div>

            <label className="font-semibold">
              Designation
            </label>

            <input
              type="text"
              name="designation"
              placeholder="Frontend Developer"
              value={formData.designation}
              onChange={handleChange}
              className="border w-full p-3 rounded-lg mt-2"
            />

          </div>









          {/* DEPARTMENT */}
          <div>

            <label className="font-semibold">
              Department
            </label>

            <input
              type="text"
              name="department"
              placeholder="IT Department"
              value={formData.department}
              onChange={handleChange}
              className="border w-full p-3 rounded-lg mt-2"
            />

          </div>









          {/* SALARY */}
          <div>

            <label className="font-semibold">
              Salary
            </label>

            <input
              type="number"
              name="salary"
              placeholder="30000"
              value={formData.salary}
              onChange={handleChange}
              className="border w-full p-3 rounded-lg mt-2"
            />

          </div>









          {/* PASSWORD */}
          <div>

            <label className="font-semibold">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Minimum 6 characters"
              value={formData.password}
              onChange={handleChange}
              className="border w-full p-3 rounded-lg mt-2"
            />

          </div>









          {/* IMAGE */}
          <div className="md:col-span-2">

            <label className="font-semibold">
              Upload Employee Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="border w-full p-3 rounded-lg mt-2"
            />

          </div>










          {/* BUTTON */}
          <button
            className="bg-teal-600 hover:bg-teal-700 text-white p-3 rounded-lg md:w-[250px]"
          >
            Add Employee
          </button>

        </form>

      </div>

    </Layout>
  );
};

export default AddEmployee;