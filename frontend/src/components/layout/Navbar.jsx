/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { getStoredUser, logoutUser } from "../../api/api";
import AuthModal from "../auth/AuthModal";
import "./Navbar.css";

function Navbar() {
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setCurrentUser(getStoredUser());
  }, []);

  // Auto-close mobile drawer when switching routes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    setMenuOpen(false);
    navigate("/");
  };

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    setMenuOpen(false);
    if (user.patient_id) {
      navigate(`/dashboard/${user.patient_id}`);
    }
  };

  return (
    <>
      <header className="navbar-container">
        <div className="navbar-inner">
          {/* Logo */}
          <div className="navbar-brand" onClick={() => navigate("/")}>
            <span style={{ fontSize: "20px" }}>🩺</span>
            <span className="navbar-logo">HealthSync AI</span>
          </div>

          {/* Desktop Navigation Links & User Actions */}
          <div className="navbar-desktop-menu">
            <div className="navbar-links">
              <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
                Home
              </NavLink>

              {currentUser?.patient_id ? (
                <>
                  <NavLink
                    to={`/dashboard/${currentUser.patient_id}`}
                    className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                  >
                    My Dashboard
                  </NavLink>
                  <NavLink
                    to={`/patients/${currentUser.patient_id}`}
                    className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                  >
                    My Biomarkers
                  </NavLink>
                  <NavLink
                    to="/reports"
                    className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                  >
                    ☁️ Report Cloud
                  </NavLink>
                </>
              ) : (
                <>
                  <NavLink
                    to="/patients"
                    className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                  >
                    Patients
                  </NavLink>
                  <NavLink
                    to="/reports"
                    className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                  >
                    ☁️ Report Cloud
                  </NavLink>
                </>
              )}
            </div>

            {/* Desktop Auth Controls */}
            {currentUser ? (
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    background: "#eff6ff",
                    border: "1px solid #bfdbfe",
                    padding: "4px 10px",
                    borderRadius: "20px",
                    fontSize: "13px",
                    color: "#1e40af",
                    fontWeight: "600",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>👤</span>
                  <span>{currentUser.full_name || currentUser.username}</span>
                </div>
                <button
                  onClick={handleLogout}
                  style={{
                    background: "transparent",
                    border: "1px solid #cbd5e1",
                    borderRadius: "6px",
                    padding: "5px 10px",
                    fontSize: "12px",
                    color: "#64748b",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                style={{
                  background: "#0f766e",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "6px",
                  padding: "8px 14px",
                  fontSize: "13px",
                  fontWeight: "600",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                Sign In / Sign Up
              </button>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <button
            className="navbar-hamburger"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {menuOpen && (
          <div className="navbar-mobile-menu">
            <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
              🏠 Home
            </NavLink>

            {currentUser?.patient_id ? (
              <>
                <NavLink
                  to={`/dashboard/${currentUser.patient_id}`}
                  className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                >
                  📊 My Dashboard
                </NavLink>
                <NavLink
                  to={`/patients/${currentUser.patient_id}`}
                  className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                >
                  🔬 My Biomarkers
                </NavLink>
                <NavLink
                  to="/reports"
                  className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                >
                  ☁️ Report Cloud
                </NavLink>

                <div className="navbar-mobile-user">
                  <div style={{ fontSize: "13px", color: "#1e40af", fontWeight: "600" }}>
                    Signed in as: {currentUser.full_name || currentUser.username}
                  </div>
                  <button
                    onClick={handleLogout}
                    style={{
                      background: "#fef2f2",
                      color: "#dc2626",
                      border: "1px solid #fecaca",
                      borderRadius: "6px",
                      padding: "9px",
                      fontSize: "13px",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    Sign Out
                  </button>
                </div>
              </>
            ) : (
              <>
                <NavLink
                  to="/patients"
                  className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                >
                  👥 Patients Directory
                </NavLink>
                <NavLink
                  to="/reports"
                  className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                >
                  ☁️ Report Cloud
                </NavLink>

                <button
                  onClick={() => {
                    setMenuOpen(false);
                    setShowAuthModal(true);
                  }}
                  style={{
                    background: "#0f766e",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "6px",
                    padding: "10px",
                    fontSize: "14px",
                    fontWeight: "600",
                    cursor: "pointer",
                    marginTop: "8px",
                  }}
                >
                  Sign In / Sign Up
                </button>
              </>
            )}
          </div>
        )}
      </header>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </>
  );
}

export default Navbar;