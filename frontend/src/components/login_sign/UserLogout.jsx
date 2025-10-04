import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { userLogout } from "../../store/actions/UserAction";
import { handleSuccess } from "../../utils/Toast";

const UserLogout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    // 1. Clear localStorage
    localStorage.removeItem("token");

    // 2. Dispatch Redux logout action (reset state)
    dispatch(userLogout());

    // 3. Show toast
    handleSuccess("Logged out successfully ✅");

    // 4. Redirect to login page
    navigate("/users/login");
  }, [dispatch, navigate]);

  return null; // no UI needed, auto-logout
};

export default UserLogout;
