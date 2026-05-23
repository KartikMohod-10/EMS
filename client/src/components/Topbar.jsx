const Topbar = () => {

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
    <div className="bg-teal-600 text-white p-4 flex flex-col md:flex-row justify-between items-center gap-4 w-full overflow-hidden">

      <h1 className="text-2xl md:text-4xl font-bold break-words text-center md:text-left">
        Welcome,
        {" "}
        {user?.user?.name || "Admin"}
      </h1>








      <button
        onClick={logoutHandler}
        className="bg-slate-800 px-4 py-2 rounded hover:bg-slate-900 cursor-pointer"
      >
        Logout
      </button>

    </div>
  );
};

export default Topbar;