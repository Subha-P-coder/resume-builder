import React from "react";
import ProfileInfoCard from "../../cards/ProfileInfoCard";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.svg";

const Navbar = () => {
  return (
    <div className="h-16 bg-white border border-b border-gray-200/50 backdrop-blur-[2px] py-2.5 px-4 md:px-0 sticky top-0 z-30">
      <div className="container mx-auto flex items-center justify-between gap-5 pr-2 pl-2 md:pr-8 md:pl-8 lg:pr-16 lg:pl-16">
        <Link to="/dashboard">
          <div className="text-lg font-extrabold  md:text-2xl md:font-extrabold text-gray-900 tracking-tight flex  ">
            <img src={logo} type="image/svg+xml" className="w-6 h-6 mr-3 md:w-8 md:h-8" />
            Resume<span className="text-purple-600">Builder</span>
          </div>
        </Link>

        <ProfileInfoCard />
      </div>
    </div>
  );
};

export default Navbar;
