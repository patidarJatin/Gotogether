import { GrPowerReset } from "react-icons/gr";
import { FaLocationArrow } from "react-icons/fa6";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { MdEmail } from "react-icons/md";
import { useFormik } from "formik";
import * as Yup from "yup";

const ForgetPassword = () => {
  const navigate = useNavigate();

  const initialValues = {
    email: "",
  };

  const forgetSchema = Yup.object({
    email: Yup.string().email().required("Please Enter Validate Email"),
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
    validationSchema: forgetSchema,
    onSubmit: (values) => {
      console.log(values);
      setValues(initialValues);
      navigate("/otpverify");
    },
  });

  return (
    <div className="flex items-center justify-center w-full h-screen bg-[#FAFAF5]">
      <div className="w-[80vw] max-w-md  backdrop-blur-md shadow-xl rounded-2xl p-10 bg-white">
        {/* Logo / Icon */}
        <div className="flex justify-center mb-2">
          <GrPowerReset className="text-3xl text-gray-800  shadow-lg" />
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-center text-gray-800 mb-1 font-serif">
          Find Your Account
        </h2>
        <p className="text-center text-gray-500 text-xs mb-8 font-semibold">
          Enter Your Registration Email
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col ">
            <label htmlFor="email" className="font-semibold font-sans text-lg ">
              Email
            </label>
            <div className="flex relative gap-3 p-1">
              <MdEmail className="absolute top-3 left-3 font-bold text-lg -px-20 " />
              <input
                className=" border border-gray-500 py-1 px-8 outline-none w-full rounded-md    "
                type="email"
                name="email"
                placeholder="Enter Your Email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>
            {errors.email && touched.email ? (
              <p className="text-red-500 text-xs ">{errors.email}</p>
            ) : null}
          </div>

          <button
            type="submit"
            className="w-full py-1.5 rounded-xl mt-3 bg-gray-900 text-white font-semibold  shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-3"
          >
            <span>Send OTP</span>
            <FaLocationArrow />
          </button>
        </form>

        <div className="flex items-center justify-center mt-3 ">
          <button
            className="w-full py-1.5 rounded-xl bg-gray-100 text-black font-semibold  shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-3"
            onClick={() => navigate("/login")}
          >
            <FaArrowLeft />
            <span> Back to Login</span>
          </button>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default ForgetPassword;
