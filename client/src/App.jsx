import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import UserDashboard
  from "../../client/src/user/components/UserDashboard";

import MyProfile
  from "../../client/src/user/components/MyProfile";

import UserSalary
  from "../../client/src/user/components/UserSalary";

  import UserLeaves from "../../client/src/user/components/UserLeaves";

  import UserSettings from "../../client/src/user/components/UserSettings";

import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import ViewEmployee from "./pages/ViewEmployee";
import EditEmployee from "./pages/EditEmployee";
import leaves from "./pages/Leaves";

import Salary from "./pages/Salary";

import Departments from "./pages/Departments";

import Settings from "./pages/Settings";

import { Toaster } from "react-hot-toast";

function App() {

  // SAFE USER GET
  let user = null;

  try {

    const storedUser =
      localStorage.getItem("user");

    if (storedUser) {

      user = JSON.parse(
        storedUser
      );
    }

  } catch (error) {

    localStorage.removeItem(
      "user"
    );
  }








  return (

    <BrowserRouter>

      <Toaster />

      <Routes>

        {/* LOGIN */}
        <Route
          path="/"
          element={
            user
              ? (
                <Navigate
                  to="/dashboard"
                />
              )
              : (
                <Login />
              )
          }
        />








        {/* REGISTER */}
        <Route
          path="/register"
          element={<Register />}
        />



        {/* USER DASHBOARD */}
        <Route
          path="/user-dashboard"
          element={<UserDashboard />}
        />





        {/* MY PROFILE */}
        <Route
          path="/my-profile"
          element={<MyProfile />}
        />





        {/* USER SALARY */}
        <Route
          path="/user-salary"
          element={<UserSalary />}
        />

        <Route
          path="/user-leaves"
          element={<UserLeaves/>}
        />

        <Route
  path="/user-settings"
  element={<UserSettings />}
/>

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            user
              ? (
                <Dashboard />
              )
              : (
                <Navigate to="/" />
              )
          }
        />

        {/* EMPLOYEES */}
        <Route
          path="/employees"
          element={
            user
              ? (
                <Employees />
              )
              : (
                <Navigate to="/" />
              )
          }
        />


        {/* ADD EMPLOYEE */}
        <Route
          path="/add"
          element={
            user
              ? (
                <AddEmployee />
              )
              : (
                <Navigate to="/" />
              )
          }
        />



        {/* VIEW EMPLOYEE */}
        <Route
          path="/view-employee/:id"
          element={
            user
              ? (
                <ViewEmployee />
              )
              : (
                <Navigate to="/" />
              )
          }
        />


        {/* EDIT EMPLOYEE */}
        <Route
          path="/edit-employee/:id"
          element={
            user
              ? (
                <EditEmployee />
              )
              : (
                <Navigate to="/" />
              )
          }
        />



        {/* SALARY */}
        <Route
          path="/salary"
          element={
            user
              ? (
                <Salary />
              )
              : (
                <Navigate to="/" />
              )
          }
        />


        {/* DEPARTMENTS */}
        <Route
          path="/departments"
          element={
            user
              ? (
                <Departments />
              )
              : (
                <Navigate to="/" />
              )
          }
        />

     <Route
          path="/leaves"
          element={
            user
              ? (
                <leaves />
              )
              : (
                <Navigate to="/" />
              )
          }
        />
        {/* SETTINGS */}
        <Route
          path="/settings"
          element={
            user
              ? (
                <Settings />
              )
              : (
                <Navigate to="/" />
              )
          }
        />









      </Routes>

    </BrowserRouter>
  );
}

export default App;