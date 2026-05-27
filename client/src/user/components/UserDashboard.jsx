import UserLayout
from "../components/UserLayout";

const UserDashboard = () => {

  const storedUser =
    localStorage.getItem("user");








  const user =
    storedUser
      ? JSON.parse(storedUser)
      : null;








  return (
    <UserLayout>

      <div className="bg-white rounded-xl shadow-lg p-6">

        <h1 className="text-3xl md:text-5xl font-bold mb-4">

          Welcome,
          {" "}
          {user?.user?.name}

        </h1>








        <p className="text-gray-600 text-lg">

          Employee Dashboard

        </p>

      </div>









      {/* USER CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

        {/* EMPLOYEE ID */}
        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-xl font-semibold mb-2">
            Employee ID
          </h2>








          <p className="text-2xl font-bold text-teal-600">

            {
              user?.user?.employeeId
            }

          </p>

        </div>









        {/* DEPARTMENT */}
        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-xl font-semibold mb-2">
            Department
          </h2>








          <p className="text-2xl font-bold text-blue-600">

            {
              user?.user?.department
            }

          </p>

        </div>









        {/* DESIGNATION */}
        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-xl font-semibold mb-2">
            Designation
          </h2>








          <p className="text-2xl font-bold text-purple-600">

            {
              user?.user?.designation
            }

          </p>

        </div>

      </div>

    </UserLayout>
  );
};

export default UserDashboard;