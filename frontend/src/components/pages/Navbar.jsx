import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { IoPerson, IoClose, IoMenu } from "react-icons/io5";
import { useSelector, useDispatch } from "react-redux";
import { fetchUserProfile } from "../../store/actions/UserAction"; // ✅ adjust path

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginDropdownOpen, setIsLoginDropdownOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const dispatch = useDispatch();
  const { data } = useSelector((state) => state.userReducer);

  const token = localStorage.getItem("token");
  const username = data?.user?.username;
  const navigate = useNavigate();

  // ✅ Fetch user profile when token exists
  useEffect(() => {
    if (token && !data?.user) {
      dispatch(fetchUserProfile());
    }
  }, [token, data?.user, dispatch]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleLogout = (e) => {
    e.preventDefault();
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout === true) {
      localStorage.removeItem("token"); // ✅ clear token
      window.location.href = "/users/logout";
    }
  };

  return (
    <nav className="w-[98%] fixed bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-3xl font-bold font-sans text-gray-800">GoTogether</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium  ${
                  isActive
                    ? "text-blue-600 bg-blue-50"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/rides"
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium ${
                  isActive
                    ? "text-blue-600 bg-blue-50"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                }`
              }
            >
              Ride
            </NavLink>
            <NavLink
              to="/About"
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium ${
                  isActive
                    ? "text-blue-600 bg-blue-50"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                }`
              }
            >
              About
            </NavLink>

          </div>

          {/* Desktop Profile/Login Dropdowns */}
          {!token ? (
            // 🔹 Login Dropdown
            <div
              className="hidden md:block relative"
              onMouseEnter={() => setIsLoginDropdownOpen(true)}
            >
              <div className="p-2 rounded-full hover:bg-gray-200 cursor-pointer">
                <IoPerson className="text-2xl text-gray-700" />
              </div>
              <div
                onMouseLeave={() => setIsLoginDropdownOpen(false)}
                className={`absolute right-0 mt-2 w-48 bg-white/90 backdrop-blur-sm rounded-md shadow-lg py-1 z-50 border border-gray-200
                  transform transition-all duration-300 ease-out delay-200
                  ${
                    isLoginDropdownOpen
                      ? "opacity-100 scale-100 translate-y-0"
                      : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                  }
                `}
              >
                <NavLink
                  to={"/users/login"}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-500 hover:text-white"
                >
                  User
                </NavLink>
                <NavLink
                  to={"/captains/login"}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-500 hover:text-white"
                >
                  Captain
                </NavLink>
              </div>
            </div>
          ) : (
            // 🔹 Profile Dropdown
            <div
              className="hidden md:block relative"
              onMouseEnter={() => setIsProfileDropdownOpen(true)}
            >
              <div className="pt-2 flex items-center gap-2 px-3 cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold hover:bg-blue-700">
                  {username ? (
                    username[0].toUpperCase()
                  ) : (
                    <IoPerson size={22} />
                  )}
                </div>
              </div>
              <div
                onMouseLeave={() => setIsProfileDropdownOpen(false)}
                className={`absolute right-0 mt-2 w-48 bg-white/90 backdrop-blur-sm rounded-md shadow-lg py-1 z-50 border border-gray-200
                  transform transition-all duration-300 ease-out delay-200
                  ${
                    isProfileDropdownOpen
                      ? "opacity-100 scale-100 translate-y-0"
                      : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                  }
                `}
              >
                <div className="px-4 py-2 text-sm text-gray-700 font-semibold border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {username ? (
                        username[0].toUpperCase()
                      ) : (
                        <IoPerson size={18} />
                      )}
                    </div>
                    <span>{username}</span>
                  </div>
                </div>
                <NavLink
                  to={"/users/profile"}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-500 hover:text-white"
                >
                  Manage Account
                </NavLink>
                <button
                  onClick={handleLogout}
                  className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-red-500 hover:text-white"
                >
                  Logout
                </button>
              </div>
            </div>
          )}

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              {/* Mobile Menu Toggle Icon */}
              {isMenuOpen ? (
                <IoClose
                  className="block h-6 w-6 cursor-pointer"
                  onClick={() => setIsMenuOpen(false)}
                />
              ) : (
                <IoMenu
                  className="block h-6 w-6 cursor-pointer"
                  onClick={() => setIsMenuOpen(true)}
                />
              )}

              {/* Mobile Menu (Dropdown Panel) */}
              <div
                className={`md:hidden absolute top-16 left-0 w-full bg-white shadow-md border-t border-gray-200 z-40 transition-all duration-300 ease-in-out transform ${
                  isMenuOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-5 pointer-events-none"
                }`}
              >
                <div className="px-4 py-3 space-y-2">
                  <NavLink
                    to="/"
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-2 rounded-md text-sm font-medium ${
                        isActive
                          ? "text-blue-600 bg-blue-50"
                          : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                      }`
                    }
                  >
                    Home
                  </NavLink>

                  <NavLink
                    to="/rides"
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-2 rounded-md text-sm font-medium ${
                        isActive
                          ? "text-blue-600 bg-blue-50"
                          : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                      }`
                    }
                  >
                    Ride
                  </NavLink>

                  {!token ? (
                    <>
                      <NavLink
                        to="/users/login"
                        onClick={() => setIsMenuOpen(false)}
                        className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-blue-500 hover:text-white"
                      >
                        User Login
                      </NavLink>
                      <NavLink
                        to="/captains/login"
                        onClick={() => setIsMenuOpen(false)}
                        className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-blue-500 hover:text-white"
                      >
                        Captain Login
                      </NavLink>
                      
                    </>
                  ) : (
                    <>
                      <NavLink
                        to="/users/profile"
                        onClick={() => setIsMenuOpen(false)}
                        className="block px-3 py-2 text-sm text-gray-700 hover:bg-blue-500 hover:text-white"
                      >
                        Manage Account
                      </NavLink>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left block px-3 py-2 text-sm text-gray-700 hover:bg-red-500 hover:text-white"
                      >
                        Logout
                      </button>
                    </>
                  )}
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
