import api from "../api";
import { requestStart, requestSuccess, requestFail, clearUser } from "../reducers/UserReducer";

// 🔹 Login
export const userLogin = (email, password) => async (dispatch) => {
  try {
    dispatch(requestStart());
    const { data } = await api.post("/users/login", { email, password });
     // ✅ Save token in localStorage
    if (data.token) {
      localStorage.setItem("token", data.token);
    }

    dispatch(requestSuccess(data));
  } catch (error) {
    dispatch(requestFail(error.response?.data?.message || "Login failed"));
  }
};

// 🔹 Signup
export const userSignup = (formData) => async (dispatch) => {
  try {
    dispatch(requestStart());
    const { data } = await api.post("/users/register", formData);
     // ✅ Save token in localStorage
     if (data.token) {
      localStorage.setItem("token", data.token);
    }
    dispatch(requestSuccess(data));
  } catch (error) {
    dispatch(requestFail(error.response?.data?.message || "Signup failed"));
  }
};

// 🔹 Fetch Profile
export const fetchUserProfile = () => async (dispatch) => {
  try {
    dispatch(requestStart());
    const { data } = await api.get("/users/profile");
    dispatch(requestSuccess(data));
  } catch (error) {
    dispatch(requestFail(error.response?.data?.message || "Failed to load profile"));
  }
};

// 🔹 Logout
export const userLogout = () => async (dispatch) => {
  try {
    await api.post("/users/logout");
    localStorage.removeItem("token");
    dispatch(clearUser());
  } catch (error) {
    console.error(error);
  }
};

