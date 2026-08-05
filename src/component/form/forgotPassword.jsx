import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const navigate = useNavigate()
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3000/api/forgot-password", { email });
      alert(res.data.message);
      navigate("/reset-password")
    } catch (err) {
      alert(err.response.data.message);
    }
  };

return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center px-4">
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
      
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto bg-indigo-100 rounded-full flex items-center justify-center text-2xl mb-4">
          📧
        </div>

        <h2 className="text-3xl font-bold text-gray-800">
          Forgot Password
        </h2>

        <p className="text-gray-500 mt-2">
          Enter your registered email address and we'll send you an OTP to reset your password.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md"
        >
          Send OTP
        </button>
      </form>

      {/* Extra Info */}
      <div className="mt-6 border-t pt-4">
        <div className="flex items-start gap-2 text-sm text-gray-600">
          <span>🔐</span>
          <p>
            For security reasons, the OTP will expire in a few minutes.
          </p>
        </div>

        <div className="flex items-start gap-2 text-sm text-gray-600 mt-3">
          <span>📩</span>
          <p>
            Check your inbox and spam folder if you don't receive the email.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500">
          Remember your password?
         
        </p>
      </div>
    </div>
  </div>
);
};

export default ForgotPassword;

