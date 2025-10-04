import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchUserProfile } from "../../store/actions/UserAction";
// import { fetchUserProfile } from "../store/actions/UserAction"; // ✅ adjust path

const ProfilePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data, loading, error } = useSelector((state) => state.userReducer);
  const token = localStorage.getItem("token");

  // 🔹 Redirect if not logged in
  useEffect(() => {
    if (!token) {
      navigate("/users/login");
    } else {
      dispatch(fetchUserProfile());
    }
  }, [token, dispatch, navigate]);

  const user = data?.user;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Profile</h2>

        {loading ? (
          <p className="text-gray-500">Loading profile...</p>
        ) : error ? (
          <p className="text-red-500">Error: {error}</p>
        ) : (
          user && (
            <div className="space-y-4">
              {/* Avatar */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-lg">
                  {user.username ? user.username[0].toUpperCase() : "?"}
                </div>
                <div>
                  <p className="text-lg font-semibold">{user.username}</p>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
              </div>

              {/* Status */}
              <div className="bg-gray-100 p-3 rounded-md">
                <span className="text-sm text-gray-600">Status:</span>
                <p
                  className={`font-medium ${
                    user.status === "active"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {user.status || "Unknown"}
                </p>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
