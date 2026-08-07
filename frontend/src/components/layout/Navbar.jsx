import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">HealthSync AI</div>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>

        <NavLink to="/patients">Patients</NavLink>

        <NavLink to="/upload">Upload Report</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;