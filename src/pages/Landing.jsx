import React from "react";
import { useNavigate } from "react-router-dom";
import landingBg from "../assets/background.jpg";

import AIMatter from "../components/AIMatter";
import ReactMatter from "../components/ReactMatter";
import JavaScriptMatter from "../components/JavaScriptMatter";
import ContactUs from "../components/ContactUs";

import "./Landing.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div
        className="landing"
        style={{ backgroundImage: `url(${landingBg})` }}
      >
        <div className="landing-box">
          <h1>Welcome to CourseHub</h1>
          <p>Learn skills online with expert instructors</p>
          <button onClick={() => navigate("/home")}>Get Started</button>
        </div>
      </div>

      <AIMatter />
      <ReactMatter />
      <JavaScriptMatter />
      <ContactUs />
    </div>
  );
}

export default Landing;
