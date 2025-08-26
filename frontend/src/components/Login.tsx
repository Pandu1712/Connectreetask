import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { saveAuth } from "../utils/auth";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      const token = res.data.token || res.data.data?.token;
      const role = res.data.role || res.data.data?.role || res.data.user?.role;

      if (!token || !role) {
        setError("Invalid response from server");
        return;
      }

      saveAuth(token, role);

      if (role === "Admin") navigate("/admin");
      else if (role === "Manager") navigate("/manager");
      else navigate("/user");
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
      <Navbar />

      {/* Split screen design */}
      <div className="flex min-h-screen bg-gradient-to-br from-blue-100 via-teal-50 to-blue-200">
        
        {/* Left side branding */}
        <div className="hidden lg:flex w-1/2 items-center justify-center bg-gradient-to-br from-blue-600 via-teal-500 to-blue-400 text-white relative overflow-hidden">
          <div className="absolute w-96 h-96 bg-white/20 rounded-full blur-3xl -top-20 -left-20"></div>
          <div className="absolute w-80 h-80 bg-white/10 rounded-full blur-2xl bottom-10 right-10"></div>
          <div className="z-10 text-center px-8">
            <h1 className="text-5xl font-extrabold mb-6">Welcome Back!</h1>
            <p className="text-lg max-w-md mx-auto opacity-90">
              Log in to access your personalized dashboard, manage your tasks, and stay connected.
            </p>
          </div>
        </div>

        {/* Right side form */}
        <div className="flex w-full lg:w-1/2 items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md bg-white/80 backdrop-blur-xl shadow-2xl rounded-2xl p-10 border border-gray-200"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
              Sign In
            </h2>
            <p className="text-gray-500 mb-8 text-center">
              Enter your credentials to continue
            </p>

            {error && (
              <p className="text-red-500 text-sm text-center mb-4">{error}</p>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  placeholder=" "
                  className="peer w-full px-4 pt-5 pb-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-transparent outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <label className="absolute left-4 top-2 text-gray-400 text-sm transition-all 
                  peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 
                  peer-focus:top-2 peer-focus:text-sm peer-focus:text-blue-600">
                  Email Address
                </label>
              </div>

              {/* Password */}
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder=" "
                  className="peer w-full px-4 pt-5 pb-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-transparent outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <label className="absolute left-4 top-2 text-gray-400 text-sm transition-all 
                  peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 
                  peer-focus:top-2 peer-focus:text-sm peer-focus:text-blue-600">
                  Password
                </label>

                <button
                  type="button"
                  className="absolute right-4 top-3 text-gray-500 hover:text-blue-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-lg font-semibold shadow-md hover:shadow-lg hover:opacity-90 transition"
              >
                Login
              </button>
            </form>

            {/* Extra links */}
            <div className="flex justify-between mt-6 text-sm text-gray-600">
              <a href="#" className="hover:text-blue-600">Forgot Password?</a>
              <a href="#" className="hover:text-blue-600">Create Account</a>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </>
  );
}
