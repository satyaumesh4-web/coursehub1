import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import "./Home.css";

const courses = [
  { id: 1, title: "React Basics", desc: "Learn React from scratch" },
  { id: 2, title: "JavaScript", desc: "Master modern JavaScript" },
  { id: 3, title: "AI Fundamentals", desc: "Introduction to AI concepts" },
];
function Home() {
  return (
    <div className="home-page">

      {/* HEADER SECTION */}
      <header className="home-header" id="home">
        <h2>Available Courses</h2>
        <p>Learn from expert instructors and build real projects.</p>
      </header>

      {/* COURSES SECTION */}
      <div className="courses-grid" id="courses">
        {courses.map((course) => (
          <div className="course-card" key={course.id}>
            <h3>{course.title}</h3>
            <p>{course.desc}</p>
            <Link className="btn" to={`/course/${course.id}`}>
              View Details
            </Link>
          </div>
        ))}
      </div>

      {/* FOOTER / CONTACT SECTION */}
      <div id="footer">
        
        <Footer />
      </div>

    </div>
  );
}


export default Home;
