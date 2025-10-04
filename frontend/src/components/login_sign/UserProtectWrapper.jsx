import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const UserProtectWrapper = ({ children }) => {
  const navigate = useNavigate();

  // Redux state (optional, in case you want to check user details)
  const { data } = useSelector((state) => state.userReducer);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/users/login"); // redirect if not logged in
    }
  }, [navigate, data]);

  return <>{children}</>;
};

export default UserProtectWrapper;
