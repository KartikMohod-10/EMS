import { useState } from "react";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const Layout = ({ children }) => {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex w-full min-h-screen overflow-hidden">

      {/* SIDEBAR */}
      <Sidebar
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      {/* MAIN */}
      <div className="flex-1 w-full">

        <Topbar setIsOpen={setIsOpen} />

        <div className="w-full p-4 bg-gray-100">
          {children}
        </div>

      </div>

    </div>
  );
};

export default Layout;