// import React, { useState } from "react";
// import { IoPersonAdd, IoPersonSharp } from "react-icons/io5";
// import { FcGoogle } from "react-icons/fc";
// import {
//   FaArrowRight,
//   FaEye,
//   FaEyeSlash,
//   FaLock,
// } from "react-icons/fa";
// import {  useNavigate } from "react-router-dom";
// import { handleError } from "../../utils/Toast";
// import { ToastContainer } from "react-toastify";
// import { MdEmail } from "react-icons/md";
// import { useFormik } from "formik";
// import * as Yup from "yup";

// const Signup = () => {
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);

//   const initialValues = {
//     username: "",
//     email: "",
//     password: "",
//   };

//   const signupSchema = Yup.object({
//     username: Yup.string().min(3).max(100).required("Please Enter required filed."),
//     email: Yup.string().email().required("Please Enter Validate Email"),
//     password: Yup.string()
//       .min(8)
//       .max(10)
//       .required("Please Enter required filed.")
//       .matches(
//         /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,10}$/,
//         "Password must contain at least one Upper and Lower letter, one number, and one special character."
//       ),
//   });

//   const {
//     values,
//     errors,
//     touched,
//     handleBlur,
//     handleChange,
//     handleSubmit,
//     setValues,
//   } = useFormik({
//     initialValues: initialValues,
//     validationSchema: signupSchema,
//     onSubmit: (values) => {
//       console.log(values);
//       setValues(initialValues);
//       navigate("/login")
//     },
//   });
//   console.log(errors);

//   return (
//     <div
//       className="flex items-center justify-center w-full h-screen bg-[#FAFAF5] "
     
//     >
//       <div className="w-[80vw] max-w-md  backdrop-blur-md shadow-xl rounded-2xl p-10 bg-white">
//         {/* Logo / Icon */}
//         <div className="flex justify-center mb-2">
//           <IoPersonAdd className="text-3xl text-gray-600  shadow-lg"  />
//         </div>

//         {/* Title */}
//         <h2 className="text-xl font-bold text-center text-gray-800 mb-1 font-serif">
//           Create New Account
//         </h2>
//         <p className="text-center text-gray-500 text-xs mb-8 font-semibold">
//           Sign Up to Continue
//         </p>

//         {/* Form */}
//         <form onSubmit={handleSubmit}>
//         <div className="flex flex-col">
//             <label htmlFor="text" className="font-semibold font-sans ">
//               Full Name
//             </label>
//             <div className="flex relative gap-1 p-1">
//               <IoPersonSharp className="absolute mt-2 font-bold text-lg " />

//               <input
//                 className=" border-b-1 py-1 px-7 outline-none w-full   "
//                 type="text"
//                 name="username"
//                 autoComplete="off"
//                 placeholder="Enter Your name"
//                 value={values.username}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//               />
//             </div>
//             {errors.username && touched.username ? (
//               <p className="text-red-500 text-xs ">{errors.username}</p>
//             ) : null}
//           </div>
//           <div className="flex flex-col ">
//             <label htmlFor="email" className="font-semibold font-sans  ">
//               Email
//             </label>
//             <div className="flex relative gap-1 p-1">
//               <MdEmail className="absolute mt-2 font-bold text-lg " />
//               <input
//                 className=" border-b-1 py-1 px-7 outline-none w-full   "
//                 type="email"
//                 name="email"
//                 autoComplete="off"
//                 placeholder="Enter Your Email"
//                 value={values.email}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//               />
//             </div>
//             {errors.email && touched.email ? (
//               <p className="text-red-500 text-xs ">{errors.email}</p>
//             ) : null}
//           </div>
//           <div className="flex flex-col">
//             <label
//               htmlFor="password"
//               className="font-semibold font-sans"
//             >
//               Password
//             </label>
//             <div className="flex relative gap-1 p-1 w-full">
//               <FaLock className="absolute left-2 top-1/2 -translate-y-1/2 text-lg " />
//               <input
//                 className=" border-b-1 py-1 px-7 outline-none w-full "
//                 // type="password"
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 autoComplete="off"
//                 placeholder="Enter Your Password"
//                 value={values.password}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//               />
//               <span
//                 className="absolute right-2 top-1/2 -translate-y-1/2 text-xl  cursor-pointer "
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? <FaEye /> : <FaEyeSlash />}
//               </span>
//             </div>
//             {errors.password && touched.password ? (
//               <p className="text-red-500 text-xs ">{errors.password}</p>
//             ) : null}
           
//           </div>

//           <button
//             type="submit"
//              className='w-full mt-2 py-1.5 rounded-xl bg-gray-900  text-white font-semibold  shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-3'
//              onClick={()=>{
//               if (!values.email || !values.password || !values.text) {
//                 handleError("Please Enter Required Filled.");
//               }
//              }}
//           >
//             Get Started
//           </button>
//         </form>

//         {/* Divider */}
//         <div className="flex items-center my-1">
//           <hr className="flex-1 border-gray-300" />
//           <span className="px-3 text-gray-400 text-sm">Or sign up with</span>
//           <hr className="flex-1 border-gray-300" />
//         </div>

