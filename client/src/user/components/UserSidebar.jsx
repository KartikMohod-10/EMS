import {
  FaTachometerAlt,
  FaUser,
  FaMoneyBill,
  FaCog,
  FaTimes,
} from "react-icons/fa";

import {
  MdOutlineEventNote,
} from "react-icons/md";

import {
  Link,
  useLocation,
} from "react-router-dom";

const UserSidebar = ({
  isOpen,
  setIsOpen,
}) => {

  const location =
    useLocation();








  const menuItems = [

    {
      name: "Dashboard",
      path: "/user-dashboard",
      icon: <FaTachometerAlt />,
    },

    {
      name: "My Profile",
      path: "/my-profile",
      icon: <FaUser />,
    },

    {
      name: "Leave",
      path: "/user-leaves",
      icon: <MdOutlineEventNote />,
    },

    {
      name: "Salary",
      path: "/user-salary",
      icon: <FaMoneyBill />,
    },

    {
      name: "Setting",
      path: "/user-settings",
      icon: <FaCog />,
    },
  ];









  return (

    <div
      className={`

        fixed lg:static top-0 left-0 z-50

        h-screen w-[250px]

        bg-[#061339] text-white

        transform transition-transform duration-300

        ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }
      `}
    >

      {/* LOGO */}
      <div className="bg-teal-600 p-5 flex justify-between items-center">

        <h1 className="text-3xl font-bold">
          Employee MS
        </h1>








        {/* CLOSE */}
        <button
          className="lg:hidden text-2xl"
          onClick={() =>
            setIsOpen(false)
          }
        >
          <FaTimes />
        </button>

      </div>









      {/* MENU */}
      <ul className="p-4 space-y-3">

        {
          menuItems.map((item) => (

            <Link
              key={item.path}
              to={item.path}
              onClick={() =>
                setIsOpen(false)
              }
            >

              <li
                className={`

                  p-3 rounded-lg flex items-center gap-3 cursor-pointer transition-all duration-300

                  ${
                    location.pathname === item.path
                      ? "bg-teal-600"
                      : "hover:bg-slate-700"
                  }
                `}
              >

                {item.icon}

                {item.name}

              </li>

            </Link>
          ))
        }

      </ul>

    </div>
  );
};

export default UserSidebar;