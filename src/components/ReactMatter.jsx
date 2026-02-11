import React from "react";
import "./ReactMatter.css";
import satyaImg from "../assets/satyajpg.png"; // make sure file name & extension match


function ReactMatter() {
  return (
    <section className="react-matter">
      <div className="react-container">
        {/* LEFT TEXT CONTENT */}
        <div className="react-content">
          <h2>WHY REACT MATTERS</h2>
          <p>
            React is a JavaScript library for building user interfaces, mostly for web applications. Developed by Facebook, it enables developers to create fast, interactive, and reusable components.
          </p>

          <h3>CORE FEATURES OF REACT</h3>
          <ul>
            <li><strong>Component-Based:</strong> Build UIs using reusable components.</li>
            <li><strong>Virtual DOM:</strong> Updates only the changed parts of the UI, making apps fast.</li>
            <li><strong>JSX:</strong> Write HTML-like code in JavaScript.</li>
            <li><strong>State & Props:</strong> Manage dynamic data inside components.</li>
            <li><strong>One-Way Data Binding:</strong> Parent passes data to child, making it predictable.</li>
            <li><strong>Hooks:</strong> Use state, lifecycle methods, and other features in functional components.</li>
          </ul>
        </div>

        {/* RIGHT IMAGE */}
        <div className="satya-image">
          <img src={satyaImg} alt="Satya" />
 {/* Correct variable used */}
        </div>
      </div>
    </section>
  );
}

export default ReactMatter;

