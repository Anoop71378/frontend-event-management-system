import { useState } from "react";
import axios from "axios";
import { setAuth } from "../utils/setAuth.jsx";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/api/login",
        form
      );

      console.log(res.data); // 🔍 debug

      setAuth(res.data); // save token + user

      //  role-based redirect
      if (res.data.user.role === "1") {
        navigate("/admin");
      } else {
        navigate("/");
      }

    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 space-y-5"
      >
        <h2 className="text-2xl font-semibold text-gray-800 text-center">
          Welcome Back
        </h2>

        {/* Email */}
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Password */}
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-lg transition duration-200"
        >
          Login
        </button>

        <div className="flex flex-col items-end gap-2">
          <Link
            to="/signup"
            className="text-blue-600 hover:text-blue-800 hover:underline font-medium"
          >
            Sign-up page
          </Link>


          <Link
            to="/forgot-password"
            className="text-blue-600 hover:text-blue-800 hover:underline font-medium"
          >
            Forgot Password?
          </Link>
          </div>
      </form>
    </div>
  );
}

export default Login;




