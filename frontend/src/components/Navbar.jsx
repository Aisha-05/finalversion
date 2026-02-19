import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, handleLogout } = useContext(AuthContext);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const confirmLogout = async () => {
    setShowLogoutConfirm(false);
    await handleLogout();
  };

  return (
    <>
      <nav className="bg-[#C8A891] shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2">
              <div
                className="text-4xl font-bold text-white"
                style={{ fontFamily: "Great Vibes, cursive" }}
              >
                Wed Hall
              </div>
            </Link>

            <div
              className="flex items-center gap-8"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              {!user && (
                <Link
                  to="/"
                  className="text-white hover:underline hover:scale-105 transition duration-200"
                >
                  Home
                </Link>
              )}

              {!user || user.role === "client" ? (
                <Link
                  to="/halls"
                  className="text-white hover:underline hover:scale-105 transition duration-200"
                >
                  Discover Venues
                </Link>
              ) : null}

              {user && user.role === "client" && (
                <>
                  <Link
                    to="/favorites"
                    className="text-white hover:underline hover:scale-105 transition duration-200"
                  >
                    Favorites
                  </Link>
                  <Link
                    to="/bookings"
                    className="text-white hover:underline hover:scale-105 transition duration-200"
                  >
                    My Bookings
                  </Link>
                </>
              )}

              {user && user.role === "owner" && (
                <>
                  <Link
                    to="/"
                    className="text-white hover:underline hover:scale-105 transition duration-200"
                  >
                    Home
                  </Link>
                  <Link
                    to="/owner/dashboard"
                    className="text-white hover:underline hover:scale-105 transition duration-200"
                  >
                    Dashboard
                  </Link>
                </>
              )}

              {user ? (
                <div className="flex items-center gap-4">
                  {user.role === "owner" ? (
                    <Link
                      to="/owner/profile"
                      className="flex items-center gap-3 hover:opacity-90 transition duration-200"
                    >
                      <img
                        src={
                          user.profile_picture ||
                          "https://cdn.vectorstock.com/i/500p/29/52/faceless-male-avatar-in-hoodie-vector-56412952.jpg"
                        }
                        alt={user.name}
                        className="w-8 h-8 rounded-full object-cover border-2 border-white"
                      />
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-100">Owner</p>
                      </div>
                    </Link>
                  ) : (
                    <Link
                      to="/profile"
                      className="flex items-center gap-3 hover:opacity-90 transition duration-200"
                    >
                      <img
                        src={
                          user.profile_picture ||
                          "https://cdn.vectorstock.com/i/500p/29/52/faceless-male-avatar-in-hoodie-vector-56412952.jpg"
                        }
                        alt={user.name}
                        className="w-8 h-8 rounded-full object-cover border-2 border-white"
                      />
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-100">Client</p>
                      </div>
                    </Link>
                  )}

                  <button
                    onClick={() => setShowLogoutConfirm(true)}
                    className="px-4 py-2 rounded-xl border border-white/70 bg-white/20 text-white font-semibold hover:bg-white/30 transition duration-200"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex gap-4">
                  <Link
                    to="/login"
                    className="text-white hover:underline hover:scale-105 transition duration-200 font-semibold"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="text-white hover:underline hover:scale-105 transition duration-200 font-semibold"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/45 z-[60] flex items-center justify-center px-4">
          <div className="w-full max-w-md bg-white rounded-2xl border border-[#C8A891]/30 shadow-2xl p-6">
            <h3 className="text-2xl font-bold text-[#5f4634] mb-2">Confirm Logout</h3>
            <p className="text-[#7a6a5f] mb-6 leading-relaxed">
              Are you sure you want to log out from your account?
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="btn-outline"
              >
                Cancel
              </button>
              <button onClick={confirmLogout} className="btn-danger">
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
