import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { FaUser } from "react-icons/fa";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/");
          return;
        }

        const { data } = await axios.get(
          "http://localhost:3000/api/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (data.success) {
          setUser(data.user);
        } else {
          setError("Failed to load profile");
        }
      } catch (err) {
        setError(
          err.response?.data?.message || "Something went wrong"
        );

        // if token is invalid, force logout
        localStorage.removeItem("token");
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  if (loading) {
    return (
      <div className="text-center mt-10 text-gray-600">
        Loading profile...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-10 text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-fit flex items-center justify-center bg-gradient-to-br from-gray-100 via-white to-gray-100 px-4 py-10">

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md shadow-xl rounded-3xl p-8 border border-gray-100">

        {/* Header */}


        <div className="mb-6 flex justify-center">
          <div className="w-16 h-16 rounded-full bg-blue-500 text-white shadow-md flex items-center justify-center">
            <FaUser className="text-xl" />
          </div>
        </div>

        {user && (
          <div className="space-y-5 text-gray-700">

            <div className="flex justify-between items-center py-3 px-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition">
              <span className="font-medium text-gray-600">Name</span>
              <span className="font-semibold text-gray-800">{user.name}</span>
            </div>

            <div className="flex justify-between items-center py-3 px-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition">
              <span className="font-medium text-gray-600">Email</span>
              <span className="font-semibold text-gray-800">{user.email}</span>
            </div>

            <div className="flex justify-between items-center py-3 px-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition">
              <span className="font-medium text-gray-600">ID</span>
              <span className="text-xs break-all text-gray-500">{user._id}</span>
            </div>

            <div className="flex justify-between items-center py-3 px-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition">
              <span className="font-medium text-gray-600">Role</span>
              <span className="capitalize font-semibold text-gray-800">
                {user.role}
              </span>
            </div>

            {user.role !== "admin" && (
              <Link
                to="/change-password"
                className="block py-3 px-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition text-center text-blue-600 hover:text-blue-800 hover:underline font-medium"
              >
                Change Password
              </Link>
            )}
          </div>
        )}



      </div>
    </div>
  );
}