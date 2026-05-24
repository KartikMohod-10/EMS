import {
  FaTachometerAlt,
  FaUsers,
  FaBuilding,
  FaMoneyBill,
  FaCog,
  FaTimes,
} from "react-icons/fa";

import { MdOutlineEventNote } from "react-icons/md";

import {
  Link,
  useLocation,
} from "react-router-dom";

const Sidebar = ({
  isOpen,
  setIsOpen,
}) => {

  const location = useLocation();




  // ACTIVE MENU STYLE
  const menuClass = (path) =>
    location.pathname === path
      ? "bg-teal-600"
      : "hover:bg-slate-700";






  return (
    <>
      {/* MOBILE OVERLAY */}
      {
        isOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsOpen(false)}
          />
        )
      }

      {/* SIDEBAR */}
      <div
        className={`
          fixed lg:static top-0 left-0 z-50
          h-[1000px] w-[220px]
          bg-[#061339] text-white
          transform transition-transform duration-300
          shrink-0

          ${isOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"}
        `}
      >

        {/* LOGO */}
        <div className="bg-teal-600 p-4 flex items-center justify-between">

          <h1 className="text-4xl font-bold leading-tight">
            Employee MS
          </h1>

          {/* CLOSE BTN */}
          <button
            className="lg:hidden text-xl"
            onClick={() => setIsOpen(false)}
          >
            <FaTimes />
          </button>

        </div>





        {/* MENU */}
        <ul className="p-3 space-y-2 text-[15px]">

          {/* DASHBOARD */}
          <Link to="/dashboard">

            <li
              className={`${menuClass("/dashboard")} p-3 rounded flex items-center gap-3 cursor-pointer transition`}
            >

              <FaTachometerAlt />

              Dashboard

            </li>

          </Link>









          {/* EMPLOYEES */}
          <Link to="/employees">

            <li
              className={`${menuClass("/employees")} p-3 rounded flex items-center gap-3 cursor-pointer transition`}
            >

              <FaUsers />

              Employees

            </li>

          </Link>









          {/* DEPARTMENTS */}
          <Link to="/departments">

            <li
              className={`${menuClass("/departments")} p-3 rounded flex items-center gap-3 cursor-pointer transition`}
            >

              <FaBuilding />

              Departments

            </li>

          </Link>









          {/* LEAVES */}
          <Link to="/leaves">

            <li
              className={`${menuClass("/leaves")} p-3 rounded flex items-center gap-3 cursor-pointer transition`}
            >

              <MdOutlineEventNote />

              Leaves

            </li>

          </Link>









          {/* SALARY */}
          <Link to="/salary">

            <li
              className={`${menuClass("/salary")} p-3 rounded flex items-center gap-3 cursor-pointer transition`}
            >

              <FaMoneyBill />

              Salary

            </li>

          </Link>



          {/* SETTINGS */}
          <Link to="/settings">

            <li
              className={`${menuClass("/settings")} p-3 rounded flex items-center gap-3 cursor-pointer transition`}
            >

              <FaCog />

              Setting

            </li>

          </Link>

        </ul>

      </div>
    </>
  );
};

export default Sidebar;