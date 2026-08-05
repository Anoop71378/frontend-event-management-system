import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


export default function ResetPassword() {
   const [form, setForm] = useState({
    email: "",
    otp: "",
    newPassword: "",
   });

     const navigate = useNavigate()


   const handleSubmit = async() => {
    try {
          const res = await axios.post("http://localhost:3000/api/reset-password", form )

          alert(res.data.message);

       navigate("/")
    } catch (error) {
      alert(error.response?.data?.message);
      
    }
   };
 return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center px-4 py-10">
    <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
      
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto bg-indigo-100 rounded-full flex items-center justify-center mb-4">
          🔒
        </div>

        <h2 className="text-3xl font-bold text-gray-800">
          Reset Password
        </h2>

        <p className="text-gray-500 mt-2">
          Enter your email, OTP, and new password to reset your account.
        </p>
      </div>

      {/* Form */}
      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            OTP Code
          </label>
          <input
            type="text"
            placeholder="Enter OTP"
            onChange={(e) =>
              setForm({ ...form, otp: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            New Password
          </label>
          <input
            type="password"
            placeholder="Enter new password"
            onChange={(e) =>
              setForm({ ...form, newPassword: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md"
        >
          Reset Password
        </button>
      </div>

    
    </div>
  </div>
);
}