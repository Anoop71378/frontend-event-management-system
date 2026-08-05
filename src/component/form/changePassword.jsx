import { useState } from "react"
import axios from "axios";
import { useNavigate } from "react-router-dom";


export default function ChangePassword() {
    const [form, setForm] = useState({
        currentPassword: "",
        newPassword: "",
    });

     const navigate = useNavigate();
     
    const changePassword = async () => {
        try {
            const token = localStorage.getItem("token");
             if (!token) {
          navigate("/");
          return;
        }

            const res = await axios.post("http://localhost:3000/api/change-password", form,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert(res.data.message);



        } catch (error) {
            alert(
                error.response?.data?.message || "Somethings went wrong "
            );

        }
    }
   return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center px-4 py-10">
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto bg-indigo-100 rounded-full flex items-center justify-center text-2xl mb-4">
          🔑
        </div>

        <h2 className="text-3xl font-bold text-gray-800">
          Change Password
        </h2>

        <p className="text-gray-500 mt-2">
          Update your password to keep your account secure.
        </p>
      </div>

      {/* Form */}
      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Current Password
          </label>
          <input
            type="password"
            placeholder="Enter current password"
            onChange={(e) =>
              setForm({
                ...form,
                currentPassword: e.target.value,
              })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            New Password
          </label>
          <input
            type="password"
            placeholder="Enter new password"
            onChange={(e) =>
              setForm({
                ...form,
                newPassword: e.target.value,
              })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <button
          onClick={changePassword}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md"
        >
          Change Password
        </button>
      </div>

      {/* Password Requirements */}
      <div className="mt-6 border-t pt-4">
        <p className="text-sm font-medium text-gray-700 mb-2">
          Password Requirements
        </p>

        <ul className="space-y-1 text-sm text-gray-600">
          <li>✅ Minimum 8 characters</li>
          <li>✅ At least one uppercase letter</li>
          <li>✅ At least one number</li>
          <li>✅ At least one special character</li>
        </ul>
      </div>

    
    </div>
  </div>
);
}
