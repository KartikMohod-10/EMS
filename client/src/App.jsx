import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import ViewEmployee from "./pages/ViewEmployee";
import EditEmployee from "./pages/EditEmployee";
//import EmployeeSalary from "./pages/EmployeeSalary";
//import EmployeeLeave from "./pages/EmployeeLeave";
import Departments from "./pages/Departments";
import Settings from "./pages/Settings";

import { Toaster } from "react-hot-toast";

function App() {

  // SAFE USER GET
  let user = null;

  try {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      user = JSON.parse(storedUser);
    }
  } catch (error) {
    localStorage.removeItem("user");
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
              ? <Navigate to="/dashboard" />
              : <Login />
          }
        />





        {/* REGISTER */}
        <Route
          path="/register"
          element={<Register />}
        />






        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            user
              ? <Dashboard />
              : <Navigate to="/" />
          }
        />

        <Route path="/employees" element={<Employees />} />

        <Route path="/add" element={<AddEmployee />} />

        <Route
          path="/view-employee/:id"
          element={<ViewEmployee />}
        />

        <Route
          path="/edit-employee/:id"
          element={<EditEmployee />}
        />
/{/*
        <Route
          path="/employee-salary/:id"
          element={<EmployeeSalary />}
        />

        <Route
          path="/employee-leave/:id"
          element={<EmployeeLeave />}
        />
*/}

<Route
  path="/departments"
  element={<Departments />}
/>

        {/* SETTINGS */}
        <Route
          path="/settings"
          element={
            user
              ? <Settings />
              : <Navigate to="/" />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;