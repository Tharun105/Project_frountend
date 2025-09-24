import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="logo">TaskMaster Pro</div>
      <ul className="nav-links">
        {!user && (
          <>
            <li><Link to="/signup">Sign Up</Link></li>
            <li><Link to="/login">Log In</Link></li>
          </>
        )}
        {user && (
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><button onClick={onLogout} className="logout-button">Logout</button></li>
          </>
        )}
        {/* other links */}
      </ul>
    </nav>
  );
};

export default Navbar;
