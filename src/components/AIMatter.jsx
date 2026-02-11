import React from "react";
import "./AIMatter.css";
import aiImage from "../assets/ai.png"; // put your image in assets folder

function AIMatter() {
  return (
        <section className="ai-matter" id="courses">
      <div className="ai-container">
        {/* LEFT IMAGE */}
        <div className="ai-image">
          <img src={aiImage} alt="Artificial Intelligence" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="ai-content">
          <h2>Why Artificial Intelligence</h2>
          <p>
            Artificial intelligence (AI) drives modern innovation by enabling machines to learn, reason, and solve complex problems.
          </p>

          {/* Highlighted points */}
          <p>
            <strong>Healthcare:</strong> AI assists in diagnostics, predicting diseases, and personalized treatment plans.
          </p>
          <p>
            <strong>Education:</strong> Personalized learning and smart tutoring systems help students learn effectively.
          </p>
          <p>
            <strong>Business & Finance:</strong> AI analyzes data, predicts trends, and optimizes operations.
          </p>
          
      
          
        </div>
      </div>
    </section>
  );
}

export default AIMatter;

