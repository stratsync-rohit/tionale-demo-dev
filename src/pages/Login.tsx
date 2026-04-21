import React, { useState } from "react";
import { Icons } from "../lib/icons";
import api from "../api/api";
import { useDispatch } from "react-redux";
import { setSessionId, setUserProfile } from "../slices/authSlice";

const Login = ({ onLogin }: { onLogin: () => void }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/login", {
        email,
        token: password,
      });

      if (res.data && res.data.msg === "Success" && res.data.data?.session_id) {
        localStorage.setItem("session_id", res.data.data.session_id);
        localStorage.setItem("user_profile", JSON.stringify(res.data.data));
        localStorage.setItem("isLoggedIn", "true");
        dispatch(setSessionId(res.data.data.session_id));
        dispatch(setUserProfile(res.data.data));
        onLogin();
      } else {
        setError("Invalid credentials");
      }
    } catch (err: any) {
      setError(err?.response?.data?.msg || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col md:flex-row font-sans">
      
      {/* LEFT */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-[#e8f5f0] to-[#d0eee5] flex flex-col justify-center px-6 sm:px-10 md:px-16 py-10 md:py-16">
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-5 md:mb-7 tracking-tight">
          AI-Powered Revenue Intelligence Platform
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-6 md:leading-7 max-w-[480px]">
          Agentic revenue intelligence for the physical world. Built for revenue teams operating under
          volatility, complexity, and time pressure.
        </p>
      </div>

      {/* RIGHT */}
      <div className="w-full md:w-1/2 bg-white flex items-center justify-center px-6 sm:px-10 md:px-12 py-10 md:py-16">
        <div className="w-full max-w-[400px]">
          
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
            Welcome back
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mb-6 sm:mb-9">
            Sign in to your account to continue
          </p>

          {/* Email */}
          <div className="mb-4 sm:mb-5">
            <label className="block text-xs sm:text-[13px] font-semibold text-gray-700 mb-1">
              Email address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
              className="w-full px-3 py-2.5 sm:py-3 border border-slate-200 rounded-lg text-sm sm:text-[15px] bg-slate-50 focus:border-slate-900 outline-none"
            />
          </div>

          {/* Password */}
          <div className="mb-5 sm:mb-7">
            <label className="text-xs sm:text-[13px] font-semibold text-gray-700">
              Password
            </label>
            <div className="relative mt-1">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-3 py-2.5 sm:py-3 border border-slate-200 rounded-lg text-sm sm:text-[15px] bg-slate-50 focus:border-slate-900 outline-none pr-10"
              />
              <button
                type="button"
                tabIndex={-1}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 focus:outline-none"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <Icons.EyeOff size={20} /> : <Icons.Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm mb-4">
              {error}
            </div>
          )}

         
          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`w-full py-2.5 sm:py-3 rounded-lg text-sm sm:text-[15px] font-semibold text-white transition
              ${loading ? "bg-slate-500 cursor-not-allowed" : "bg-slate-900 hover:bg-slate-800"}`}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

        </div>
      </div>
    </div>
  );
};

export default Login;