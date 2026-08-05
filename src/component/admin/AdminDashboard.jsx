import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [data, setData] = useState({
    totalUsers: 0,
    totalEvents: 0,
    totalBookings: 0,
    totalRevenue: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:3000/api/admin/dashboard",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setData(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-xl shadow">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 lg:p-8">

      <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-6">
        Admin Dashboard
      </h2>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">

        <div className="bg-gray-50 p-4 sm:p-5 lg:p-6 rounded-xl border hover:bg-gray-100">
          <h3 className="text-sm lg:text-base text-gray-500">Users</h3>
          <p className="text-xl sm:text-2xl lg:text-3xl font-bold">
            {data.totalUsers}
          </p>
        </div>

        <div className="bg-gray-50 p-4 sm:p-5 lg:p-6 rounded-xl border hover:bg-gray-100">
          <h3 className="text-sm lg:text-base text-gray-500">Events</h3>
          <p className="text-xl sm:text-2xl lg:text-3xl font-bold">
            {data.totalEvents}
          </p>
        </div>

        <div className="bg-gray-50 p-4 sm:p-5 lg:p-6 rounded-xl border hover:bg-gray-100">
          <h3 className="text-sm lg:text-base text-gray-500">Bookings</h3>
          <p className="text-xl sm:text-2xl lg:text-3xl font-bold">
            {data.totalBookings}
          </p>
        </div>

        <div className="bg-gray-50 p-4 sm:p-5 lg:p-6 rounded-xl border hover:bg-gray-100">
          <h3 className="text-sm lg:text-base text-gray-500">Revenue</h3>
          <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-green-600">
            ₹ {data.totalRevenue}
          </p>
        </div>

      </div>
    </div>
  );
}