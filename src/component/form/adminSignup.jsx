import { useState } from "react";
import { setAuth } from "../utils/setAuth.jsx";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminSignUp() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "admin" // default fixed value
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post("http://localhost:3000/api/signup", form);

    console.log("RESPONSE:", res.data);
   localStorage.setItem("token",res.data.token);
    setAuth(res.data);

    if (res.data?.user?.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/");
    }

  } catch (err) {
    console.log(err);
  }
};

 return (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <form
      onSubmit={handleSignup}
      className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 space-y-5"
    >
      <h2 className="text-2xl font-semibold text-gray-800 text-center">
        Create Account
      </h2>

      {/* Name */}
      <input
        name="name"
        placeholder="Name"
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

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

      {/* Role */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Select Role
        </label>
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Button */}
      <button
        type="submit"
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-lg transition duration-200"
      >
        Signup
      </button>
    </form>
  </div>
);
}

export default AdminSignUp;