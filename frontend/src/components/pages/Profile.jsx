// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { fetchUserProfile } from "../../store/actions/UserAction";

// const PersonalInfo = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { data, loading, error } = useSelector((state) => state.userReducer);
//   const token = localStorage.getItem("token");

//   // 🔹 Redirect if not logged in
//   useEffect(() => {
//     if (!token) {
//       navigate("/users/login");
//     } else {
//       dispatch(fetchUserProfile());
//     }
//   }, [token, dispatch, navigate]);

//   const user = data?.user;
//   return (
//     <div className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-6 mt-8">
//       {/* Title */}
//       <h2 className="text-3xl font-bold mb-6">Personal info</h2>

//       {/* Profile Section */}
//       <div className=" mb-6">
//           {/* Avatar */}
//           <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
//             {/* You can use an <img /> for actual image */}
//             <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
//               <circle cx="12" cy="9" r="5" />
//               <path d="M12 14c-4.418 0-8 1.79-8 4v1h16v-1c0-2.21-3.582-4-8-4z" />
//             </svg>
//           </div>
         
        
//       </div>

//       {/* Info Sections */}
//       {data.map((item,key)=>{
//         <div className="space-y-5">
//         {/* Name */}
//         <div>
//           <div className="text-sm text-gray-500">Name</div>
//           <div className="font-medium">{item.username}</div>
//         </div>
//         {/* Phone */}
//         <div>
//           <div className="text-sm text-gray-500">Phone number</div>
//           <div className="flex items-center font-medium">
//             +918305957906
//             <span className="ml-2">
//               <svg className="w-4 h-4 text-yellow-400 inline" fill="currentColor" viewBox="0 0 20 20">
//                 <circle cx="10" cy="10" r="10" />
//               </svg>
//             </span>
//           </div>
//         </div>
//         {/* Email */}
//         <div>
//           <div className="text-sm text-gray-500">Email</div>
//           <div className="flex items-center font-medium">
//             {item.email}
//             <span className="ml-2">
//               <svg className="w-4 h-4 text-green-500 inline" fill="currentColor" viewBox="0 0 20 20">
//                 <circle cx="10" cy="10" r="10" />
//               </svg>
//             </span>
//           </div>
//         </div>
//         {/* Language */}
//         <div>
//           <div className="text-sm text-gray-500">Language</div>
//           <div className="font-medium flex items-center">
//             Update device language
//             <svg className="w-4 h-4 text-gray-400 ml-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//               <path d="M9 5l7 7-7 7" />
//             </svg>
//           </div>
//         </div>
//       </div>
//       })}
//     </div>
//   );
// };

// export default PersonalInfo;
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchUserProfile } from "../../store/actions/UserAction";

const PersonalInfo = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data, loading, error } = useSelector((state) => state.userReducer);
  const token = localStorage.getItem("token");

  // Redirect if not logged in
  useEffect(() => {
    if (!token) {
      navigate("/users/login");
    } else {
      dispatch(fetchUserProfile());
    }
  }, [token, dispatch, navigate]);

  const user = data?.user;

  if (loading) {
    return <div className="max-w-xl mx-auto p-6 mt-8">Loading...</div>;
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto p-6 mt-8 text-red-600">
        Error loading user info: {error}
      </div>
    );
  }

  if (!user) {
    return null; // or some placeholder
  }

  return (
    <div className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-6 mt-8">
      {/* Title */}
      <h2 className="text-3xl font-bold mb-6">Personal info</h2>

      {/* Profile Section */}
      <div className="mb-6">
        {/* Avatar */}
        <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
          {/* You can use an <img /> for actual image */}
          <svg
            className="w-12 h-12 text-gray-400"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="9" r="5" />
            <path d="M12 14c-4.418 0-8 1.79-8 4v1h16v-1c0-2.21-3.582-4-8-4z" />
          </svg>
        </div>
      </div>

      {/* Info Sections */}
      <div className="space-y-5">
        {/* Name */}
        <div>
          <div className="text-sm text-gray-500">Name</div>
          <div className="font-medium">{user.username}</div>
        </div>
        {/* Phone */}
        <div>
          <div className="text-sm text-gray-500">Phone number</div>
          <div className="flex items-center font-medium">
            {user.phone || "+918305957906"}
            <span className="ml-2">
              <svg
                className="w-4 h-4 text-yellow-400 inline"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <circle cx="10" cy="10" r="10" />
              </svg>
            </span>
          </div>
        </div>
        {/* Email */}
        <div>
          <div className="text-sm text-gray-500">Email</div>
          <div className="flex items-center font-medium">
            {user.email}
            <span className="ml-2">
              <svg
                className="w-4 h-4 text-green-500 inline"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <circle cx="10" cy="10" r="10" />
              </svg>
            </span>
          </div>
        </div>
        {/* Language */}
        <div>
          <div className="text-sm text-gray-500">Language</div>
          <div className="font-medium flex items-center">
            Update device language
            <svg
              className="w-4 h-4 text-gray-400 ml-2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfo;

