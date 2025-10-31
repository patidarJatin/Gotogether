import React from "react";

const Main = () => {
  return (
    <div className="px-[7%] py-5 md:py-12">
      <h1 className="text-2xl md:text-4xl font-sans font-bold mt-7  md:mt-10 md:mb-10 text-center md:text-left">
        Book your trip on your phone or computer
      </h1>

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
        {/* part 1 - Images */}
        <div className="hidden md:flex flex-col gap-10 items-center md:items-start">
          <img
            className="h-52 w-96 rounded-md object-cover"
            src="img1.webp"
            alt="trip step 1"
          />
          <img
            className="h-52 w-96 rounded-md object-cover"
            src="img2.webp"
            alt="trip step 2"
          />
          <img
            className="h-52 w-96 rounded-md object-cover"
            src="img3.webp"
            alt="trip step 3"
          />
        </div>

        {/* part 2 - Timeline line */}
        <div className="hidden md:flex flex-col items-center mt-5">
          <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
          <div className="w-0.5 h-60 bg-gray-800"></div>
          <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
          <div className="w-0.5 h-60 bg-gray-800"></div>
          <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
        </div>

        {/* part 3 - Text steps */}
        <div className="hidden md:flex flex-col gap-44 md:w-[60%]">
          <div>
            <h2 className="font-semibold text-lg mb-2">1. Add your trip details</h2>
            <p className="text-gray-700">
              Enter your pickup spot and destination, and check prices for your
              trip.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-lg mb-2">2. Pay easily</h2>
            <p className="text-gray-700">
              Add your preferred payment method, then choose among the ride
              options available in your location.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-lg mb-2">3. Meet your driver</h2>
            <p className="text-gray-700">
              Uber will match you with a driver nearby, and you’ll get updates
              on your phone or computer about when to meet them.
            </p>
          </div>
        </div>
      </div>
      
  

      {/* Mobile vertical layout (line in middle of cards) */}
      <div className="md:hidden flex flex-col items-center mt-7" >
        <div>
          <img
            className="h-52 w-96 rounded-md object-cover mb-3"
            src="img1.webp"
            alt="trip step 1"
          />
          <h2 className="font-semibold text-lg mb-2">1. Add your trip details</h2>
            <p className="text-gray-700 mb-4">
              Enter your pickup spot and destination, and check prices for your
              trip.
            </p>
        </div>
        <div>
          <img
            className="h-52 w-96 rounded-md object-cover mb-3"
            src="img2.webp"
            alt="trip step 2"
          />
          <h2 className="font-semibold text-lg mb-2">2. Pay easily</h2>
            <p className="text-gray-700 mb-4">
              Add your preferred payment method, then choose among the ride
              options available in your location.
            </p>
        </div>
        <div>
          <img
            className="h-52 w-96 rounded-md object-cover mb-3"
            src="img3.webp"
            alt="trip step 3"
          />
          <h2 className="font-semibold text-lg mb-2">3. Meet your driver</h2>
            <p className="text-gray-700 mb-4">
              Uber will match you with a driver nearby, and you’ll get updates
              on your phone or computer about when to meet them.
            </p>
        </div>
      </div>

      {/* this is destop part  */}
      {/* <h1 className="text-2xl md:text-4xl font-sans font-bold mt-7  md:mt-10 md:mb-10 text-center md:text-left">Ways to rides </h1>
      <div className=" md:flex gap-15" >
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 w-[35%] h-52 bg-gray-100 p-4 rounded-md">
        <div className="flex flex-col items-start gap-5 ">
          <h1 className="font-bold text-2xl">Bike</h1>
          <p className="text-gray-700">Get affordable motorbike rides in a minutes at your doorstep</p>
          <button className="content-start rounded-full bg-gray-300 px-8 font-semibold py-1">Detail</button>
        </div>
        <div>
          <img className="h-44 w-56 rounded-md object-cover" src="img4.webp" alt="Bike" />
        </div>
      </div>
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 w-[45%] h-52 bg-gray-100 p-4 rounded-md">
        <div className="flex flex-col items-start gap-5 ">
          <h1 className="font-bold text-2xl">Car</h1>
          <p className="text-gray-700">Get affordable motorbike rides in a minutes at your doorstep</p>
          <button className="content-start rounded-full bg-gray-300 px-8 font-semibold py-1">Detail</button>
        </div>
        <div>
          <img className="h-44 w-56 rounded-md object-cover" src="img5.png" alt="Car" />
        </div>
      </div>
      </div> */}
      <h1 className="text-3xl md:text-4xl font-sans font-bold mt-10 mb-6 text-center md:text-left text-gray-800">
  Ways to Ride
</h1>

<div className="flex flex-col md:flex-row gap-6 md:gap-10 justify-center md:justify-start flex-wrap">

  {/* --- Bike Card --- */}
  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 w-full md:w-[45%] bg-white shadow-md hover:shadow-xl rounded-2xl p-6 transition-all duration-300">
    <div className="flex flex-col items-start gap-4 sm:w-2/3">
      <h2 className="font-bold text-2xl text-blue-600">Bike</h2>
      <p className="text-gray-600 text-sm md:text-base leading-relaxed">
        Get affordable motorbike rides in minutes — quick, convenient, and at your doorstep.
      </p>
      <button className="rounded-full bg-blue-100 text-blue-700 px-6 py-2 text-sm font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300">
        Details
      </button>
    </div>
    <div className="sm:w-1/3">
      <img
        className="h-36 w-44 md:h-44 md:w-56 rounded-lg object-cover"
        src="img4.webp"
        alt="Bike"
      />
    </div>
  </div>

  {/* --- Car Card --- */}
  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 w-full md:w-[45%] bg-white shadow-md hover:shadow-xl rounded-2xl p-6 transition-all duration-300">
    <div className="flex flex-col items-start gap-4 sm:w-2/3">
      <h2 className="font-bold text-2xl text-green-600">Car</h2>
      <p className="text-gray-600 text-sm md:text-base leading-relaxed">
        Travel comfortably with affordable car rides — safe, easy, and available anytime.
      </p>
      <button className="rounded-full bg-green-100 text-green-700 px-6 py-2 text-sm font-semibold hover:bg-green-600 hover:text-white transition-all duration-300">
        Details
      </button>
    </div>
    <div className="sm:w-1/3">
      <img
        className="h-36 w-44 md:h-44 md:w-56 rounded-lg object-cover"
        src="img5.png"
        alt="Car"
      />
    </div>
  </div>
</div>

    </div>

    
  );
};




export default Main;
