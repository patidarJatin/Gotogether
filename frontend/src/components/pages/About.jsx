import React from "react";
import { motion } from "framer-motion";
import { FaUsers, FaMapMarkedAlt, FaLaptopCode } from "react-icons/fa";

const About = () => {
  return (
    <div className="bg-gray-50 text-gray-800 min-h-screen pt-30 pb-10 px-[7%]">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4">
          About <span className="text-gray-900">GoTogether</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          A project designed by college-going students from the School of Computer Science 
          and Information Technology, Devi Ahilya Vishwavidyalaya — connecting friends for smarter, fun travel experiences.
        </p>
      </motion.div>

      {/* Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
        >
          <div className="flex justify-center text-4xl text-blue-500 mb-4">
            <FaUsers />
          </div>
          <h2 className="text-xl font-semibold text-center mb-2">Our Purpose</h2>
          <p className="text-center text-gray-600 text-sm">
            GoTogether is made to simplify trip planning for college students — 
            whether it’s a weekend trip, college fest,college going students or group adventure. Plan it, 
            share it, and enjoy it together.
          </p>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
        >
          <div className="flex justify-center text-4xl text-green-500 mb-4">
            <FaMapMarkedAlt />
          </div>
          <h2 className="text-xl font-semibold text-center mb-2">Smart Travel</h2>
          <p className="text-center text-gray-600 text-sm">
            Find routes, estimate costs, and explore locations effortlessly. 
            GoTogether integrates map-based planning — inspired by modern travel platforms.
          </p>
        </motion.div>

        {/* Card 3 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
        >
          <div className="flex justify-center text-4xl text-purple-500 mb-4">
            <FaLaptopCode />
          </div>
          <h2 className="text-xl font-semibold text-center mb-2">Built by Students</h2>
          <p className="text-center text-gray-600 text-sm">
            Developed by passionate BCA Computer Science students 
            from DAVV to apply real-world MERN stack development skills in a creative way.
          </p>
        </motion.div>
      </div>

      {/* Mission Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="mt-16 text-center max-w-3xl mx-auto"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
        <p className="text-gray-600 text-lg">
          To encourage collaboration, exploration, and innovation among young minds 
          by building smart digital tools that enhance student life experiences.
        </p>
      </motion.div>

      {/* College Credit */}
      <div className="mt-16 bg-blue-600 text-white p-6 rounded-2xl shadow-lg text-center">
        <h3 className="text-xl font-semibold mb-2">
          🎓 School of Computer Science and Information Technology
        </h3>
        <p className="text-sm">
          Devi Ahilya Vishwavidyalaya, Indore — Where ideas meet innovation.
        </p>
      </div>
      
    </div>
  );
};

export default About;
