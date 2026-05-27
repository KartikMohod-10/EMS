import {
  useState,
} from "react";

import UserSidebar
from "./UserSidebar";

import {
  FaBars,
} from "react-icons/fa";

const UserLayout = ({
  children,
}) => {

  const [isOpen, setIsOpen] =
    useState(false);








  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* MOBILE OVERLAY */}
      {
        isOpen && (

          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() =>
              setIsOpen(false)
            }
          />
        )
      }









      {/* SIDEBAR */}
      <UserSidebar
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />









      {/* MAIN */}
      <div className="flex-1 w-full">

        {/* TOPBAR */}
        <div className="bg-teal-600 text-white px-4 py-4 flex justify-between items-center shadow-md">

          {/* LEFT */}
          <div className="flex items-center gap-4">

            {/* HAMBURGER */}
            <button
              className="lg:hidden text-2xl"
              onClick={() =>
                setIsOpen(true)
              }
            >
              <FaBars />
            </button>










            <h1 className="text-xl md:text-2xl font-bold">
              Employee Panel
            </h1>

          </div>










          {/* LOGOUT */}
          <button
            onClick={() => {

              localStorage.removeItem(
                "user"
              );

              window.location.href = "/";
            }}
            className="bg-[#061339] hover:bg-slate-800 px-4 py-2 rounded-lg cursor-pointer"
          >
            Logout
          </button>

        </div>










        {/* CONTENT */}
        <div className="p-4 md:p-6">

          {children}

        </div>

      </div>

    </div>
  );
};

export default UserLayout;