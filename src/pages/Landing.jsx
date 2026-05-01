import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import mussic from "../assets/mussic.gif";
import manage from "../assets/manage.webp";
import category from "../assets/category.png";
import history from "../assets/history.png";

const features = [
  {
    img: manage,
    title: "Smart Organization",
    text: "Group videos into structured categories instantly.",
  },
  {
    img: category,
    title: "Control Center",
    text: "Full control over uploads, edits and management.",
  },
  {
    img: history,
    title: "Watch Intelligence",
    text: "Track and revisit everything you watch.",
  },
];

function Landing() {
  return (
    <div
      className="text-white position-relative overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {/* 🔥 BACKGROUND GLOW (NON-INTERACTIVE) */}
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, #00c6ff40, transparent 70%)",
          top: "-100px",
          left: "-100px",
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, #7b2ff740, transparent 70%)",
          bottom: "-120px",
          right: "-120px",
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* HERO */}
      <div className="container min-vh-100 d-flex align-items-center position-relative">
        <div className="row align-items-center w-100">

          {/* TEXT */}
          <motion.div
            className="col-12 col-lg-6"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 style={{ fontSize: "3.2rem", fontWeight: "800" }}>
              Organize Your{" "}
              <span style={{ color: "#00c6ff" }}>Media World</span>
            </h1>

            <p className="text-white-50 mt-3 fs-5">
              A next-generation video manager to organize, track and control your content like a pro.
            </p>

            <div className="d-flex gap-3 mt-4">
              <Link
                to="/home"
                className="btn btn-light px-4 py-2 rounded-pill fw-bold"
                style={{ position: "relative", zIndex: 2 }}
              >
                🚀 Start Now
              </Link>

              <Link
                to="/history"
                className="btn btn-outline-light px-4 py-2 rounded-pill"
                style={{ position: "relative", zIndex: 2 }}
              >
                Watch History
              </Link>
            </div>
          </motion.div>

          {/* IMAGE */}
          <motion.div
            className="col-12 col-lg-6 text-center mt-4 mt-lg-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <img
              src={mussic}
              alt="hero"
              className="img-fluid"
              style={{ width: "85%", borderRadius: "20px" }}
            />
          </motion.div>

        </div>
      </div>

      {/* FEATURES */}
      <div className="container py-5 position-relative">
        <h2 className="text-center fw-bold mb-5">✨ Why UV Player?</h2>

        <div className="row g-4">
          {features.map((item, i) => (
            <motion.div
              key={i}
              className="col-12 col-md-4"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "18px",
                  padding: "20px",
                  backdropFilter: "blur(12px)",
                  height: "100%",
                  position: "relative",
                  zIndex: 2,
                }}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "160px",
                    objectFit: "contain",
                    marginBottom: "15px",
                  }}
                />

                <h5>{item.title}</h5>
                <p className="text-white-50">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="container py-5 text-center position-relative">
        <div
          style={{
            padding: "60px",
            borderRadius: "20px",
            background:
              "linear-gradient(135deg, rgba(0,198,255,0.2), rgba(123,47,247,0.2))",
            border: "1px solid rgba(255,255,255,0.1)",
            position: "relative",
            zIndex: 2,
          }}
        >
          <h2 className="fw-bold">Ready to Upgrade Your Workflow?</h2>
          <p className="text-white-50">
            Experience a smarter way to manage your videos.
          </p>

          <Link
            to="/home"
            className="btn btn-light px-4 py-2 rounded-pill mt-3"
            style={{ position: "relative", zIndex: 2 }}
          >
            Get Started 🚀
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Landing;