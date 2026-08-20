import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sprout,
} from "lucide-react";

import loginBg from "../assets/images/login-bg.png";
import { loginCustomer } from "../services/authService";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    mobile_number: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    try {
      const res = await loginCustomer(formData);

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("customer", JSON.stringify(res.data.customer));

      alert("Login Successful");

      navigate("/home");
    } catch (error) {
      console.log(error.response);

      alert(error.response?.data?.detail || "Login Failed");
    }
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 w-full max-w-md">
        <div className="rounded-3xl bg-black/35 backdrop-blur-xl p-8 shadow-2xl">

          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-green-600 flex items-center justify-center">
              <Sprout size={40} className="text-white"/>
            </div>
          </div>

          <h1 className="text-4xl font-bold text-center text-white">
            Fresh Farm
          </h1>

          <p className="text-center text-gray-200 mt-2 mb-8">
            Fresh Products Delivered to Your Doorstep
          </p>

          <div className="mb-5">
            <label className="text-white">Mobile Number</label>

            <div className="relative mt-2">
              <Phone className="absolute left-4 top-4 text-gray-300"/>

              <input
                name="mobile_number"
                value={formData.mobile_number}
                onChange={handleChange}
                placeholder="Enter Mobile Number"
                className="w-full h-14 rounded-xl bg-white/10 pl-12 text-white"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="text-white">Password</label>

            <div className="relative mt-2">
              <Lock className="absolute left-4 top-4 text-gray-300"/>

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="w-full h-14 rounded-xl bg-white/10 pl-12 pr-12 text-white"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4"
              >
                {showPassword ? (
                  <EyeOff className="text-white"/>
                ) : (
                  <Eye className="text-white"/>
                )}
              </button>
            </div>
          </div>

          <button
            onClick={handleLogin}
            className="w-full h-14 bg-green-600 rounded-xl text-white font-semibold flex items-center justify-center gap-2"
          >
            Login
            <ArrowRight size={20}/>
          </button>

          <p className="text-center text-white mt-8">
            Don't have an account?

            <Link
              to="/register"
              className="ml-2 text-green-400"
            >
              Register
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;