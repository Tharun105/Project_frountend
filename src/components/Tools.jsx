import React from "react";
import { Link } from "react-router-dom";
import "./Tools.css";

const Tools = () => {
  return (
    <div className="tools-container">
      <h1>Productivity Tools</h1>
      <p>Enhance your workflow with these powerful tools.</p>

      <div className="tools-grid">
        {/* Mind Maps */}
        <div className="tool-card">
          <h2>Mind Maps</h2>
          <p>Visualize your thoughts and ideas using interactive mind maps.</p>
          <Link to="/mindmap" className="tool-btn">Try Now</Link>  {/* ✅ Correct way to link */}
        </div>

        {/* Whiteboard */}
        <div className="tool-card">
          <h2>Whiteboard</h2>
          <p>Collaborate with a digital whiteboard for brainstorming.</p>
          <Link to="/whiteboard" className="tool-btn">Try Now</Link>
        </div>

        {/* Notes */}
        <div className="tool-card">
          <h2>Notes</h2>
          <p>Keep track of your ideas and important points.</p>
          <Link to="/notes" className="tool-btn">Try Now</Link>
        </div>
      </div>
    </div>
  );
};

export default Tools;
