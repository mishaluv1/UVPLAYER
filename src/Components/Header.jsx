import React from "react";
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Header() {
  return (
    <Navbar
      sticky="top"
      className="py-3"
      style={{
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Container className="d-flex justify-content-between align-items-center">

        {/* LOGO */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <Navbar.Brand className="fw-bold fs-5 m-0">
            <Link
              to="/"
              className="text-white text-decoration-none d-flex align-items-center gap-2"
            >
              🎵 UV Player
            </Link>
          </Navbar.Brand>
        </motion.div>

        {/* NAV LINKS (optional expansion ready) */}
        <div className="d-flex gap-3 align-items-center">

          <Link
            to="/home"
            className="text-white-50 text-decoration-none d-none d-md-block"
          >
            Home
          </Link>

          <Link
            to="/history"
            className="text-white-50 text-decoration-none d-none d-md-block"
          >
            History
          </Link>

        </div>
      </Container>
    </Navbar>
  );
}

export default Header;