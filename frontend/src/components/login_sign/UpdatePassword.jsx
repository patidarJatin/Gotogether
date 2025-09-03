
import React, { useState } from "react";
import { GrPowerReset } from "react-icons/gr";
import { FaEye, FaEyeSlash, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";;
import { ToastContainer } from "react-toastify";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaArrowRight } from "react-icons/fa6";

const UpdatePassword = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const initialValues = {
    password: "",
    confirmPassword: "",
  };

  const loginSchema = Yup.object({
    password: Yup.string()
      .min(8)
      .max(10)
      .required("Please Enter required filed.")
      .matches(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,10}$/,
        "Password must contain at least one Upper and Lower letter, one number, and one special character."
      ),
    confirmPassword: Yup.string()
      .required("Confirm Password is required")
      .oneOf([Yup.ref("password")], "Passwords must match"),
  });

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    setValues,
  } = useFormik({
    initialValues: initialValues,
    validationSchema: loginSchema,
    onSubmit: (values) => {
      console.log("Passwords match! Submitting values:", values);
      setValues(initialValues);
    },
  });

  return (
    <div
      className="flex items-center justify-center w-full h-screen bg-[#FAFAF5]"
      
    >
      <div className="w-[80vw] max-w-md backdrop-blur-md shadow-xl rounded-2xl p-10  bg-white">
        {/* Logo / Icon */}
        <div className="flex justify-center mb-2">
          <GrPowerReset className="text-xl w-12 h-10 bg-[#f6f1e0] p-1 rounded-xl shadow-lg" />
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-center text-gray-800 mb-1 font-serif">
          Update Your Password
        </h2>
        <p className="text-center text-gray-500 text-xs mb-8 font-semibold">
          create your new password
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="font-semibold font-sans text-lg"
            >
              Password
            </label>
            <div className="flex relative gap-2 p-2 w-full">
              <FaLock className="absolute left-2 top-1/2 -translate-y-1/2 text-lg " />
              <input
                className=" border-b-1 py-1 px-7 outline-none w-full "
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="off"
                placeholder="Enter Your Password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <span
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xl cursor-pointer "
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>
            {errors.password && touched.password ? (
              <p className="text-red-500 text-xs ">{errors.password}</p>
            ) : null}
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="confirmPassword"
              className="font-semibold font-sans text-lg"
            >
              Confirm Password
            </label>
            <div className="flex relative gap-2 p-2 w-full">
              <FaLock className="absolute left-2 top-1/2 -translate-y-1/2 text-lg " />
              <input
                className=" border-b-1 py-1 px-7 outline-none w-full "
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                autoComplete="off"
                placeholder="Enter Your Password"
                value={values.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <span
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xl cursor-pointer "
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>
            {/* Display error for confirmPassword field */}
            {errors.confirmPassword && touched.confirmPassword ? (
              <p className="text-red-500 text-xs ">{errors.confirmPassword}</p>
            ) : null}
          </div>

          <button
            type="submit"
            className='w-full py-1.5 mt-2 rounded-xl bg-gray-900 text-white font-semibold  shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-3'
          >
            Create New Password
          </button>
          <button
          type='button'
            className='w-full py-1.5 rounded-2xl mt-3 bg-gray-100 text-black font-semibold  shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-3'
           onClick={()=>navigate('/login')}
          >
           <span> Back to Login</span><FaArrowRight />
          </button>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default UpdatePassword;