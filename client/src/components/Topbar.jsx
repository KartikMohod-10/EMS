import { FaBars } from "react-icons/fa";

const Topbar = ({ setIsOpen }) => {

  let user = null;

  try {

    const storedUser =
      localStorage.getItem("user");

    if (storedUser) {
      user = JSON.parse(storedUser);
    }

  } catch (error) {

    localStorage.removeItem("user");
  }






  const logoutHandler = () => {

    localStorage.removeItem("user");

    window.location.href = "/";

  };


  return (
    <div className="bg-teal-600 text-white px-8  flex items-center justify-between">

      {/* LEFT */}
      <div className="flex items-center gap-3">

        {/* HAMBURGER */}
        <button
          className="lg:hidden text-xl"
          onClick={() => setIsOpen(true)}
        >
          <FaBars />
        </button>

        <h1 className="text-xl md:text-4xl px-4 font-bold">
          Welcome,
          {" "}
          {user?.user?.name || "Admin"}
        </h1>

      </div>

      {/* LOGOUT */}
      <button
        onClick={logoutHandler}
        className="bg-slate-800 hover:bg-slate-900 px-3 py-2 rounded text-sm cursor-pointer"
      >
        Logout
      </button>

    </div>
  );
};

export default Topbar;