import React from "react";
import { FaUser, FaClock, FaLocationArrow, FaMapMarkerAlt } from "react-icons/fa";

const Rides = () => {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col  ">

      {/* Main Section */}
      <main className="flex flex-col lg:flex-row flex-1 mt-16">
        {/* Left side form */}
        <div className="w-full lg:w-1/3 p-6 flex justify-center items-start">
          <div className="w-full max-w-md border rounded-xl shadow p-6 space-y-4">
            <h2 className="text-xl font-semibold">Get a ride</h2>

            {/* Pickup */}
            <div className="flex items-center border rounded-lg p-3 space-x-3">
              <FaMapMarkerAlt className="text-gray-500" />
              <input
                type="text"
                placeholder="Pickup location"
                className="w-full outline-none text-gray-700"
              />
            </div>

            {/* Dropoff */}
            <div className="flex items-center border rounded-lg p-3 space-x-3">
              <FaLocationArrow className="text-gray-500" />
              <input
                type="text"
                placeholder="Dropoff location"
                className="w-full outline-none text-gray-700"
              />
            </div>

            {/* Pickup time */}
            <div className="flex items-center border rounded-lg p-3 space-x-3">
              <FaClock className="text-gray-500" />
              <select className="w-full outline-none text-gray-700">
                <option>Pickup now</option>
                <option>Schedule for later</option>
              </select>
            </div>

            {/* For Me */}
            <div className="flex items-center border rounded-lg p-3 space-x-3">
              <FaUser className="text-gray-500" />
              <select className="w-full outline-none text-gray-700">
                <option>For me</option>
                <option>For someone else</option>
              </select>
            </div>

            <button className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-900">
              Search
            </button>
          </div>
        </div>

        {/* Right side map */}
        <div className="w-full lg:w-2/3 h-[500px] lg:h-auto">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14666.5287825916!2d77.398!3d23.2599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c43d3b50b4d1f%3A0xf93a03b1b2c99!2sBhopal!5e0!3m2!1sen!2sin!4v1634901234567!5m2!1sen!2sin"
            className="w-full h-full border-0"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </main>
    </div>
  );
};

export default Rides;
