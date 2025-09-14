import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import HERO_IMG from "../../assets/Hero_img.png";
import SignUp from "../Auth/SignUp";
import Login from "../Auth/Login";
import Modal from "../../components/Modal";
import logo from "../../assets/logo.svg";
import { useContext } from "react";
import { UserContext } from "../../context/userContext";
import ProfileInfoCard from "../../cards/ProfileInfoCard";

const LandingPage = () => {
  const {user} = useContext(UserContext)
  const navigate = useNavigate();

  const [openAuthModal, setOpenAuthModal] = useState(false);
  const [currentPage, setCurrentPage] = useState("login");

  const handleCTA = () => {
    if(!user){
      setOpenAuthModal(true);
      setCurrentPage('signup')
    }
    else{
      navigate("/dashboard")
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-white via-gray-50 to-purple-50">
      {/* Header */}
      <header className="w-full py-4 px-6 flex justify-between items-center sticky top-0 bg-white/80 backdrop-blur-lg shadow-sm z-10 pr-5 pl-5 md:pr-16 md:pl-16">
        <div className="text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight flex">
          <img src={logo} type="image/svg+xml" className="w-6 h-6 md:w-8 md:h-8 mr-3" />
          Resume<span className="text-purple-600">Builder</span>
        </div>
        {user ? <ProfileInfoCard />: <button
          onClick={() => {
            setOpenAuthModal(true);
            setCurrentPage("login");
          }}
          className="px-6 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition shadow"
        >
          Login
        </button>}
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between py-20 px-6 md:px-16">
        {/* Left Side */}
        <div className="w-full md:w-1/2 md:pr-12 text-center md:text-left mb-12 md:mb-0">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Build Your{" "}
            <span
              className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 
                         bg-clip-text text-transparent animate-gradient"
            >
              Resume Effortlessly
            </span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto md:mx-0">
            Craft a standout resume in minutes with our smart, AI-powered, and
            intuitive builder. Focus on your career — we’ll handle the design.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button
              onClick={handleCTA}
              className="px-8 py-3 bg-purple-600 text-white font-semibold rounded-xl shadow-lg hover:scale-105 transition"
            >
              Get Started Free
            </button>
            <button
              onClick={() => {
                setOpenAuthModal(true);
                setCurrentPage("login");
              }}
              className="px-8 py-3 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-100 transition"
            >
              Login
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end relative">
          <div className="p-4 rounded-2xl bg-white/40 backdrop-blur-xl shadow-xl">
            <img
              src={HERO_IMG}
              alt="Resume Builder Hero"
              className="w-full max-w-md md:max-w-lg rounded-xl shadow-lg"
            />
          </div>
          <div className="absolute -z-10 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-40 top-10 right-10 animate-pulse"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-white">
        <h2 className="text-4xl font-bold text-center mb-14 text-gray-900">
          Why Choose Our Builder?
        </h2>
        <div className="grid gap-10 md:grid-cols-3 max-w-6xl mx-auto">
          {/* Feature 1 */}
          <div className="p-8 rounded-2xl border bg-white hover:shadow-xl hover:-translate-y-1 transition text-center">
            <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-purple-100 text-purple-600 mb-5 text-2xl">
              ✏️
            </div>
            <h3 className="text-xl font-semibold mb-3">Easy Editing</h3>
            <p className="text-gray-600 text-sm">
              Update resume sections with live preview and instant formatting.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="p-8 rounded-2xl border bg-white hover:shadow-xl hover:-translate-y-1 transition text-center">
            <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-purple-100 text-purple-600 mb-5 text-2xl">
              🎨
            </div>
            <h3 className="text-xl font-semibold mb-3">Modern Templates</h3>
            <p className="text-gray-600 text-sm">
              Sleek, professional templates designed to impress recruiters.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="p-8 rounded-2xl border bg-white hover:shadow-xl hover:-translate-y-1 transition text-center">
            <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-purple-100 text-purple-600 mb-5 text-2xl">
              ⚡
            </div>
            <h3 className="text-xl font-semibold mb-3">One-Click Export</h3>
            <p className="text-gray-600 text-sm">
              Download your resume instantly as a high-quality PDF and start
              applying today.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-8 bg-gray-50 border-t text-center text-gray-500 text-sm">
        <div className="mb-2">Made with ❤️ by Resume Builder</div>
        <div className="flex justify-center gap-6 text-lg">
          <a href="#" className="hover:text-purple-600">
            🌐
          </a>
          <a href="#" className="hover:text-purple-600">
            🐦
          </a>
          <a href="#" className="hover:text-purple-600">
            💼
          </a>
        </div>
      </footer>

      {/* Auth Modal */}
      <Modal
        isOpen={openAuthModal}
        onClose={() => {
          setOpenAuthModal(false);
          setCurrentPage("login");
        }}
        hideHeader
      >
        {currentPage === "login" && <Login setCurrentPage={setCurrentPage} />}
        {currentPage === "signup" && <SignUp setCurrentPage={setCurrentPage} />}
      </Modal>
    </div>
  );
};

export default LandingPage;
