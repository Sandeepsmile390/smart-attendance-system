import React, { useContext } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./HomePage.css";

const Home = () => {
  const { user } = useContext(AuthContext); // 👈 listen to auth state

  return (
    <>
      <Navbar />

      <section className="hero-section">
        <div className="container text-center">
          <h1 className="hero-heading">
            Secure Role-Based Authentication System
          </h1>

          {!user ? (
            <>
              <p>
                Modern authentication solution with JWT-ready security and
                role-based dashboards.
              </p>

              <div className="mt-4">
                <Link
                  to="/register"
                  className="btn btn-modern me-3 text-white"
                >
                  Get Started
                </Link>

                <Link to="/login" className="btn btn-outline-light">
                  Login
                </Link>
              </div>
            </>
          ) : (
            <>
              <p className="welcome-text">
                Welcome back, <strong>{user.name}</strong> 👋
              </p>

              <div className="mt-4">
                <Link
                  to={`/${user.role}-dashboard`}
                  className="btn btn-modern text-white"
                >
                  Go to Dashboard
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="info-section py-2">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-4 mb-4">
              <div className="info-box">
                <h4>Role Based Access</h4>
                <p>
                  Separate dashboards for Admin, Student, and Employee with
                  route protection.
                </p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="info-box">
                <h4>JWT Security</h4>
                <p>Token-based login ready for backend integration.</p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="info-box">
                <h4>Scalable Architecture</h4>
                <p>
                  Built with React and Context API for scalable projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container text-center">
          <p>© 2026 SmartPortal. All rights reserved.</p>
          <p className="footer-small">
            {user ? "You are currently logged in" : "You are currently logged out"}
          </p>
        </div>
      </footer>
    </>
  );
};

export default Home;