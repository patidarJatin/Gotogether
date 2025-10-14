import React from "react";
import Navbar from "./Navbar";
import Header from "./Header";
import Main from "./Main";

const Home = () => {
  return (
    <div className="w-full h-screen overflow-x-hidden overflow-y-auto scroll-smooth">
      {/* Fixed Navbar */}
      <Navbar />

      {/* Page Content with padding to avoid overlap */}
      <div>
        <Header />
        <Main />
      </div>
    </div>
  );
};

export default Home;
