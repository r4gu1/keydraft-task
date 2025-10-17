import React from "react";
import { Home, Database, HelpCircle, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <aside className={`sidebar ${isOpen ? "open" : "collapsed"}`}>
      <div className="sidebar-top">
        <div className="brand">
          
          {isOpen && <h1 className="brand-title">DigITroc</h1>}
        </div>

        <button
          className="toggle-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle sidebar"
        >
          <ChevronLeft className={`chev ${isOpen ? "" : "rotated"}`} />
        </button>
      </div>

      <nav className="sidebar-nav">
        <Link to="/landing" className="nav-item">
          <Home className="nav-icon" />
          {isOpen && <span className="nav-text">Home</span>}
        </Link>

        <Link to="/masters" className="nav-item">
          <Database className="nav-icon" />
          {isOpen && <span className="nav-text">Masters</span>}
        </Link>

        <Link to="/help" className="nav-item">
          <HelpCircle className="nav-icon" />
          {isOpen && <span className="nav-text">Help</span>}
        </Link>
      </nav>
    </aside>
  );
};

export default Navbar;
