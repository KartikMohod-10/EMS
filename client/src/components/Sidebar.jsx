import {
  FaTachometerAlt,
  FaUsers,
  FaBuilding,
  FaMoneyBill,
  FaCog,
} from "react-icons/fa";

import { MdOutlineEventNote } from "react-icons/md";

import { Link } from "react-router-dom";

const Sidebar = () => {

  return (
    <div className="w-full lg:w-[240px] bg-slate-900 text-white shrink-0">

      {/* LOGO */}
      <div className="bg-teal-600 p-5 text-3xl font-bold text-center">
        Employee MS
      </div>






      {/* MENU */}
      <ul className="p-4 space-y-2">

        <Link to="/dashboard">
          <li className="bg-teal-600 p-3 rounded flex items-center gap-3 cursor-pointer hover:bg-teal-700 transition">

            <FaTachometerAlt />
            Dashboard

          </li>
        </Link>








        <Link to="/employees">
          <li className="hover:bg-slate-700 p-3 rounded flex items-center gap-3 cursor-pointer transition">

            <FaUsers />
            Employees

          </li>
        </Link>








        <Link to="/departments">
          <li className="hover:bg-slate-700 p-3 rounded flex items-center gap-3 cursor-pointer transition">

            <FaBuilding />
            Departments

          </li>
        </Link>








        <Link to="/leaves">
          <li className="hover:bg-slate-700 p-3 rounded flex items-center gap-3 cursor-pointer transition">

            <MdOutlineEventNote />
            Leaves

          </li>
        </Link>








        <Link to="/salary">
          <li className="hover:bg-slate-700 p-3 rounded flex items-center gap-3 cursor-pointer transition">

            <FaMoneyBill />
            Salary

          </li>
        </Link>








        <Link to="/settings">
          <li className="hover:bg-slate-700 p-3 rounded flex items-center gap-3 cursor-pointer transition">

            <FaCog />
            Setting

          </li>
        </Link>

      </ul>

    </div>
  );
};

export default Sidebar;