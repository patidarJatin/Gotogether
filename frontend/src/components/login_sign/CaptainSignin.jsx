import React, { useState, useEffect } from "react";
import { IoPersonAdd, IoPersonSharp } from "react-icons/io5";
import { FaArrowRight, FaEye, FaEyeSlash, FaLock } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { captainSignup } from "../../store/actions/CaptainAction";
import { handleError, handleSuccess } from "../../utils/Toast";

const CaptainSignup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { data, error, loading } = useSelector((state) => state.captainReducer);
  const [showPassword, setShowPassword] = useState(false);

  // 🔹 Watch Redux state changes
  useEffect(() => {
    if (data) {
      handleSuccess("Captain Account Created 🎉");
      setTimeout(() => {
        navigate("/captain-home");
      }, 800);
    }
    if (error) handleError(error);
  }, [data, error, navigate]);

  // 🔹 Formik Initial Values
  const initialValues = {
    username: "",
    email: "",
    password: "",
    vehicleColor: "",
    vehiclePlate: "",
    vehicleCapacity: "",
    vehicleType: "",
  };

  // 🔹 Yup Validation Schema
  const signupSchema = Yup.object({
    username: Yup.string().min(3).max(30).required("Username is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(8, "At least 8 characters")
      .matches(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])/,
        "Must include letters, numbers & special characters"
      )
      .required("Password is required"),
    vehicleColor: Yup.string().required("Vehicle color required"),
    vehiclePlate: Yup.string().required("Vehicle plate required"),
    vehicleCapacity: Yup.number()
      .typeError("Must be a number")
      .required("Vehicle capacity required"),
    vehicleType: Yup.string().required("Select vehicle type"),
  });

  // 🔹 Formik Config
  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues,
      validationSchema: signupSchema,
      onSubmit: (formValues) => {
        const formattedData = {
          username: formValues.username,
          email: formValues.email,
          password: formValues.password,
          vehicle: {
            color: formValues.vehicleColor,
            plate: formValues.vehiclePlate,
            capacity: formValues.vehicleCapacity,
            vehicleType: formValues.vehicleType,
          },
        };
        dispatch(captainSignup(formattedData));
      },
    });

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Overlay */}
      <div
        className="absolute inset-0 backdrop-blur-xs bg-black/20"
        onClick={() => navigate("/")}
      ></div>

      {/* Signup Card */}
      <div className="relative w-[85vw] max-w-md shadow-xl rounded-2xl p-10 bg-white backdrop-blur-sm z-10">
        {/* Logo/Icon */}
        <div className="flex justify-center mb-1">
          <IoPersonAdd className="text-xl w-12 h-9 bg-[#f0eee9] p-1 rounded-xl shadow-lg" />
        </div>

        <h2 className="text-lg font-bold text-center text-gray-800 mb-1 font-serif">
          Captain Registration
        </h2>
        <p className="text-center text-gray-500 text-xs mb-5 font-semibold">
          Fill the details to create your account
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Username */}
          <div className="flex flex-col mb-2">
            <label className="font-semibold">Username</label>
            <div className="relative">
              <IoPersonSharp className="absolute mt-2 ml-1 text-lg" />
              <input
                className="border-b py-1 px-6 outline-none w-full"
                type="text"
                name="username"
                placeholder="Enter your name"
                value={values.username}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>
            {touched.username && errors.username && (
              <p className="text-red-500 text-xs">{errors.username}</p>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col mb-2">
            <label className="font-semibold">Email</label>
            <div className="relative">
              <MdEmail className="absolute mt-2 ml-1 text-lg" />
              <input
                className="border-b py-1 px-6 outline-none w-full"
                type="email"
                name="email"
                placeholder="email@example.com"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>
            {touched.email && errors.email && (
              <p className="text-red-500 text-xs">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col mb-2">
            <label className="font-semibold">Password</label>
            <div className="relative">
              <FaLock className="absolute left-2 top-1/2 -translate-y-1/2 text-lg" />
              <input
                className="border-b py-1 px-7 outline-none w-full"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <span
                className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>
            {touched.password && errors.password && (
              <p className="text-red-500 text-xs">{errors.password}</p>
            )}
          </div>

          {/* Vehicle Info */}
          <h3 className="text-md font-semibold mt-2 mb-2">Vehicle Information</h3>

          <div className="flex gap-3">
            <div className="flex flex-col w-1/2">
              <input
                className="border-b py-1 px-2 outline-none w-full"
                type="text"
                name="vehicleColor"
                placeholder="Vehicle Color"
                value={values.vehicleColor}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.vehicleColor && errors.vehicleColor && (
                <p className="text-red-500 text-xs">{errors.vehicleColor}</p>
              )}
            </div>

            <div className="flex flex-col w-1/2">
              <input
                className="border-b py-1 px-2 outline-none w-full"
                type="text"
                name="vehiclePlate"
                placeholder="Vehicle Plate"
                value={values.vehiclePlate}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.vehiclePlate && errors.vehiclePlate && (
                <p className="text-red-500 text-xs">{errors.vehiclePlate}</p>
              )}
            </div>
          </div>

          <div className="flex gap-3 mt-3">
            <div className="flex flex-col w-1/2">
              <input
                className="border-b py-1 px-2 outline-none w-full"
                type="number"
                name="vehicleCapacity"
                placeholder="Vehicle Capacity"
                value={values.vehicleCapacity}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.vehicleCapacity && errors.vehicleCapacity && (
                <p className="text-red-500 text-xs">{errors.vehicleCapacity}</p>
              )}
            </div>

            <div className="flex flex-col w-1/2">
              <select
                className="border-b py-1 outline-none w-full bg-transparent"
                name="vehicleType"
                value={values.vehicleType}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                <option value="" disabled>
                  Select Vehicle Type
                </option>
                <option value="car">Car</option>
                <option value="bike">Bike</option>
                <option value="scooter">Scooter</option>
              </select>
              {touched.vehicleType && errors.vehicleType && (
                <p className="text-red-500 text-xs">{errors.vehicleType}</p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full mt-3 py-2 rounded-xl text-white font-semibold shadow-lg transition-all duration-200 flex items-center justify-center gap-3 ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-gray-900 hover:scale-105"
            }`}
          >
            {loading ? "Creating Account..." : "Create Captain Account"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-1">
          <hr className="flex-1 border-gray-300" />
          <span className="px-3 text-gray-400 text-sm">Or</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        {/* Google + Back */}
        <div className="flex flex-col ">
          <button
            onClick={() => navigate("/captain-login")}
            className="w-full py-1.5 rounded-2xl bg-gray-100 text-black font-semibold shadow-lg hover:scale-105 flex items-center justify-center gap-3"
          >
            <span>Back to Login</span>
            <FaArrowRight />
          </button>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default CaptainSignup;
