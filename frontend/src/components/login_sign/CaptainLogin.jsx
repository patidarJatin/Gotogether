import React, { useState, useEffect } from "react";
import { LuLogIn } from "react-icons/lu";
import { FcGoogle } from "react-icons/fc";
import { FaArrowLeft, FaEye, FaEyeSlash, FaLock } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { handleError, handleSuccess } from "../../utils/Toast";
import { captainLogin } from "../../store/actions/CaptainAction";

const CaptainLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux state
  const { data, error, loading } = useSelector((state) => state.captainReducer);

  const [showPassword, setShowPassword] = useState(false);

  // ✅ Watch Redux state for success/error
  useEffect(() => {
    if (error) handleError(error);
  }, [error]);
  
  useEffect(() => {
    if (data) {
      handleSuccess("Login Successful 🎉");
      const timer = setTimeout(() => navigate("/home"), 800);
      return () => clearTimeout(timer);
    }
  }, [data]);
  

  // Formik Setup
  const initialValues = { email: "", password: "" };

  const loginSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .max(50, "Password cannot exceed 50 characters")
      .required("Password is required")
      .matches(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])/,
        "Must contain 1 uppercase, 1 lowercase, 1 number, and 1 special character"
      ),
  });

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues,
      validationSchema: loginSchema,
      onSubmit: async (values) => {
        dispatch(captainLogin(values.email, values.password));
      },
    });

  const loginWithGoogle = () => {
    window.open("http://localhost:3000/auth/google", "_self");
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
    {/* 🔹 Background Overlay (blurs everything behind) */}
    <div className="absolute inset-0 backdrop-blur-sm  bg-black/20"  onClick={()=>navigate('/home')}></div>

    {/* 🔹 Login Card */}
    <div className="relative w-[80vw] max-w-md shadow-xl rounded-2xl p-10 bg-white backdrop-blur-sm z-10">
      {/* Logo */}
      <div className="flex justify-center mb-2">
        <LuLogIn className="text-xl w-12 h-9 bg-[#f0eee9] p-1 rounded-xl shadow-lg" />
      </div>

      {/* Title */}
      <h2 className="text-xl font-bold text-center text-gray-800 mb-1 font-serif">
        Welcome Back
      </h2>
      <p className="text-center text-gray-500 text-xs mb-7 font-semibold">
        Login as Captain
      </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="flex flex-col mb-2">
            <label htmlFor="email" className="font-semibold font-sans">
              Email
            </label>
            <div className="flex relative gap-2 p-2">
              <MdEmail className="absolute mt-2 text-lg text-gray-800" />
              <input
                className="border-b py-1 px-7 outline-none w-full"
                type="email"
                name="email"
                placeholder="Enter Your Email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>
            {errors.email && touched.email && (
              <p className="text-red-500 text-xs">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col mb-2">
            <label
              htmlFor="password"
              className="font-semibold font-sans "
            >
              Password
            </label>
            <div className="flex relative gap-2 p-2 w-full">
              <FaLock className="absolute left-2 top-1/2 -translate-y-1/2 text-lg text-gray-800" />
              <input
                className="border-b py-1 px-7 outline-none w-full"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter Your Password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <span
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xl cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>
            {errors.password && touched.password && (
              <p className="text-red-500 text-xs">{errors.password}</p>
            )}
            <div className="text-right mt-1">
              <Link
                to="/forgetPassword"
                className="text-sm text-blue-500 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-1.5 rounded-xl text-white font-semibold shadow-lg transition-all duration-200 flex items-center justify-center gap-3 ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-gray-900 hover:scale-105"
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-2">
          <hr className="flex-1 border-gray-300" />
          <span className="px-3 text-gray-400 text-sm">Or sign in with</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        {/* Other Options */}
        <div className="flex flex-col gap-4">
          <button
            onClick={loginWithGoogle}
            className="w-full py-1.5 rounded-2xl bg-gray-100 text-black font-semibold shadow-lg transition-all duration-200 hover:scale-105 flex items-center justify-center gap-3"
          >
            <FcGoogle className="text-lg" />
            <span>Continue with Google</span>
          </button>
          <button
            onClick={() => navigate("/captains/signin")}
            className="w-full py-1.5 rounded-2xl bg-gray-100 text-black font-semibold shadow-lg transition-all duration-200 hover:scale-105 flex items-center justify-center gap-3"
          >
            <FaArrowLeft /> <span>Create New Account</span>
          </button>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default CaptainLogin;

