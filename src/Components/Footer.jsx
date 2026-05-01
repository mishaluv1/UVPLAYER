import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Footer() {
  return (
    <footer
      className="container-fluid mt-5 text-white py-5"
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
        backdropFilter: "blur(12px)",
        borderTop: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <div className="container">

        <div className="row g-4 text-center text-lg-start">

          {/* ABOUT */}
          <div className="col-12 col-lg-5">
            <h5 className="fw-bold">🎵 Media Player</h5>

            <p className="mt-3 text-white-50">
              A modern media player built with React for smooth UX and scalable design.
            </p>

            <p className="text-white-50 mb-1">Licensed by Luminar</p>
            <p className="text-white-50">Version 5.0</p>
          </div>

          {/* LINKS */}
          <div className="col-6 col-lg-2">
            <h5 className="fw-bold mb-3">Links</h5>

            <div className="d-flex flex-column gap-2">
              <Link className="text-white-50 text-decoration-none" to="/">
                Landing
              </Link>
              <Link className="text-white-50 text-decoration-none" to="/home">
                Home
              </Link>
              <Link className="text-white-50 text-decoration-none" to="/history">
                History
              </Link>
            </div>
          </div>

          {/* GUIDES */}
          <div className="col-6 col-lg-2">
            <h5 className="fw-bold mb-3">Guides</h5>

            <div className="d-flex flex-column gap-2">
              <Link className="text-white-50 text-decoration-none" to="/">
                React
              </Link>
              <Link className="text-white-50 text-decoration-none" to="/">
                Bootstrap
              </Link>
              <Link className="text-white-50 text-decoration-none" to="/">
                Router
              </Link>
            </div>
          </div>

          {/* CONTACT */}
          <div className="col-12 col-lg-3">
            <h5 className="fw-bold mb-3">Contact</h5>

            {/* Input */}
            <div className="d-flex flex-column flex-sm-row gap-2">
              <input
                type="text"
                className="form-control"
                placeholder="Enter email"
              />
              <button className="btn btn-info w-100 w-sm-auto">➤</button>
            </div>

            {/* SOCIAL */}
            <div className="d-flex flex-wrap justify-content-center justify-content-lg-between gap-3 mt-4">
              {["facebook", "twitter", "instagram", "linkedin", "github", "phone"].map(
                (icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="text-white-50 fs-5"
                  >
                    <i className={`fa-brands fa-${icon}`}></i>
                  </a>
                )
              )}
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="text-center mt-4 text-white-50 small">
          © 2024 Media Player. Built with React ❤️
        </div>
      </div>
    </footer>
  );
}

export default Footer;