//         <div className="flex flex-col justify-center gap-2 ">
//            <button className='w-full py-1.5 rounded-2xl bg-gray-100 text-black font-semibold  shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-3'
//           >
//             <FcGoogle  className="text-lg"/>
//             <span>Continue with Google</span>
//           </button >
//           <button
//           className='w-full py-1.5 rounded-2xl bg-gray-100 text-black font-semibold  shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-3'
//            onClick={()=>navigate('/users/login')}
//           >
//            <span> Back to Login</span><FaArrowRight />
//           </button>
//         </div>
//       </div>
//       <ToastContainer />
//     </div>
//   );
// };

// export default Signup;

import React, { useState, useEffect } from "react";
import { IoPersonAdd, IoPersonSharp } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import { FaArrowRight, FaEye, FaEyeSlash, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { handleError, handleSuccess } from "../../utils/Toast";
import { ToastContainer } from "react-toastify";
import { MdEmail } from "react-icons/md";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { userSignup } from "../../store/actions/UserAction";

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { data, error, loading } = useSelector((state) => state.userReducer);
  const [showPassword, setShowPassword] = useState(false);

  // watch redux changes
  useEffect(() => {
    if (data) {
        handleSuccess("Login Successful 🎉");
        setTimeout(() => {
                navigate("/home");
              }, 800);
    }
    if (error) {
      handleError(error);
    }
  }, [data, error, navigate]);

  const initialValues = {
    username: "",
    email: "",
    password: "",
  };

  const signupSchema = Yup.object({
    username: Yup.string()
      .min(3)
      .max(100)
      .required("Please enter your name."),
    email: Yup.string()
      .email("Invalid email address")
      .required("Please enter a valid email."),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .max(10, "Password cannot exceed 10 characters")
      .required("Password is required")
      .matches(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])/,
        "Must contain upper/lowercase, number and special character"
      ),
  });

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues,
      validationSchema: signupSchema,
      onSubmit: async (formValues) => {
        dispatch(userSignup(formValues)); // 🔹 call redux action
      },
    });

  return (
    <div className="flex items-center justify-center w-full h-screen bg-[#FAFAF5]">
      <div className="w-[80vw] max-w-md backdrop-blur-md shadow-xl rounded-2xl p-10 bg-white">
        {/* Logo / Icon */}
        <div className="flex justify-center mb-2">
          <IoPersonAdd className="text-3xl text-gray-600 shadow-lg" />
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-center text-gray-800 mb-1 font-serif">
          Create New Account
        </h2>
        <p className="text-center text-gray-500 text-xs mb-8 font-semibold">
          Sign Up to Continue
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Username */}
          <div className="flex flex-col">
            <label htmlFor="username" className="font-semibold font-sans">
              Full Name
            </label>
            <div className="flex relative gap-1 p-1">
              <IoPersonSharp className="absolute mt-2 font-bold text-lg" />
              <input
                className="border-b-1 py-1 px-7 outline-none w-full"
                type="text"
                name="username"
                autoComplete="off"
                placeholder="Enter Your Name"
                value={values.username}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>
            {errors.username && touched.username && (
              <p className="text-red-500 text-xs">{errors.username}</p>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label htmlFor="email" className="font-semibold font-sans">
              Email
            </label>
            <div className="flex relative gap-1 p-1">
              <MdEmail className="absolute mt-2 font-bold text-lg" />
              <input
                className="border-b-1 py-1 px-7 outline-none w-full"
                type="email"
                name="email"
                autoComplete="off"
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
          <div className="flex flex-col">
            <label htmlFor="password" className="font-semibold font-sans">
              Password
            </label>
            <div className="flex relative gap-1 p-1 w-full">
              <FaLock className="absolute left-2 top-1/2 -translate-y-1/2 text-lg" />
              <input
                className="border-b-1 py-1 px-7 outline-none w-full"
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="off"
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
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full mt-2 py-1.5 rounded-xl text-white font-semibold shadow-lg transition-all duration-200 flex items-center justify-center gap-3 ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-gray-900 hover:scale-105"
            }`}
          >
            {loading ? "Signing up..." : "Get Started"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-2">
          <hr className="flex-1 border-gray-300" />
          <span className="px-3 text-gray-400 text-sm">Or sign up with</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        {/* Google + Back */}
        <div className="flex flex-col justify-center gap-2">
          <button className="w-full py-1.5 rounded-2xl bg-gray-100 text-black font-semibold shadow-lg transition-all duration-200 hover:scale-105 flex items-center justify-center gap-3">
            <FcGoogle className="text-lg" />
            <span>Continue with Google</span>
          </button>
          <button
            className="w-full py-1.5 rounded-2xl bg-gray-100 text-black font-semibold shadow-lg transition-all duration-200 hover:scale-105 flex items-center justify-center gap-3"
            onClick={() => navigate("/users/login")}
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

export default Signup;
