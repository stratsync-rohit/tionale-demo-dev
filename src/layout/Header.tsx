import React, { useState, useRef, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { changePassword, logout } from "../slices/authSlice";

const SAMPLE_HEADER = {
  nData: "My Dashboard",
  countryTime: "11:30 PM",
  countryName: "India",
};

// ─── Change Password Modal ────────────────────────────────────────────────────

const ChangePasswordModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const dispatch = useAppDispatch();
  const sessionId = useAppSelector((state) => state.auth.sessionId);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    setError("");
    if (!oldPassword || !newPassword || !confirmPassword) {
      setError("Saare fields bharo.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New password match nahi karta.");
      return;
    }
    if (newPassword.length < 6) {
      setError("Password kam se kam 6 characters ka hona chahiye.");
      return;
    }
    try {
      await dispatch(changePassword({ sessionId, old_password: oldPassword, new_password: newPassword })).unwrap();
      setSuccess(true);
      setTimeout(() => onClose(), 1500);
    } catch (err: any) {
      setError(err.message || "Change password failed");
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-4 overflow-hidden">

        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-gray-900">Change Password</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Body */}
        <div className="px-6 py-5 flex flex-col gap-4">
          {success ? (
            <div className="flex flex-col items-center py-4 gap-2">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <svg width="22" height="22" fill="none" stroke="#16a34a" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-[14px] font-medium text-green-700">Password successfully changed!</p>
            </div>
          ) : (
            <>
              {error && (
                <p className="text-[12px] text-rose-600 bg-rose-50 px-3 py-2 rounded-lg">{error}</p>
              )}
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-medium text-gray-600">Old Password</label>
                <div className="relative">
                  <input
                    type={showOld ? "text" : "password"}
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    placeholder="Enter old password"
                    className="w-full px-3 py-2 text-[13px] border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition pr-10"
                  />
                  <button
                    type="button"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    tabIndex={-1}
                    onClick={() => setShowOld((v) => !v)}
                  >
                    {showOld ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.956 9.956 0 012.293-3.95m3.362-2.675A9.956 9.956 0 0112 5c4.478 0 8.268 2.943 9.542 7a9.973 9.973 0 01-4.043 5.306M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3l18 18" /></svg>
                    )}
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-medium text-gray-600">New Password</label>
                <div className="relative">
                  <input
                    type={showNew ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full px-3 py-2 text-[13px] border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition pr-10"
                  />
                  <button
                    type="button"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    tabIndex={-1}
                    onClick={() => setShowNew((v) => !v)}
                  >
                    {showNew ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.956 9.956 0 012.293-3.95m3.362-2.675A9.956 9.956 0 0112 5c4.478 0 8.268 2.943 9.542 7a9.973 9.973 0 01-4.043 5.306M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3l18 18" /></svg>
                    )}
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-medium text-gray-600">Confirm New Password</label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    className="w-full px-3 py-2 text-[13px] border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition pr-10"
                  />
                  <button
                    type="button"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    tabIndex={-1}
                    onClick={() => setShowConfirm((v) => !v)}
                  >
                    {showConfirm ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.956 9.956 0 012.293-3.95m3.362-2.675A9.956 9.956 0 0112 5c4.478 0 8.268 2.943 9.542 7a9.973 9.973 0 01-4.043 5.306M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3l18 18" /></svg>
                    )}
                  </button>
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  onClick={onClose}
                  className="flex-1 py-2 text-[13px] font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 py-2 text-[13px] font-medium text-white bg-rose-600 rounded-lg hover:bg-rose-700 transition-colors"
                >
                  Update
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Header ───────────────────────────────────────────────────────────────────

import { useNavigate } from "react-router-dom";

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const sessionId = useAppSelector((state) => state.auth.sessionId);
  const loggedInUser = useAppSelector((state) => state.auth.userProfile);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const storedUserProfile = (() => {
    const raw = localStorage.getItem("user_profile");
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  })();

  const userProfile = loggedInUser ?? storedUserProfile ?? {};
  const { nData, countryTime, countryName } = SAMPLE_HEADER;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    if (sessionId) {
      try {
        await dispatch(logout(sessionId)).unwrap();
      } catch (err) {
        // Optionally show error
      }
    }
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("session_id");
    localStorage.removeItem("user_profile");
    navigate("/login");
  };

  const firstName = userProfile.firstname ?? userProfile.firstName ?? "";
  const lastName = userProfile.lastname ?? userProfile.lastName ?? "";
  const fullName = `${firstName} ${lastName}`.trim() || userProfile.name || userProfile.full_name || "User";
  const email = userProfile.email ?? userProfile.email_id ?? userProfile.user_email ?? "—";
  const status = userProfile.status ?? userProfile.user_status ?? "Active";
  const userType = userProfile.user_type ?? userProfile.userType ?? userProfile.role ?? "—";
  const photoUrl = userProfile.photoUrl ?? userProfile.photo_url ?? userProfile.avatar ?? "";
  const initials = fullName?.[0]?.toUpperCase() ?? "U";
  const sessionDisplayId = userProfile.session_id ?? userProfile.sessionId ?? sessionId ?? "—";

  return (
    <>

      <header className="w-full bg-background border-b border-border px-8 fixed top-0 right-0 z-10 h-12 flex items-center justify-between">
        {/* Right side: Info Text + Avatar */}
        <div className="flex items-center gap-6 ml-auto">
          <div className="text-sm text-foreground font-medium flex items-center">
            {nData}
            <span className="mx-2 text-muted-foreground">•</span>
            {countryTime}
            <span className="mx-2 text-muted-foreground">•</span>
            {countryName}
          </div>
          <div className="relative" ref={dropdownRef}>
            {/* Avatar Button */}
            <button
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 rounded-full"
              aria-label="User menu"
            >
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt="User"
                  className="w-8 h-8 rounded-full object-cover border-2 border-rose-600 cursor-pointer block"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-sm cursor-pointer">
                  {initials}
                </div>
              )}
            </button>

            {/* Dropdown */}
            {dropdownOpen && (
              <div className="absolute right-0 top-[calc(100%+10px)] bg-white border border-gray-200 rounded-xl shadow-xl min-w-[240px] z-50 overflow-hidden">
                {/* User Info Card */}
                <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                  {/* Avatar + Full Name + Email */}
                  <div className="flex items-center gap-3 mb-3">
                    {photoUrl ? (
                      <img src={photoUrl} alt="User" className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold text-base flex-shrink-0">
                        {initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-[13px] text-gray-900 leading-tight truncate">{fullName}</p>
                      <p className="text-[11px] text-gray-500 leading-tight truncate">{email}</p>
                    </div>
                  </div>
                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-x-3 gap-y-2 pt-2 border-t border-gray-200">
                    <div className="col-span-2">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-0.5">Name</p>
                      <p className="text-[12px] font-medium text-gray-700">{fullName || "—"}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-0.5">Status</p>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-green-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                        {status}
                      </span>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-0.5">User Type</p>
                      <p className="text-[12px] font-medium text-gray-700">{userType}</p>
                    </div>
                   
                  </div>
                </div>
                {/* Change Password */}
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    setShowChangePassword(true);
                  }}
                  className="w-full px-4 py-2.5 text-left text-[13px] text-gray-700 font-medium flex items-center gap-2.5 hover:bg-gray-50 transition-colors"
                >
                  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                  Change Password
                </button>
                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2.5 text-left text-[13px] text-rose-600 font-medium flex items-center gap-2.5 hover:bg-rose-50 transition-colors border-t border-gray-100"
                >
                  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
                  </svg>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Change Password Modal */}
      {showChangePassword && (
        <ChangePasswordModal onClose={() => setShowChangePassword(false)} />
      )}
    </>
  );
};

export default Header;