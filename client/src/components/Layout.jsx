import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const Layout = ({ children }) => {

  return (
    <div className="flex flex-col lg:flex-row min-h-screen overflow-x-hidden">

      {/* SIDEBAR */}
      <Sidebar />





      {/* MAIN CONTENT */}
      <div className="flex-1 w-full overflow-hidden">

        <Topbar />





        <div className="p-4 md:p-6 bg-gray-100 min-h-screen w-full">
          {children}
        </div>

      </div>

    </div>
  );
};

export default Layout;