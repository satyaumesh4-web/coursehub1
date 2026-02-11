import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    navigate("/"); // go to Home page first

    setTimeout(() => {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }, 100); // small delay so DOM loads
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <span className="logo-text" onClick={() => scrollToSection("home")}>
          COURSEHUB
        </span>
      </div>

      <div className="nav-links">
        <span onClick={() => scrollToSection("home")}>Home</span>
        <span onClick={() => scrollToSection("courses")}>Courses</span>
        <span onClick={() => scrollToSection("contact")}>Contact</span>

        <span onClick={() => navigate("/login")} className="btn">Login</span>
        <span onClick={() => navigate("/signup")} className="btn signup-btn">
          Signup
        </span>
      </div>
    </nav>
  );
}

export default Navbar;
