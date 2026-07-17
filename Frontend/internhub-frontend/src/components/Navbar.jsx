import "../css/Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-3" to="/">
          InternHub
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div className="collapse navbar-collapse" id="navbarNav">

          {/* Menu */}
          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/internships">
                Internships
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/companies">
                Companies
              </Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link" to="/student-dashboard">Dashboard</Link>
            </li>

          </ul>

          {/* Buttons */}
          <div className="d-flex">

            <Link
              className="btn btn-outline-light me-2"
              to="/student-login"
            >
              Student Login
            </Link>

            <Link
              className="btn btn-warning me-2"
              to="/company-login"
            >
              Company Login
            </Link>

            <Link
              className="btn btn-success me-2"
              to="/student-register"
            >
              Student Register
            </Link>

            <Link
              className="btn btn-danger"
              to="/company-register"
            >
              Company Register
            </Link>

          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;