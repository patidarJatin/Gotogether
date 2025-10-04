
import { useState } from "react";
import { FiMapPin, FiSquare, FiSend } from "react-icons/fi";

export default function FirstTrip() {
  const [location, setLocation] = useState("");
  const [destination, setDestination] = useState("");

  return (
    <div className="h-[90vh] flex items-center justify-center bg-white px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl items-center">
        {/* Left Section */}
        <div className="space-y-6">
          <h1 className="text-4xl font-bold leading-tight">
            Get ready for your <br /> first trip
          </h1>
          <p className="text-gray-600 text-lg">
            Discover the convenience of Uber. Request a ride now, or schedule one
            for later directly from your browser.
          </p>

          <div className="p-4 space-y-4 shadow-md rounded-2xl border border-gray-200">
            <div className="flex items-center space-x-2">
              <FiMapPin className="text-gray-500" size={20} />
              <input
                type="text"
                placeholder="Enter location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="flex-1 border-none outline-none p-2 bg-transparent"
              />
              <FiSend className="text-gray-500 cursor-pointer" size={20} />
            </div>

            <div className="flex items-center space-x-2">
              <FiSquare className="text-gray-500" size={20} />
              <input
                type="text"
                placeholder="Enter destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="flex-1 border-none outline-none p-2 bg-transparent"
              />
            </div>

            <button className="w-full bg-black text-white hover:bg-gray-800 rounded-xl py-2 font-medium">
              See prices
            </button>
          </div>
        </div>

        {/* Right Section - Image */}
        <div className="flex justify-center">
          <img
            src="generated-image.png"
            alt=" Ride Illustration"
            // className="rounded-2xl shadow-lg w-full max-w-md"
            className="rounded-2xl shadow-lg w-full h-[450px] object-cover"

          />
        </div>
      </div>
    </div>
  );
}
