import React from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();

  

  return (
    <div className="dashboard-container">

      
      <section
  className="hero"
  style={{
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("/images/background.jpg")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "white",
    textAlign: "center",
    height: "350px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center"
  }}
>
  <h1 style={{ marginBottom: "50px" }}>Master Your Tasks</h1>
  <h3>Streamline your workflow with TaskMaster Pro.</h3>
</section>


      {/* ✅ Task Organization Section */}
      <section className="task-organization">
        <div>
          <h2>Task Organization</h2>
          <p>Effortlessly categorize and prioritize tasks to streamline your workflow and meet deadlines efficiently.</p>
          <Link to="/task-organization" className="try-now-button">
            Try now
          </Link>
        </div>
      </section>

      <section className="tools-section">
  <h2>Productivity Tools</h2>
  <p>Enhance your work with tools like Mind Maps, Whiteboards, and Notes.</p>
  <Link to="/tools" className="explore-tools-button">
    Explore Tools
  </Link>
</section>



      
      {/* ✅ Testimonials Section */}
      <section className="testimonials-section">

        <div className="testimonial-card">
          <div className="testimonial-text">
            "TaskMaster Pro has completely transformed how I manage my daily tasks. It's intuitive, efficient, and helps me stay on top of everything!"
          </div>
          <div className="testimonial-author">- Sarah K.</div>
          <div className="star-rating">⭐⭐⭐⭐⭐</div>
        </div>

        <div className="testimonial-card">
          <div className="testimonial-text">
            "I love the focus mode! It really helps me block out distractions and get work done. Best productivity tool I've ever used."
          </div>
          <div className="testimonial-author">- John D.</div>
          <div className="star-rating">⭐⭐⭐⭐</div>
        </div>

 

        <div className="testimonial-card">
          <div className="testimonial-text">
            "The collaboration features are fantastic. My team can now work together seamlessly, and we've seen a significant boost in productivity."
          </div>
          <div className="testimonial-author">- Emily L.</div>
          <div className="star-rating">⭐⭐⭐⭐⭐</div>
        </div>
      </section>


      <footer>
        {/* Add footer content, newsletter form, and links here */}
      </footer>
    </div>
  );
};

export default Dashboard;

