import api from "../api";
import { requestStart, requestSuccess, requestFail, clearUser } from "../reducers/CaptainReducer";

// 🔹 Login
export const captainLogin = (email, password) => async (dispatch) => {
  try {
    dispatch(requestStart());
    const { data } = await api.post("/captains/login", { email, password });
     // ✅ Save token in localStorage
    if (data.token) {
      localStorage.setItem("Captaintoken", data.token);
    }

    dispatch(requestSuccess(data));
  } catch (error) {
    dispatch(requestFail(error.response?.data?.message || "Login failed"));
  }
};

// 🔹 Signup
export const captainSignup = (formData) => async (dispatch) => {
  try {
    dispatch(requestStart());
    const { data } = await api.post("/captains/signin", formData);
     // ✅ Save token in localStorage
     if (data.token) {
      localStorage.setItem("Captaintoken", data.token);
    }
    dispatch(requestSuccess(data));
  } catch (error) {
    dispatch(requestFail(error.response?.data?.message || "Signup failed"));
  }
};

// 🔹 Fetch Profile
export const fetchCaptainProfile = () => async (dispatch) => {
  try {
    dispatch(requestStart());
    const { data } = await api.get("/captains/profile");
    dispatch(requestSuccess(data));
  } catch (error) {
    dispatch(requestFail(error.response?.data?.message || "Failed to load profile"));
  }
};

// 🔹 Logout
export const captainLogout = () => async (dispatch) => {
  try {
    await api.post("/captains/logout");
    localStorage.removeItem("Captaintoken");
    dispatch(clearUser());
  } catch (error) {
    console.error(error);
  }
};

