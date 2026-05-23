import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { registerUser } from "../services/authService";

import toast from "react-hot-toast";

const Register = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });




  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const data = await registerUser(formData);

    localStorage.setItem(
      "user",
      JSON.stringify(data)
    );

    toast.success("Registration Successful");

    window.location.href = "/dashboard";

  } catch (error) {

    toast.error(
      error.response?.data?.message
    );
  }
};




  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <div className="bg-white shadow-xl rounded-xl p-8 w-[400px]">

        <h1 className="text-3xl font-bold text-center text-teal-600 mb-6">
          Admin Register
        </h1>






        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            className="w-full border p-3 rounded mb-4"
            onChange={handleChange}
          />






          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            className="w-full border p-3 rounded mb-4"
            onChange={handleChange}
          />






          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            className="w-full border p-3 rounded mb-4"
            onChange={handleChange}
          />






          <button className="w-full bg-teal-600 text-white p-3 rounded">
            Register
          </button>

        </form>






        <p className="text-center mt-4">

          Already have account?

          <Link
            to="/"
            className="text-teal-600 ml-1"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
};

export default Register;