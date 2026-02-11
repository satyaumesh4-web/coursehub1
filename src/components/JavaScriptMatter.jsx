import React from "react";
import "./JavaScriptMatter.css";
import jsImg from "../assets/javascript.png"; // your JS image path

function JavaScriptMatter() {
  return (
    <section className="js-matter">
      <div className="js-container">
        {/* LEFT IMAGE */}
        <div className="js-image">
          <img src={jsImg} alt="JavaScript" />
        </div>

        {/* RIGHT TEXT CONTENT */}
        <div className="js-content">
          <h2>Why JavaScript Matters</h2>
          <p>
            JavaScript is a versatile programming language that powers dynamic
            behavior on websites and enables full-stack development.
          </p>

          <h3>Core Features of JavaScript</h3>
          <ul>
            <li><strong>Client-Side Scripting:</strong> Makes web pages interactive.</li>
            <li><strong>Dynamic Typing:</strong> Flexible variable types at runtime.</li>
            <li><strong>Event Handling:</strong> Responds to user interactions easily.</li>
            <li><strong>DOM Manipulation:</strong> Change HTML and CSS dynamically.</li>
            <li><strong>ES6 Features:</strong> Modern syntax like arrow functions and classes.</li>
            <li><strong>Cross-Platform:</strong> Runs in browsers and on servers (Node.js).</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default JavaScriptMatter;

