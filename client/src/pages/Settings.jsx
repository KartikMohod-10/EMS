import { useState } from "react";

import Layout from "../components/Layout";

import axios from "axios";
import toast from "react-hot-toast";

const Settings = () => {

  let user = null;

  try {

    const storedUser =
      localStorage.getItem("user");

    if (storedUser) {
      user = JSON.parse(storedUser);
    }

  } catch (error) {

    localStorage.removeItem("user");
  }








  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });








  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };









  const handleSubmit = async (e) => {

    e.preventDefault();






    if (
      formData.newPassword !==
      formData.confirmPassword
    ) {
      return toast.error(
        "Passwords do not match"
      );
    }








    try {

      await axios.put(
        "http://localhost:5000/api/auth/change-password",
        {
          userId: user?.user?.id,

          oldPassword:
            formData.oldPassword,

          newPassword:
            formData.newPassword,
        }
      );

      toast.success(
        "Password Updated"
      );






      setFormData({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Something went wrong"
      );
    }
  };












  return (
    <Layout>

      <div className="flex justify-center items-center min-h-[80vh]">

        <div className="bg-white shadow-xl rounded-xl w-full max-w-md p-5 md:p-8">

          {/* TITLE */}
          <h1 className="text-2xl md:text-3xl font-bold text-center mb-6">
            Change Password
          </h1>









          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >

            {/* OLD PASSWORD */}
            <input
              type="password"
              name="oldPassword"
              placeholder="Old Password"
              value={formData.oldPassword}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-teal-600"
            />









            {/* NEW PASSWORD */}
            <input
              type="password"
              name="newPassword"
              placeholder="New Password"
              value={formData.newPassword}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-teal-600"
            />


            {/* CONFIRM PASSWORD */}
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:border-teal-600"
            />


            {/* BUTTON */}
            <button
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-700 transition text-white p-3 rounded-lg cursor-pointer"
            >
              Change Password
            </button>

          </form>

        </div>

      </div>

    </Layout>
  );
};

export default Settings;