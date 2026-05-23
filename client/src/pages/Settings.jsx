import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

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

    } catch (error) {

      toast.error(
        error.response?.data?.message
      );
    }
  };








  return (
    <div className="flex">

      <Sidebar />







      <div className="flex-1">

        <Topbar />







        <div className="flex justify-center items-center h-[90vh] bg-gray-100">

          <div className="bg-white shadow-xl rounded-lg p-8 w-[400px]">

            <h1 className="text-3xl font-bold mb-6">
              Change Password
            </h1>








            <form onSubmit={handleSubmit}>

              <input
                type="password"
                name="oldPassword"
                placeholder="Old Password"
                className="w-full border p-3 rounded mb-4"
                onChange={handleChange}
              />


              <input
                type="password"
                name="newPassword"
                placeholder="New Password"
                className="w-full border p-3 rounded mb-4"
                onChange={handleChange}
              />


              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                className="w-full border p-3 rounded mb-4"
                onChange={handleChange}
              />








              <button className="w-full bg-teal-600 text-white p-3 rounded">
                Change Password
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Settings;