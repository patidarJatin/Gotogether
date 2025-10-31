import React from "react";
import Header from "./Header";
import Main from "./Main";
import Footer from "./Footer";

const Home = () => {
  return (
    <div className="w-full h-screen overflow-x-hidden overflow-y-auto scroll-smooth ">
      <div>
        <Header />
        <Main />
        <Footer/>
      </div>
    </div>
  );
};

export default Home;
