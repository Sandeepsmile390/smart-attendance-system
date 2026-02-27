import { Link, useNavigate, useLocation } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import "./NavBar.css";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (path) =>
    location.pathname === path ? "active-link" : "";

  return (
    <>
      <nav className={`navbar navbar-expand-lg custom-navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container">
          <Link className="navbar-brand brand-logo" to="/">
            SmartPortal
          </Link>

          {/* Toggle Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#mobileMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Normal Desktop Menu */}
          <div className="collapse navbar-collapse d-none d-lg-flex">
            <ul className="navbar-nav ms-auto align-items-lg-center">

              {!user && (
                <>
                  <li className="nav-item">
                    <Link className={`nav-link nav-hover ${isActive("/login")}`} to="/login">
                      Login
                    </Link>
                  </li>

                  <li className="nav-item ms-lg-3">
                    <Link to="/register" className="btn btn-gradient">
                      Register
                    </Link>
                  </li>
                </>
              )}

              {user && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link nav-hover" to={`/${user.role}`}>
                      Dashboard
                    </Link>
                  </li>

                  <li className="nav-item ms-lg-3">
                    <button onClick={handleLogout} className="btn btn-gradient">
                      Logout
                    </button>
                  </li>
                </>
              )}

            </ul>
          </div>
        </div>
      </nav>

      {/* Offcanvas Mobile Menu */}
      <div
        className="offcanvas offcanvas-end custom-offcanvas"
        tabIndex="-1"
        id="mobileMenu"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title brand-logo">SmartPortal</h5>
          <button
            type="button"
            className="btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
          ></button>
        </div>

        <div className="offcanvas-body">
          <ul className="navbar-nav">

            {!user && (
              <>
                <li className="nav-item mb-3">
                  <Link
                    className={`nav-link nav-hover ${isActive("/login")}`}
                    to="/login"
                    data-bs-dismiss="offcanvas"
                  >
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/register"
                    className="btn btn-gradient w-100"
                    data-bs-dismiss="offcanvas"
                  >
                    Register
                  </Link>
                </li>
              </>
            )}

            {user && (
              <>
                <li className="nav-item mb-3">
                  <Link
                    className="nav-link nav-hover"
                    to={`/${user.role}`}
                    data-bs-dismiss="offcanvas"
                  >
                    Dashboard
                  </Link>
                </li>

                <li className="nav-item">
                  <button
                    onClick={handleLogout}
                    className="btn btn-gradient w-100"
                    data-bs-dismiss="offcanvas"
                  >
                    Logout
                  </button>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;