import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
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