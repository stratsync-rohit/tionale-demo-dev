import React, { useState } from "react";
import api from "../api/api";
import { useDispatch } from "react-redux";
import { setSessionId, setUserProfile } from "../slices/authSlice";

const Login = ({ onLogin }: { onLogin: () => void }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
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
        setError("");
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
    <div className="flex min-h-screen font-sans">
      
      {/* Left Section */}
      <div className="w-1/2 bg-gradient-to-br from-[#e8f5f0] to-[#d0eee5] flex flex-col justify-center px-16 py-16">
        <h1 className="text-[clamp(36px,4vw,56px)] font-extrabold text-slate-900 leading-tight mb-7 tracking-tight">
          AI-Powered Revenue Intelligence Platform
        </h1>

        <p className="text-[17px] text-slate-600 leading-7 max-w-[480px]">
          Agentic revenue intelligence for the physical world. Built for revenue teams operating under
          volatility, complexity, and time pressure. We turn fragmented workflows into predictive,
          decision-making systems.
        </p>
      </div>

      {/* Right Section */}
      <div className="w-1/2 bg-white flex items-center justify-center px-12 py-16">
        <div className="w-full max-w-[400px]">
          
          <h2 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">
            Welcome back
          </h2>
          <p className="text-sm text-slate-500 mb-9">
            Sign in to your account to continue
          </p>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-[13px] font-semibold text-gray-700 mb-1 tracking-wide">
              Email address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
              className="w-full px-3.5 py-3 border-[1.5px] border-slate-200 rounded-[10px] text-[15px] text-slate-900 bg-slate-50 outline-none transition focus:border-slate-900"
            />
          </div>

          {/* Password */}
          <div className="mb-7">
            <label className="text-[13px] font-semibold text-gray-700 tracking-wide">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="mt-1 w-full px-3.5 py-3 border-[1.5px] border-slate-200 rounded-[10px] text-[15px] text-slate-900 bg-slate-50 outline-none transition focus:border-slate-900"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-3.5 py-2.5 text-[13px] mb-5">
              {error}
            </div>
          )}

          {/* Button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`w-full py-3 rounded-[10px] text-[15px] font-semibold text-white tracking-wide transition
              ${loading ? "bg-slate-500 cursor-not-allowed" : "bg-slate-900 hover:bg-slate-800 cursor-pointer"}`}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

        </div>
      </div>
    </div>
  );
};

export default Login;