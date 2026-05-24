import Layout from "../components/Layout";

const Dashboard = () => {

  return (
    <Layout>

      {/* TITLE */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-6">
        Dashboard Overview
      </h1>







      {/* TOP CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-white rounded-lg shadow p-5 text-center">

          <h2 className="text-gray-500 font-semibold text-base">
            Total Employees
          </h2>

          <p className="text-3xl font-bold text-teal-600 mt-2">
            4
          </p>

        </div>








        <div className="bg-white rounded-lg shadow p-5 text-center">

          <h2 className="text-gray-500 font-semibold text-base">
            Total Departments
          </h2>

          <p className="text-3xl font-bold text-yellow-500 mt-2">
            3
          </p>

        </div>








        <div className="bg-white rounded-lg shadow p-5 text-center">

          <h2 className="text-gray-500 font-semibold text-base">
            Monthly Pay
          </h2>

          <p className="text-3xl font-bold text-red-500 mt-2">
            $1900
          </p>

        </div>

      </div>









      {/* LEAVE DETAILS */}
      <div className="mt-8">

        <h2 className="text-2xl font-bold text-center mb-6">
          Leave Details
        </h2>








        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div className="bg-white rounded-lg shadow p-5 text-center">

            <h2 className="text-gray-500 font-semibold">
              Leave Applied
            </h2>

            <p className="text-3xl font-bold text-teal-600 mt-2">
              2
            </p>

          </div>








          <div className="bg-white rounded-lg shadow p-5 text-center">

            <h2 className="text-gray-500 font-semibold">
              Leave Approved
            </h2>

            <p className="text-3xl font-bold text-green-600 mt-2">
              2
            </p>

          </div>








          <div className="bg-white rounded-lg shadow p-5 text-center">

            <h2 className="text-gray-500 font-semibold">
              Leave Pending
            </h2>

            <p className="text-3xl font-bold text-yellow-500 mt-2">
              1
            </p>

          </div>








          <div className="bg-white rounded-lg shadow p-5 text-center">

            <h2 className="text-gray-500 font-semibold">
              Leave Rejected
            </h2>

            <p className="text-3xl font-bold text-red-500 mt-2">
              1
            </p>

          </div>

        </div>

      </div>

    </Layout>
  );
};

export default Dashboard;