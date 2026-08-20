import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Phone,
  Mail,
  MapPin,
  Lock,
  Eye,
  UserPlus,
  Sprout,
} from "lucide-react";

import loginBg from "../assets/images/login-bg.png";
import { registerCustomer } from "../services/authService";

const Register = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    full_name: "",
    mobile_number: "",
    email: "",
    village: "",
    password: "",
    confirm_password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm_password) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await registerCustomer(formData);

      alert(response.data.message);

      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.detail ||
          "Registration Failed. Please try again."
      );
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center px-4 py-10"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8"
      >
        {/* Logo */}
        <div className="flex justify-center mb-5">
          <div className="w-20 h-20 rounded-full bg-green-600 flex items-center justify-center shadow-lg">
            <Sprout size={40} className="text-white" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-white">
          Create Account
        </h1>

        <p className="text-center text-gray-200 mt-2 mb-8">
          Join Fresh Farm Today
        </p>

        {/* Full Name */}
        <div className="relative mb-4">
          <User
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"
            size={20}
          />

          <input
            type="text"
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full h-14 rounded-xl bg-white/10 border border-white/20 pl-12 pr-4 text-white placeholder-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
            required
          />
        </div>

        {/* Mobile */}
        <div className="relative mb-4">
          <Phone
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"
            size={20}
          />

          <input
            type="text"
            name="mobile_number"
            value={formData.mobile_number}
            onChange={handleChange}
            placeholder="Mobile Number"
            className="w-full h-14 rounded-xl bg-white/10 border border-white/20 pl-12 pr-4 text-white placeholder-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
            required
          />
        </div>

        {/* Email */}
        <div className="relative mb-4">
          <Mail
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"
            size={20}
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="w-full h-14 rounded-xl bg-white/10 border border-white/20 pl-12 pr-4 text-white placeholder-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
            required
          />
        </div>

        {/* Village */}
        <div className="relative mb-4">
          <MapPin
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"
            size={20}
          />

          <input
            type="text"
            name="village"
            value={formData.village}
            onChange={handleChange}
            placeholder="Village / Location"
            className="w-full h-14 rounded-xl bg-white/10 border border-white/20 pl-12 pr-4 text-white placeholder-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
            required
          />
        </div>

        {/* Password */}
        <div className="relative mb-4">
          <Lock
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"
            size={20}
          />

          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full h-14 rounded-xl bg-white/10 border border-white/20 pl-12 pr-12 text-white placeholder-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
            required
          />

          <Eye
            size={20}
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 cursor-pointer"
          />
        </div>

        {/* Confirm Password */}
        <div className="relative mb-6">
          <Lock
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"
            size={20}
          />

          <input
            type={showConfirmPassword ? "text" : "password"}
            name="confirm_password"
            value={formData.confirm_password}
            onChange={handleChange}
            placeholder="Confirm Password"
            className="w-full h-14 rounded-xl bg-white/10 border border-white/20 pl-12 pr-12 text-white placeholder-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
            required
          />

          <Eye
            size={20}
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 cursor-pointer"
          />
        </div>

        {/* Register Button */}
        <button
          type="submit"
          className="w-full h-14 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-lg flex items-center justify-center gap-2"
        >
          <UserPlus size={20} />
          Register
        </button>

        {/* Login */}
        <p className="text-center text-gray-200 mt-8">
          Already have an account?

          <Link
            to="/"
            className="ml-2 text-green-400 font-semibold hover:text-green-300"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;