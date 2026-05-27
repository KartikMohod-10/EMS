import {
  useState,
} from "react";

import axios from "axios";

import toast from "react-hot-toast";

import UserLayout
from "../components/UserLayout";

const UserSettings = () => {

  const storedUser =
    localStorage.getItem("user");








  const user =
    storedUser
      ? JSON.parse(storedUser)
      : null;








  const [formData, setFormData] =
    useState({

      oldPassword: "",

      newPassword: "",

      confirmPassword: "",
    });









  // CHANGE
  const handleChange =
    (e) => {

      setFormData({

        ...formData,

        [e.target.name]:
          e.target.value,
      });
    };









  // SUBMIT
  const handleSubmit =
    async (e) => {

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

            userId:
              user?.user?.id,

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
          error.response?.data?.message
        );
      }
    };









  return (
    <UserLayout>

      <div className="flex justify-center items-center min-h-[80vh]">

        <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">

          <h1 className="text-3xl font-bold mb-6">
            Change Password
          </h1>








          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >

            {/* OLD */}
            <input
              type="password"
              name="oldPassword"
              placeholder="Old Password"
              value={
                formData.oldPassword
              }
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />








            {/* NEW */}
            <input
              type="password"
              name="newPassword"
              placeholder="New Password"
              value={
                formData.newPassword
              }
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />








            {/* CONFIRM */}
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={
                formData.confirmPassword
              }
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />








            {/* BTN */}
            <button
              className="w-full bg-teal-600 hover:bg-teal-700 text-white p-3 rounded-lg"
            >
              Change Password
            </button>

          </form>

        </div>

      </div>

    </UserLayout>
  );
};

export default UserSettings;