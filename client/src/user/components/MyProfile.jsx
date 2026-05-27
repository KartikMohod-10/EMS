import UserLayout
from "../components/UserLayout";

const MyProfile = () => {

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );








  return (
    <UserLayout>

      <div className="bg-white rounded-xl shadow-lg p-6 max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          My Profile
        </h1>








        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          {/* IMAGE */}
          <div className="flex justify-center">

            <img
              src={user?.user?.image}
              alt=""
              className="w-72 h-72 rounded-full object-cover"
            />

          </div>









          {/* DETAILS */}
          <div className="space-y-4 text-lg">

            <p>
              <strong>Name:</strong>
              {" "}
              {user?.user?.name}
            </p>








            <p>
              <strong>Email:</strong>
              {" "}
              {user?.user?.email}
            </p>








            <p>
              <strong>Department:</strong>
              {" "}
              {user?.user?.department}
            </p>








            <p>
              <strong>Designation:</strong>
              {" "}
              {user?.user?.designation}
            </p>

          </div>

        </div>

      </div>

    </UserLayout>
  );
};

export default MyProfile;