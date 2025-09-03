import { FaLocationArrow } from "react-icons/fa6";
import { MdOutlineVerified } from "react-icons/md";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useFormik } from "formik";
import * as Yup from "yup";
import Countdown from 'react-countdown';

const OtpVerify = () => {
  const navigate = useNavigate();

  const initialValues = {
    otp1: "",
    otp2: "",
    otp3: "",
    otp4: "",
    otp5: "",
    otp6: "",
  };

  const otpSchema = Yup.object({
    otp1: Yup.string().required(""),
    otp2: Yup.string().required(""),
    otp3: Yup.string().required(""),
    otp4: Yup.string().required(""),
    otp5: Yup.string().required(""),
    otp6: Yup.string().required(""),
  });

  const { values, errors, touched, handleBlur, handleSubmit, setFieldValue } =
    useFormik({
      initialValues: initialValues,
      validationSchema: otpSchema,
      onSubmit: (values) => {
        console.log(values);
        navigate("/resetpassword");
      },
    });

  const otpArray = ["otp1", "otp2", "otp3", "otp4", "otp5", "otp6"];

  const inputChange = (event, item, index) => {
    const value = event.target.value.replace(/[^0-9]/g, "");
    setFieldValue(item, value.slice(0, 1));

    if (value.length === 1 && index < otpArray.length - 1) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
  };

  // Check if any of the OTP fields are empty
  const isOtpIncomplete = Object.values(values).some((value) => value === "");

  return (
    <div
      className="flex items-center justify-center w-full min-h-screen bg-[#FAFAF5] "
    >
      <div className="w-[80vw] max-w-md  backdrop-blur-md shadow-2xl rounded-3xl p-10 bg-white">
        {/* Logo / Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-blue-600/10 p-4 rounded-full shadow-lg">
            <MdOutlineVerified className="text-4xl text-blue-800" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2 font-serif">
          Verify OTP
        </h2>
        <p className="text-center text-gray-600 text-sm mb-8 font-semibold">
          Please enter the 6-digit code sent to your email.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="flex justify-center space-x-2 mb-6">
            {otpArray.map((item, index) => (
              <input
                key={item}
                id={`otp-input-${index}`}
                name={item}
                type="text"
                maxLength={1}
                inputMode="numeric"
                pattern="[0-9]{1}"
                value={values[item]}
                onChange={(e) => inputChange(e, item, index)}
                onBlur={handleBlur}
                className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-12 lg:h-12 
                  text-lg sm:text-lg md:text-xl 
                  text-center font-semibold text-gray-900 
                  border-2 rounded-xl shadow-inner outline-none transition-all duration-200
                  ${touched[item] && errors[item]
                    ? "border-red-500 focus:border-red-500"
                    : "border-blue-400 focus:border-blue-600"
                  } focus:ring-2 focus:ring-blue-200`}

              />
            ))}
          </div>

          <button
            // Pass the boolean result of the check to the disabled prop
            disabled={isOtpIncomplete}
            type="submit"
            className={`w-full py-1.5 rounded-xl text-white font-bold text-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3
              ${isOtpIncomplete ? 'bg-gray-400 cursor-not-allowed' : 'bg-gray-800 hover:bg-gray-800'}`}
          >
            <span>Verify OTP</span>
            <FaLocationArrow className="transform rotate-45" />
          </button>
        </form>

        <div className="mt-4">
          <button
            className='w-full py-1.5 rounded-2xl bg-gray-100 text-black font-semibold  shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-3'
          >
            <FaArrowLeft />
            <span>Back to login</span>
          </button>
        </div>
        <Countdown 
        renderer={({minutes,seconds,completed})=>{
          if(completed){
            return(
              <div className="mt-4">
                <button
                className='w-full py-1.5 rounded-2xl bg-gray-100 text-black font-semibold  shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-4'
              >
                <FaArrowLeft />
                <span>Resend OTP</span>
              </button>
              </div>
            )
          }else{
            return(
              <div>
                <button className="w-full py-1.5 rounded-xl mt-4 bg-gray-200 text-blue-700 font-semibold shadow-md hover:bg-gray-300 transition-all duration-300 flex items-center justify-center gap-3">
                <span>{"0"+minutes}:{seconds <10 ? `0${seconds}` : seconds}</span>
                </button>
              </div>
                
              
            )
          }
        }}
        date={new Date(Date.now() + 2*60*1000)}/>
      </div>
      <ToastContainer />
    </div>
  );
};

export default OtpVerify;